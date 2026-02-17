// Catalog functionality for homepage


let allProducts = [];
let currentFilter = 'all';

// Load products from Firebase
function loadProducts() {
    const productsRef = database.ref('products');
    
    productsRef.on('value', (snapshot) => {
        const data = snapshot.val();
        const productsGrid = document.getElementById('products-grid');
        const noProducts = document.getElementById('no-products');
        
        if (!data) {
            productsGrid.innerHTML = '';
            noProducts.style.display = 'block';
            allProducts = [];
            return;
        }
        
        // Convert object to array
        allProducts = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
        }));
        
        noProducts.style.display = 'none';
        displayProducts(allProducts);
    }, (error) => {
        console.error('Error loading products:', error);
        document.getElementById('products-grid').innerHTML = 
            '<div class="loading">Error loading products. Please refresh the page.</div>';
    });
}

// Display products in the grid
function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<div class="loading">No products found in this category.</div>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.imageUrl}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x250?text=Image+Not+Available'">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">PKR ${formatPrice(product.price)}</p>
                <div class="product-details">
                    <p><strong>Sizes:</strong> ${product.sizes}</p>
                    <p><strong>Colors:</strong> ${product.colors}</p>
                </div>
                ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
                <span class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </div>
        </div>
    `).join('');
}

// Format price with commas
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Filter products by category
function filterProducts(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter and display
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        const filtered = allProducts.filter(product => product.category === category);
        displayProducts(filtered);
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    
    // Add event listeners to filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterProducts(e.target.dataset.category);
        });
    });
});
