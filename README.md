# AI Wildlife Identification & Care System

An advanced web application for wildlife identification and care management using AI-powered analysis.

## Features

- **AI-Powered Species Identification**: Multi-modal analysis using CNN and NLP
- **Injury Assessment**: Computer vision-powered injury detection
- **Emergency Response Network**: Location-based emergency contacts
- **User Authentication**: Email/password and Google Sign-In support
- **Profile Management**: User profiles with activity tracking
- **Legal Compliance Guide**: Wildlife rehabilitation laws and permits

## Setup Instructions

### 1. Basic Setup

1. Clone or download the project files
2. Open `wildlife-ai-app.html` in your web browser
3. The app will work with basic email/password authentication

### 2. Google Sign-In Setup (Optional)

To enable Google Sign-In functionality:

#### Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the "Google Identity Services" API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Identity Services"
   - Click "Enable"

#### Step 2: Create OAuth 2.0 Credentials
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Configure the OAuth consent screen if prompted:
   - User Type: External
   - App name: AI Wildlife Identification System
   - User support email: Your email
   - Developer contact information: Your email
4. Set Application type to "Web application"
5. Add authorized origins:
   - For local development: `http://localhost:3000` (or your port)
   - For production: `https://yourdomain.com`
6. Add authorized redirect URIs:
   - Same as authorized origins
7. Click "Create"
8. Copy the "Client ID" from the credentials

#### Step 3: Configure the Application
1. Open `config.js` in your project
2. Replace `'YOUR_GOOGLE_CLIENT_ID_HERE'` with your actual Client ID:
   ```javascript
   const CONFIG = {
       GOOGLE: {
           CLIENT_ID: 'your-actual-client-id-here.apps.googleusercontent.com',
           // ... other settings
       }
   };
   ```
3. Save the file
4. Refresh your browser

#### Step 4: Test Google Sign-In
1. Open the application
2. Click on the Google Sign-In button
3. Sign in with your Google account
4. The app should log you in successfully

## File Structure

```
/
├── wildlife-ai-app.html    # Main HTML file
├── wildlife-ai-app.js      # Main JavaScript file
├── config.js              # Configuration file
├── README.md              # This file
├── ca.jpg                 # Sample images
├── do.jpg
├── rd.jpg
└── sq.jpg
```

## Configuration Options

### Google Sign-In Settings (in config.js)

```javascript
GOOGLE: {
    CLIENT_ID: 'your-client-id',     // Your Google Client ID
    SCOPES: 'email profile',         // OAuth scopes
    THEME: 'outline',                // 'outline', 'filled_blue', 'filled_black'
    SIZE: 'large',                   // 'small', 'medium', 'large'
    TEXT: 'continue_with',           // Button text style
    SHAPE: 'rectangular',            // 'rectangular', 'pill'
    WIDTH: '100%'                    // Button width
}
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Features Overview

### Authentication
- Email/password registration and login
- Google OAuth 2.0 integration
- Secure user sessions with localStorage
- Profile management

### AI Analysis
- Image upload and analysis
- Text-based species identification
- Confidence scoring
- Multi-modal AI processing

### Emergency Features
- Location-based emergency contacts
- Wildlife rehabilitator network
- Emergency hotline integration
- Real-time availability status

### Legal Compliance
- Federal and state wildlife regulations
- Permit requirement information
- Emergency care guidelines
- Professional contact database

## Troubleshooting

### Google Sign-In Issues

**Problem**: Google Sign-In button not showing
**Solution**: Check that your Client ID is correctly set in `config.js`

**Problem**: "Invalid client" error
**Solution**:
- Verify your Client ID is correct
- Ensure your domain is added to authorized origins
- Check that the Google Identity Services API is enabled

**Problem**: "Redirect URI mismatch" error
**Solution**: Add your current URL to authorized redirect URIs in Google Cloud Console

### Common Issues

**Problem**: App not loading
**Solution**: Ensure all files are in the same directory and you're opening `wildlife-ai-app.html`

**Problem**: Images not displaying
**Solution**: Check that image files (ca.jpg, do.jpg, rd.jpg, sq.jpg) are in the same directory

## Security Notes

- This is a demonstration application
- In production, implement server-side authentication
- Use HTTPS for secure data transmission
- Regularly update dependencies
- Implement proper error handling

## License

This project is for educational and demonstration purposes.

## Support

For issues with Google Sign-In setup, refer to:
- [Google Identity Services Documentation](https://developers.google.com/identity/gsi/web)
- [Google Cloud Console Help](https://cloud.google.com/docs)

---

**Developed with ❤️ for wildlife conservation**
