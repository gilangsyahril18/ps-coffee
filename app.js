// file: js/app.js
import { ConnectionManager } from './modules/connection.mjs';

// Initialize connection manager
const connectionManager = new ConnectionManager();

// Check connection on app start
connectionManager.checkConnection().then(isOnline => {
    if (!isOnline) {
        showOfflineMessage();
    }
});



// PS Coffee Main Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('PS Coffee Application Starting...');
    
    // Initialize Connection Manager
    const connectionManager = new ConnectionManager();
    
    // Your existing PS Coffee code
    const state = {
        currentUser: null,
        cart: [],
        // ... rest of your state
    };
    
    // Wrap all critical functions with connection check
    function withConnectionCheck(fn) {
        return function(...args) {
            if (!connectionManager.isOnline) {
                showNotification('Tidak ada koneksi internet', 'error');
                return;
            }
            return fn.apply(this, args);
        };
    }
    
    // Example: Secure login function
    const secureLogin = withConnectionCheck(function(email, password) {
        // Your login logic here
        console.log('Logging in...');
    });
    
    // Example: Secure add to cart
    const secureAddToCart = withConnectionCheck(function(itemId, quantity) {
        // Your add to cart logic here
        console.log('Adding to cart...');
    });
    
    // Your existing application initialization
    initApp();
    
    function initApp() {
        // Initialize your app components
        setupNavigation();
        loadMenuItems();
        setupEventListeners();
        
        // Check initial connection
        if (!connectionManager.isOnline) {
            document.getElementById('offlineOverlay').style.display = 'flex';
        }
    }
    
    // Rest of your PS Coffee functions...
});