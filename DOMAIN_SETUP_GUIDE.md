# Domain Setup Guide - Connecting Your Domain to Your Website

## 🌐 **Step-by-Step Domain Connection Process**

### **Step 1: Choose Your Hosting Platform**

I recommend **Netlify** (easiest) or **Vercel** (most powerful) for hosting your React website:

#### **Option A: Netlify (Recommended for Beginners)**
- Free tier available
- Automatic deployments from GitHub
- Easy domain connection
- Built-in SSL certificates

#### **Option B: Vercel (Recommended for Advanced Users)**
- Excellent performance
- Advanced features
- Easy domain management
- Great for React applications

#### **Option C: Traditional Web Hosting**
- cPanel-based hosting (GoDaddy, Bluehost, etc.)
- More control but requires manual setup
- Good for long-term hosting

---

## 🚀 **Method 1: Netlify Deployment (Recommended)**

### **Step 1: Prepare Your Website for Production**

```bash
# Build your website for production
npm run build
```

### **Step 2: Deploy to Netlify**

1. **Go to [netlify.com](https://netlify.com)** and sign up
2. **Connect your GitHub account** (if you have your code on GitHub)
3. **Or drag and drop** your `build` folder directly to Netlify
4. **Your site will be live** at a URL like `https://amazing-name-123456.netlify.app`

### **Step 3: Connect Your Domain**

1. **In Netlify Dashboard:**
   - Go to "Site settings" → "Domain management"
   - Click "Add custom domain"
   - Enter your domain name (e.g., `petsaidrescue.org`)

2. **Configure DNS at Your Domain Registrar:**
   - Go to your domain registrar (GoDaddy, Namecheap, etc.)
   - Find DNS settings
   - Add these records:

   ```
   Type: CNAME
   Name: www
   Value: your-site-name.netlify.app
   
   Type: A
   Name: @
   Value: 75.2.60.5
   ```

3. **Wait for DNS Propagation** (usually 24-48 hours)

---

## ⚡ **Method 2: Vercel Deployment**

### **Step 1: Install Vercel CLI**

```bash
npm install -g vercel
```

### **Step 2: Deploy to Vercel**

```bash
# In your project directory
vercel

# Follow the prompts:
# - Link to existing project? No
# - Project name: pets-aid-rescue
# - Directory: ./
# - Override settings? No
```

### **Step 3: Connect Your Domain**

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your domain

2. **Configure DNS:**
   ```
   Type: A
   Name: @
   Value: 76.76.19.61
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

---

## 🏠 **Method 3: Traditional Web Hosting**

### **Step 1: Build Your Website**

```bash
npm run build
```

### **Step 2: Upload to Your Hosting**

1. **Compress the `build` folder** into a ZIP file
2. **Upload via cPanel File Manager** or FTP
3. **Extract files** to your `public_html` directory
4. **Create `.htaccess` file** for React routing:

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

### **Step 3: Configure Domain**

1. **Point your domain** to your hosting provider's nameservers
2. **Update DNS records** as provided by your hosting company

---

## 🔧 **DNS Configuration Details**

### **Common DNS Record Types:**

#### **A Record (IPv4 Address)**
```
Type: A
Name: @ (or leave blank)
Value: Your hosting provider's IP address
TTL: 3600 (or default)
```

#### **CNAME Record (Alias)**
```
Type: CNAME
Name: www
Value: your-site.netlify.app (or your hosting provider's domain)
TTL: 3600
```

#### **MX Record (Email - Optional)**
```
Type: MX
Name: @
Value: mail.yourdomain.com
Priority: 10
```

---

## 📧 **Email Setup (Optional)**

### **Professional Email with Your Domain**

1. **Google Workspace** (Recommended)
   - Professional email addresses
   - Gmail interface
   - $6/month per user

2. **Microsoft 365**
   - Outlook integration
   - Office applications
   - $5/month per user

3. **Zoho Mail**
   - Free tier available
   - Professional features
   - Good alternative to Google

### **Email DNS Configuration:**
```
Type: MX
Name: @
Value: aspmx.l.google.com
Priority: 1

Type: MX
Name: @
Value: alt1.aspmx.l.google.com
Priority: 5
```

---

## 🔒 **SSL Certificate Setup**

### **Automatic SSL (Recommended)**
- **Netlify**: Automatic SSL included
- **Vercel**: Automatic SSL included
- **Cloudflare**: Free SSL with domain proxy

### **Manual SSL Certificate**
1. **Let's Encrypt** (Free)
2. **Your hosting provider's SSL**
3. **Third-party SSL providers**

---

## 🎯 **Domain Configuration Checklist**

### **Before Going Live:**
- [ ] Domain registered and active
- [ ] DNS records configured correctly
- [ ] Website deployed to hosting platform
- [ ] SSL certificate installed
- [ ] Email configured (if needed)
- [ ] Website tested on live domain
- [ ] Analytics tracking set up
- [ ] Social media links updated

### **After Going Live:**
- [ ] Test all website functionality
- [ ] Check mobile responsiveness
- [ ] Verify payment integrations work
- [ ] Test contact forms
- [ ] Check page loading speeds
- [ ] Set up Google Analytics
- [ ] Submit to Google Search Console

---

## 🚨 **Common Issues & Solutions**

### **DNS Not Working:**
- **Wait 24-48 hours** for DNS propagation
- **Check DNS records** are correct
- **Clear browser cache** and try again
- **Use DNS checker tools** to verify

### **SSL Certificate Issues:**
- **Wait for automatic SSL** to activate
- **Check domain verification** is complete
- **Contact hosting support** if needed

### **Website Not Loading:**
- **Check file upload** is complete
- **Verify .htaccess file** is present
- **Check hosting provider** status
- **Review error logs** in hosting panel

---

## 📞 **Getting Help**

### **If You Need Assistance:**

1. **Hosting Provider Support:**
   - Most hosting companies offer 24/7 support
   - They can help with DNS configuration

2. **Domain Registrar Support:**
   - Help with DNS record setup
   - Domain transfer assistance

3. **Community Forums:**
   - Netlify Community
   - Vercel Community
   - Stack Overflow

---

## 🎉 **Final Steps**

Once your domain is connected:

1. **Update your website** with the new domain
2. **Test everything** thoroughly
3. **Set up Google Analytics**
4. **Submit to search engines**
5. **Share your new website** with the world!

Your professional rescue center website will be live at your custom domain, ready to help you save more lives! 🐕🐱❤️

---

**Need help with any of these steps? Let me know which hosting method you'd prefer, and I can provide more detailed instructions!**
