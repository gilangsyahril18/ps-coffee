// file: js/connection.js
class ConnectionManager {
    constructor() {
        this.isOnline = navigator.onLine;
        this.init();
    }

    init() {
        // Setup event listeners
        window.addEventListener('online', this.handleOnline.bind(this));
        window.addEventListener('offline', this.handleOffline.bind(this));
        
        // Check initial connection
        this.checkInitialConnection();
    }

    checkInitialConnection() {
        if (!this.isOnline) {
            this.handleOffline();
        } else {
            this.handleOnline();
        }
    }

    handleOnline() {
        console.log('🟢 Koneksi internet aktif');
        this.isOnline = true;
        
        // Hide offline overlay
        const offlineOverlay = document.getElementById('offlineOverlay');
        if (offlineOverlay) {
            offlineOverlay.style.display = 'none';
        }
        
        // Enable all forms and buttons
        this.enableApplication();
        
        // Show success notification
        this.showNotification('Koneksi internet tersedia!', 'success');
    }

    handleOffline() {
        console.log('🔴 Koneksi internet terputus');
        this.isOnline = false;
        
        // Show offline overlay
        const offlineOverlay = document.getElementById('offlineOverlay');
        if (offlineOverlay) {
            offlineOverlay.style.display = 'flex';
        }
        
        // Disable all forms and buttons
        this.disableApplication();
        
        // Show error notification
        this.showNotification('Koneksi internet terputus', 'error');
    }

    disableApplication() {
        // Disable all interactive elements
        const elements = document.querySelectorAll('button, input, select, textarea, a[href]');
        elements.forEach(el => {
            if (el.id !== 'retryConnection') {
                el.style.pointerEvents = 'none';
                el.style.opacity = '0.5';
                if (el.tagName !== 'A') {
                    el.disabled = true;
                }
            }
        });
    }

    enableApplication() {
        // Enable all interactive elements
        const elements = document.querySelectorAll('button, input, select, textarea, a[href]');
        elements.forEach(el => {
            el.style.pointerEvents = 'auto';
            el.style.opacity = '1';
            if (el.tagName !== 'A') {
                el.disabled = false;
            }
        });
    }

    showNotification(message, type = 'info') {
        // Implementation of notification
        // ... (gunakan kode dari sebelumnya)
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.connectionManager = new ConnectionManager();
});