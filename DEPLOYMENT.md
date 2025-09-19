# Deployment Guide

This guide will help you deploy your Pets Aid Rescue website to various hosting platforms.

## Prerequisites

- Node.js installed on your system
- Git repository set up
- Domain name (optional but recommended)

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Build for production**:
   ```bash
   npm run build
   ```

3. **Test the build locally**:
   ```bash
   npx serve -s build
   ```

## Deployment Options

### 1. Netlify (Recommended)

**Pros**: Easy setup, automatic deployments, form handling, SSL included
**Cons**: Limited server-side functionality

#### Steps:
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign up
3. Click "New site from Git"
4. Connect your GitHub repository
5. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"

#### Environment Variables (Optional):
- `REACT_APP_PAYPAL_CLIENT_ID`: Your PayPal client ID
- `REACT_APP_PAYSTACK_PUBLIC_KEY`: Your Paystack public key

### 2. Vercel

**Pros**: Excellent performance, easy deployment, serverless functions
**Cons**: More complex for beginners

#### Steps:
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts
4. Your site will be deployed automatically

### 3. GitHub Pages

**Pros**: Free hosting, easy setup
**Cons**: Limited to static sites, no server-side functionality

#### Steps:
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "scripts": {
     "deploy": "gh-pages -d build"
   }
   ```
3. Run `npm run deploy`

### 4. Traditional Web Hosting

**Pros**: Full control, can add backend services
**Cons**: More complex setup, requires server management

#### Steps:
1. Build your project: `npm run build`
2. Upload the `build` folder contents to your web server
3. Configure your web server to serve the React app
4. Set up SSL certificate

## Domain Configuration

### Custom Domain Setup

1. **Purchase a domain** from a registrar (GoDaddy, Namecheap, etc.)
2. **Configure DNS**:
   - For Netlify: Add CNAME record pointing to your Netlify site
   - For Vercel: Add A record pointing to Vercel's IP
   - For GitHub Pages: Add CNAME file in your repository

### SSL Certificate

- **Netlify**: Automatic SSL with Let's Encrypt
- **Vercel**: Automatic SSL
- **GitHub Pages**: Automatic SSL for custom domains
- **Traditional hosting**: Install SSL certificate from your hosting provider

## Payment Integration Setup

### PayPal Integration

1. Create a PayPal Developer account
2. Create a new application
3. Get your Client ID
4. Update the donation page with your PayPal button ID

### Paystack Integration

1. Sign up for Paystack
2. Get your public key from the dashboard
3. Update the admin settings with your keys

### CashApp Integration

1. Create a CashApp account
2. Get your CashApp handle
3. Update the donation page with your handle

### GoFundMe Integration

1. Create a GoFundMe campaign
2. Get your campaign URL
3. Update the donation page with your campaign link

## Environment Variables

Create a `.env` file in your project root:

```env
REACT_APP_PAYPAL_CLIENT_ID=your_paypal_client_id
REACT_APP_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
REACT_APP_CASHAPP_HANDLE=your_cashapp_handle
REACT_APP_GOFUNDME_URL=your_gofundme_url
REACT_APP_CONTACT_EMAIL=info@petsaidrescue.org
REACT_APP_CONTACT_PHONE=(555) 123-PETS
```

## Performance Optimization

### Before Deployment

1. **Optimize images**:
   - Use WebP format when possible
   - Compress images to reduce file size
   - Use appropriate image dimensions

2. **Enable gzip compression** on your server

3. **Set up caching headers** for static assets

### After Deployment

1. **Test your site** on different devices and browsers
2. **Check page speed** using Google PageSpeed Insights
3. **Monitor performance** using tools like Google Analytics

## Security Considerations

### SSL/HTTPS
- Always use HTTPS in production
- Set up HTTP to HTTPS redirects
- Use HSTS headers for additional security

### Content Security Policy
Add CSP headers to prevent XSS attacks:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://www.paypal.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.paystack.co;">
```

### Form Security
- Implement CSRF protection
- Validate all form inputs
- Use rate limiting for contact forms

## Monitoring and Analytics

### Google Analytics
1. Create a Google Analytics account
2. Get your tracking ID
3. Add the tracking code to your site

### Error Monitoring
Consider using services like:
- Sentry for error tracking
- LogRocket for session replay
- Hotjar for user behavior analysis

## Backup Strategy

1. **Code backup**: Use Git with remote repository
2. **Content backup**: Regular exports of pet and blog data
3. **Database backup**: If using a database, set up regular backups

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Monitor site performance
- Review and update content
- Check for broken links
- Update payment integration settings

### Updates
- Keep React and dependencies updated
- Monitor security advisories
- Test updates in staging environment first

## Troubleshooting

### Common Issues

1. **Build fails**: Check for TypeScript errors and missing dependencies
2. **Images not loading**: Verify image URLs and file paths
3. **Payment not working**: Check API keys and integration settings
4. **Forms not submitting**: Verify form validation and network requests

### Getting Help

- Check the browser console for errors
- Review server logs
- Test in different browsers
- Contact hosting provider support

## Cost Estimation

### Free Options
- GitHub Pages: Free
- Netlify: Free tier available
- Vercel: Free tier available

### Paid Options
- Custom domain: $10-15/year
- Premium hosting: $5-20/month
- SSL certificate: Often included with hosting
- Payment processing: 2.9% + $0.30 per transaction

## Next Steps

1. **Set up monitoring** and analytics
2. **Create backup procedures**
3. **Plan for scaling** as your rescue grows
4. **Consider adding a backend** for advanced features
5. **Implement SEO optimization**
6. **Set up automated testing**

Remember to test everything thoroughly before going live!
