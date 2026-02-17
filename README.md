# RelaxWalk - Slipper Catalog Website

A complete web application for managing and displaying a men's slipper and sandals catalog. Built with HTML, CSS, JavaScript, Firebase, and hosted on GitHub Pages.

## Features

### Customer-Facing Website
- **Homepage**: Clean, modern design with hero section
- **Product Catalog**: Grid display of all products
- **Category Filtering**: Filter by Slippers or Sandals
- **Product Details**: Name, price, sizes, colors, description, stock status
- **Responsive Design**: Works on desktop, tablet, and mobile
- **About Section**: Company information
- **Contact Section**: Business contact details

### Admin Panel
- **Secure Login**: Firebase Authentication
- **Add Products**: Complete form to add new products
- **Edit Products**: Update existing product information
- **Delete Products**: Remove products from catalog
- **Real-time Updates**: Changes appear instantly on the website
- **Product Management**: View all products with thumbnails

## Setup Instructions

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and create a new project (name it "relaxwalk-catalog" or similar)
3. Once created, click on the Web icon (</>) to add a web app
4. Register your app (you can name it "RelaxWalk Website")
5. Copy the Firebase configuration object

### 2. Configure Firebase

#### Enable Realtime Database:
1. In Firebase Console, go to "Realtime Database"
2. Click "Create Database"
3. Choose your location
4. Start in **Test Mode** for now (we'll secure it later)
5. Note your database URL (it will be like: `https://your-project-id-default-rtdb.firebaseio.com`)

#### Enable Authentication:
1. In Firebase Console, go to "Authentication"
2. Click "Get Started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password"
5. Go to "Users" tab
6. Click "Add User" and create your admin account:
   - Email: your-email@example.com
   - Password: create a strong password

#### Update Firebase Config:
1. Open `js/firebase-config.js`
2. Replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSy...",  // Your actual API key
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123..."
};
```

### 3. Set Up GitHub Repository

1. Create a new repository on GitHub (name it `relaxwalk-catalog`)
2. Initialize Git in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. Add your GitHub repository as remote:
   ```bash
   git remote add origin https://github.com/yourusername/relaxwalk-catalog.git
   git branch -M main
   git push -u origin main
   ```

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" → "Pages"
3. Under "Source", select "main" branch
4. Click "Save"
5. Your site will be available at: `https://yourusername.github.io/relaxwalk-catalog/`

### 5. Configure Custom Domain (Optional)

1. In GitHub repository settings → Pages
2. Enter your custom domain: `relaxwalk.company`
3. Add DNS records at your domain registrar:
   - **A Records** (for apex domain):
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - **CNAME Record** (for www):
     - Name: www
     - Value: yourusername.github.io
4. Wait for DNS propagation (can take up to 48 hours)
5. Enable "Enforce HTTPS" in GitHub Pages settings

### 6. Secure Your Firebase Database

Once everything is working, update your Firebase Realtime Database rules:

1. Go to Firebase Console → Realtime Database → Rules
2. Replace with these rules:

```json
{
  "rules": {
    "products": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}
```

This allows anyone to read products (public catalog) but only authenticated users can write (admin only).

## Using the Website

### Admin Panel

1. Go to `https://relaxwalk.company/admin.html` (or your GitHub Pages URL)
2. Login with the email/password you created in Firebase
3. Add products using the form:
   - Product Name
   - Category (Slippers or Sandals)
   - Price (in PKR)
   - Available Sizes (comma-separated: 6, 7, 8, 9, 10, 11)
   - Available Colors (comma-separated: Black, Brown, Navy)
   - Description (optional)
   - Image URL (direct link to product image)
   - Stock Status

### Product Images

You can host images in several ways:

1. **Free Image Hosting Services**:
   - [Imgur](https://imgur.com/) - Free image hosting
   - [ImgBB](https://imgbb.com/) - Free image hosting
   - [Cloudinary](https://cloudinary.com/) - Free tier available

2. **GitHub Repository**:
   - Create an `images` folder in your repo
   - Upload product images
   - Use URL: `https://yourusername.github.io/relaxwalk-catalog/images/product1.jpg`

3. **Google Drive** (public links):
   - Upload image to Google Drive
   - Make it public
   - Get shareable link

**Image Requirements**:
- Recommended size: 800x800 pixels
- Format: JPG or PNG
- File size: Under 500KB for fast loading

## Project Structure

```
relaxwalk-catalog/
│
├── index.html              # Homepage/Catalog
├── admin.html              # Admin Panel
│
├── css/
│   └── style.css          # All styles
│
├── js/
│   ├── firebase-config.js # Firebase configuration
│   ├── catalog.js         # Homepage functionality
│   └── admin.js           # Admin panel functionality
│
├── images/                # Product images (optional)
│
└── README.md             # This file
```

## Features Breakdown

### Homepage (index.html)
- Responsive navigation bar
- Hero section with tagline
- Product filtering by category
- Product grid with cards
- About section
- Contact information
- Footer

### Admin Panel (admin.html)
- Secure login system
- Add new products
- Edit existing products
- Delete products
- View all products with images
- Real-time database sync

### Styling (style.css)
- Professional color scheme
- Responsive grid layout
- Mobile-friendly design
- Smooth transitions and hover effects
- Clean, modern interface

## Troubleshooting

### Products Not Loading
- Check Firebase database URL in `firebase-config.js`
- Verify database rules allow public read access
- Check browser console for errors (F12)

### Can't Login to Admin
- Verify you created a user in Firebase Authentication
- Check email/password are correct
- Ensure Authentication is enabled in Firebase

### Images Not Showing
- Verify image URLs are correct and publicly accessible
- Check if images are HTTPS (not HTTP)
- Try opening image URL directly in browser

### Custom Domain Not Working
- Wait 24-48 hours for DNS propagation
- Verify DNS records are correct
- Clear browser cache and try again

## Future Enhancements

- Shopping cart functionality
- Online ordering system
- Multiple product images per product
- Size charts
- Customer reviews
- Wishlist feature
- Search functionality
- Payment gateway integration

## Support

For issues or questions:
- Email: info@relaxwalk.company
- Check Firebase documentation: https://firebase.google.com/docs
- Check GitHub Pages documentation: https://pages.github.com/

## License

This project is free to use for RelaxWalk business purposes.

---

**Built with ❤️ for RelaxWalk - Comfort in Every Step**
