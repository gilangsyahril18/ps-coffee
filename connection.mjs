// file: modules/connection.mjs
export class ConnectionManager {
    constructor() {
        this.isOnline = navigator.onLine;
    }
    
    checkConnection() {
        return new Promise((resolve) => {
            if (!navigator.onLine) {
                resolve(false);
                return;
            }
            
            // Try to fetch Google favicon
            fetch('https://www.google.com/favicon.ico?cache=' + Date.now(), {
                method: 'HEAD',
                mode: 'no-cors',
                cache: 'no-cache'
            })
            .then(() => resolve(true))
            .catch(() => resolve(false));
        });
    }
}