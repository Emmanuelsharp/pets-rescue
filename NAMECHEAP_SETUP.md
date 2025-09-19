# Namecheap Domain Setup Guide

## 🎯 **Namecheap-Specific Instructions**

Since you're using Namecheap, here's the exact process to connect your domain to your website.

---

## 🚀 **Step 1: Deploy Your Website First**

### **Build Your Website:**
```bash
npm run build
```

### **Deploy to Netlify (Recommended for Namecheap):**
1. Go to [netlify.com](https://netlify.com)
2. Sign up for free
3. Drag and drop your `build` folder
4. Note your Netlify URL (e.g., `https://amazing-name-123456.netlify.app`)

---

## 🔧 **Step 2: Configure DNS in Namecheap**

### **Access Namecheap DNS Settings:**

1. **Log into your Namecheap account**
2. **Go to "Domain List"**
3. **Click "Manage" next to your domain**
4. **Click "Advanced DNS" tab**

### **DNS Records to Add:**

#### **For Netlify Hosting:**
```
Type: A Record
Host: @
Value: 75.2.60.5
TTL: Automatic

Type: CNAME Record
Host: www
Value: your-site-name.netlify.app
TTL: Automatic
```

#### **For Vercel Hosting:**
```
Type: A Record
Host: @
Value: 76.76.19.61
TTL: Automatic

Type: CNAME Record
Host: www
Value: cname.vercel-dns.com
TTL: Automatic
```

---

## 📝 **Step-by-Step Namecheap Configuration:**

### **1. Remove Default Records:**
- Delete any existing A records for `@`
- Delete any existing CNAME records for `www`

### **2. Add New Records:**

**For Netlify:**
1. **Click "Add New Record"**
2. **Select "A Record"**
3. **Host:** `@`
4. **Value:** `75.2.60.5`
5. **TTL:** `Automatic`
6. **Click Save**

7. **Click "Add New Record" again**
8. **Select "CNAME Record"**
9. **Host:** `www`
10. **Value:** `your-actual-netlify-url.netlify.app`
11. **TTL:** `Automatic`
12. **Click Save**

### **3. Verify Your Settings:**
Your DNS records should look like this:
```
Type    Host    Value                           TTL
A       @       75.2.60.5                      Automatic
CNAME   www     your-site.netlify.app          Automatic
```

---

## 🌐 **Step 3: Configure Netlify**

### **In Netlify Dashboard:**

1. **Go to your site settings**
2. **Click "Domain management"**
3. **Click "Add custom domain"**
4. **Enter your domain:** `yourdomain.com`
5. **Click "Verify"**

### **Netlify will show you:**
- ✅ Domain added successfully
- 🔒 SSL certificate will be issued automatically
- ⏳ DNS propagation status

---

## ⏰ **Step 4: Wait for DNS Propagation**

### **What to Expect:**
- **Immediate:** Changes saved in Namecheap
- **5-30 minutes:** Some users can access your site
- **24-48 hours:** Full global propagation
- **Up to 72 hours:** Complete worldwide access

### **Check Propagation Status:**
- Use [whatsmydns.net](https://whatsmydns.net)
- Enter your domain name
- Check A record propagation

---

## 🔍 **Step 5: Verify Everything Works**

### **Test Your Domain:**
1. **Visit your domain:** `https://yourdomain.com`
2. **Test www version:** `https://www.yourdomain.com`
3. **Check SSL certificate:** Should show green lock
4. **Test all pages:** Home, About, Pets, Donate, etc.

### **Common Issues & Solutions:**

#### **Domain Not Loading:**
- **Wait longer** (DNS can take 48+ hours)
- **Clear browser cache**
- **Try different browser/device**
- **Check DNS propagation status**

#### **SSL Certificate Issues:**
- **Wait 24 hours** for automatic SSL
- **Check Netlify SSL status**
- **Contact Netlify support** if needed

#### **www vs non-www Redirect:**
- **Netlify handles this automatically**
- **Both should work and redirect properly**

---

## 📧 **Step 6: Set Up Professional Email (Optional)**

### **Namecheap Email Hosting:**

1. **In Namecheap dashboard:**
   - Go to "Domain List"
   - Click "Manage" next to your domain
   - Click "Email" tab
   - Choose email hosting plan

2. **Create Email Addresses:**
   - `info@yourdomain.com`
   - `adopt@yourdomain.com`
   - `volunteer@yourdomain.com`

### **Alternative: Google Workspace**
- More professional features
- Better spam protection
- $6/month per user

---

## 🎯 **Namecheap-Specific Tips:**

### **DNS Management:**
- **Use "Automatic" TTL** for faster updates
- **Don't modify NS records** unless you know what you're doing
- **Keep backup of your DNS settings**

### **Domain Settings:**
- **Enable "WhoisGuard"** for privacy
- **Set domain to "Auto-Renew"**
- **Keep contact information updated**

### **Support:**
- **Namecheap has excellent 24/7 support**
- **Live chat available**
- **Knowledge base with tutorials**

---

## 🚨 **Troubleshooting Namecheap Issues:**

### **DNS Not Updating:**
1. **Check record format** (no extra spaces)
2. **Verify IP addresses** are correct
3. **Wait longer** (Namecheap can be slow)
4. **Contact Namecheap support**

### **Domain Not Pointing to Netlify:**
1. **Double-check Netlify URL** in CNAME record
2. **Ensure A record** points to `75.2.60.5`
3. **Remove conflicting records**
4. **Wait for propagation**

### **SSL Certificate Problems:**
1. **Verify domain** is properly connected in Netlify
2. **Check DNS records** are correct
3. **Wait 24 hours** for SSL activation
4. **Contact Netlify support** if needed

---

## ✅ **Final Checklist:**

- [ ] Website deployed to Netlify
- [ ] DNS records added in Namecheap
- [ ] Domain added to Netlify
- [ ] SSL certificate active
- [ ] Domain loads correctly
- [ ] www redirects properly
- [ ] All pages work
- [ ] Contact forms functional
- [ ] Payment integration tested

---

## 🎉 **You're All Set!**

Once everything is configured:

1. **Your website will be live** at your custom domain
2. **SSL certificate** will be automatically active
3. **Professional email** can be set up
4. **You can start promoting** your rescue center website!

**Need help with any of these steps? Namecheap support is excellent and can assist with DNS configuration!**

---

## 📞 **Getting Help:**

- **Namecheap Support:** 24/7 live chat
- **Netlify Support:** Community forum and docs
- **DNS Checker:** [whatsmydns.net](https://whatsmydns.net)
- **SSL Checker:** [ssllabs.com](https://ssllabs.com)

Your professional rescue center website will be live at your Namecheap domain! 🐕🐱❤️
