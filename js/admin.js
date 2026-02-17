// Admin Panel functionality



let currentUser = null;
let editingProductId = null;

// Check authentication state
auth.onAuthStateChanged((user) => {
    currentUser = user;
    if (user) {
        showDashboard();
        loadProductsList();
    } else {
        showLogin();
    }
});

// Show login section
function showLogin() {
    document.getElementById('login-section').style.display = 'block';
    document.getElementById('dashboard-section').style.display = 'none';
}

// Show dashboard section
function showDashboard() {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';
}

// Login form handler
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');
    
    try {
        await auth.signInWithEmailAndPassword(email, password);
        errorMsg.textContent = '';
    } catch (error) {
        errorMsg.textContent = 'Login failed: ' + error.message;
    }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', async (e) => {
    e.preventDefault();
    try {
        await auth.signOut();
    } catch (error) {
        console.error('Logout error:', error);
    }
});

// Product form handler
document.getElementById('product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!currentUser) {
        alert('You must be logged in to add products');
        return;
    }
    
    const formMessage = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');
    
    // Get form values
    const productData = {
        name: document.getElementById('product-name').value.trim(),
        category: document.getElementById('product-category').value,
        price: parseFloat(document.getElementById('product-price').value),
        sizes: document.getElementById('product-sizes').value.trim(),
        colors: document.getElementById('product-colors').value.trim(),
        description: document.getElementById('product-description').value.trim(),
        imageUrl: document.getElementById('product-image').value.trim(),
        inStock: document.getElementById('product-stock').value === 'true',
        createdAt: editingProductId ? undefined : new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    // Remove undefined fields
    Object.keys(productData).forEach(key => {
        if (productData[key] === undefined) delete productData[key];
    });
    
    submitBtn.disabled = true;
    submitBtn.textContent = editingProductId ? 'Updating...' : 'Adding...';
    
    try {
        if (editingProductId) {
            // Update existing product
            await database.ref('products/' + editingProductId).update(productData);
            formMessage.textContent = 'Product updated successfully!';
            formMessage.style.color = 'var(--success)';
        } else {
            // Add new product
            await database.ref('products').push(productData);
            formMessage.textContent = 'Product added successfully!';
            formMessage.style.color = 'var(--success)';
        }
        
        // Reset form
        resetForm();
        loadProductsList();
        
        // Clear success message after 3 seconds
        setTimeout(() => {
            formMessage.textContent = '';
        }, 3000);
        
    } catch (error) {
        formMessage.textContent = 'Error: ' + error.message;
        formMessage.style.color = 'var(--error)';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = editingProductId ? 'Update Product' : 'Add Product';
    }
});

// Reset form
function resetForm() {
    document.getElementById('product-form').reset();
    editingProductId = null;
    document.getElementById('edit-product-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Product';
    document.getElementById('submit-btn').textContent = 'Add Product';
    document.getElementById('cancel-btn').style.display = 'none';
}

// Cancel edit
document.getElementById('cancel-btn').addEventListener('click', resetForm);

// Load products list for admin
function loadProductsList() {
    const productsRef = database.ref('products');
    
    productsRef.on('value', (snapshot) => {
        const data = snapshot.val();
        const productsList = document.getElementById('products-list');
        
        if (!data) {
            productsList.innerHTML = '<p>No products yet. Add your first product above!</p>';
            return;
        }
        
        // Convert to array and sort by creation date
        const products = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
        })).sort((a, b) => {
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });
        
        productsList.innerHTML = products.map(product => `
            <div class="product-item">
                <img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/100?text=No+Image'">
                <div class="product-item-info">
                    <h4>${product.name}</h4>
                    <p><strong>Category:</strong> ${product.category} | <strong>Price:</strong> PKR ${formatPrice(product.price)}</p>
                    <p><strong>Sizes:</strong> ${product.sizes} | <strong>Colors:</strong> ${product.colors}</p>
                    <p><strong>Status:</strong> ${product.inStock ? 'In Stock' : 'Out of Stock'}</p>
                </div>
                <div class="product-item-actions">
                    <button class="btn btn-edit" onclick="editProduct('${product.id}')">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct('${product.id}', '${product.name}')">Delete</button>
                </div>
            </div>
        `).join('');
    });
}

// Format price
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Edit product
function editProduct(productId) {
    database.ref('products/' + productId).once('value', (snapshot) => {
        const product = snapshot.val();
        if (!product) return;
        
        // Populate form
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-sizes').value = product.sizes;
        document.getElementById('product-colors').value = product.colors;
        document.getElementById('product-description').value = product.description || '';
        document.getElementById('product-image').value = product.imageUrl;
        document.getElementById('product-stock').value = product.inStock.toString();
        
        // Update form state
        editingProductId = productId;
        document.getElementById('edit-product-id').value = productId;
        document.getElementById('form-title').textContent = 'Edit Product';
        document.getElementById('submit-btn').textContent = 'Update Product';
        document.getElementById('cancel-btn').style.display = 'inline-block';
        
        // Scroll to form
        document.getElementById('product-form').scrollIntoView({ behavior: 'smooth' });
    });
}

// Delete product
async function deleteProduct(productId, productName) {
    if (!confirm(`Are you sure you want to delete "${productName}"?`)) {
        return;
    }
    
    try {
        await database.ref('products/' + productId).remove();
        
        // If we were editing this product, reset the form
        if (editingProductId === productId) {
            resetForm();
        }
    } catch (error) {
        alert('Error deleting product: ' + error.message);
    }
}

// Make functions globally available
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
