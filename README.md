# Pets Aid Rescue Website

A professional, responsive fundraising website for Dog & Cat Rescue Center built with React, TypeScript, and Tailwind CSS.

## Features

### 🏠 Homepage
- Warm hero section with animal images
- Mission statement and impact statistics
- Featured adoptable pets
- Call-to-action buttons for donations
- Testimonials from happy families

### 📖 About Page
- Rescue center story and history
- Team member profiles
- Core values and mission
- Impact statistics and milestones
- How we work process

### 🐕 Adoptable Pets Page
- Interactive pet gallery with filtering
- Detailed pet profiles with images
- Compatibility information
- Adoption process explanation
- Contact information for adoptions

### 💰 Donation Page
- Multiple payment options:
  - PayPal integration
  - Paystack for credit/debit cards
  - CashApp donation links
  - GoFundMe integration
- Donation impact visualization
- Recent donations display
- Tax-deductible information

### 📞 Contact Page
- Contact form with validation
- Multiple contact methods
- Social media links
- Facility location and hours
- Emergency contact information

### 📝 Blog Section
- Rescue stories and updates
- Featured posts
- Category filtering
- Search functionality
- Newsletter signup

### ⚙️ Admin Panel
- Pet management (add, edit, delete)
- Blog post management
- Donation tracking
- Settings configuration
- Content management system

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Routing**: React Router DOM
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Install Node.js** (if not already installed):
   - Visit [nodejs.org](https://nodejs.org/) and download the LTS version
   - Follow the installation instructions for your operating system

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Payment Integration Setup

### PayPal Integration
1. Create a PayPal Developer account
2. Create a new application and get your Client ID
3. Replace `YOUR_BUTTON_ID` in the donation page with your actual PayPal button ID

### Paystack Integration
1. Sign up for a Paystack account
2. Get your public key from the dashboard
3. Update the Paystack configuration in the admin settings

### CashApp Integration
1. Create a CashApp account
2. Get your CashApp handle (e.g., $YourHandle)
3. Update the CashApp handle in the admin settings

### GoFundMe Integration
1. Create a GoFundMe campaign
2. Get your campaign URL
3. Update the GoFundMe link in the donation page

## Customization

### Colors and Branding
- Update colors in `tailwind.config.js`
- Replace logo and favicon in the `public` folder
- Update contact information in the footer and contact page

### Content Management
- Use the admin panel to add/edit pets and blog posts
- Update mission statement and about content
- Customize donation amounts and impact descriptions

### Images
- Replace placeholder images with your own high-quality photos
- Ensure images are optimized for web (WebP format recommended)
- Update image URLs in the pet and blog data

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d build"
   }
   ```
3. Run `npm run deploy`

## Security Considerations

- **SSL Certificate**: Ensure your domain has a valid SSL certificate
- **Payment Security**: All payment integrations use secure, encrypted connections
- **Form Validation**: Client-side and server-side validation implemented
- **Input Sanitization**: All user inputs are sanitized before processing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Images are optimized and lazy-loaded
- CSS and JavaScript are minified in production
- Fonts are preloaded for better performance
- Responsive images for different screen sizes

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## Support

For support and questions:
- Email: info@petsaidrescue.org
- Phone: (555) 123-PETS
- Website: https://petsaidrescue.org

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Images from Unsplash
- Icons from Lucide React
- Fonts from Google Fonts
- Built with Create React App
