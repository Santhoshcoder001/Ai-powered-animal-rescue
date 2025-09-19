// Google Sign-In Configuration for Wildlife AI App
// Replace the placeholder values with your actual Google Cloud Console credentials

const CONFIG = {
    // Google OAuth 2.0 Configuration
    GOOGLE: {
        CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID_HERE', // Replace with your actual Client ID
        SCOPES: 'email profile',
        THEME: 'outline', // 'outline', 'filled_blue', 'filled_black'
        SIZE: 'large', // 'small', 'medium', 'large'
        TEXT: 'continue_with', // 'signin_with', 'signup_with', 'continue_with', 'signin'
        SHAPE: 'rectangular', // 'rectangular', 'pill'
        WIDTH: '100%'
    },

    // App Configuration
    APP: {
        NAME: 'AI Wildlife Identification System',
        VERSION: '1.0.0',
        AUTHOR: 'Beacon AI Team'
    }
};

// Instructions for setting up Google Sign-In:
// 1. Go to https://console.cloud.google.com/
// 2. Create a new project or select an existing one
// 3. Enable the "Google Identity Services" API
// 4. Go to "Credentials" in the left sidebar
// 5. Click "Create Credentials" > "OAuth 2.0 Client IDs"
// 6. Configure the OAuth consent screen if prompted
// 7. Set Application type to "Web application"
// 8. Add your domain(s) to "Authorized JavaScript origins"
//    - For local development: http://localhost:3000 (or your port)
//    - For production: https://yourdomain.com
// 9. Add your redirect URIs to "Authorized redirect URIs"
//    - Usually the same as your JavaScript origins
// 10. Copy the Client ID and replace 'YOUR_GOOGLE_CLIENT_ID_HERE' above
// 11. Save this file and refresh your application

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
