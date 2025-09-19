#!/bin/bash

# Pets Aid Rescue Website Deployment Script
# This script helps you deploy your website to various hosting platforms

echo "🐕🐱 Pets Aid Rescue Website Deployment Script 🐕🐱"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project for production..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🚀 Your website is ready for deployment!"
    echo ""
    echo "📁 Build files are in the 'build' directory"
    echo ""
    echo "🌐 Deployment Options:"
    echo "1. Netlify (Recommended):"
    echo "   - Go to https://netlify.com"
    echo "   - Drag and drop the 'build' folder"
    echo "   - Connect your domain in Netlify dashboard"
    echo ""
    echo "2. Vercel:"
    echo "   - Install Vercel CLI: npm install -g vercel"
    echo "   - Run: vercel"
    echo "   - Follow the prompts"
    echo ""
    echo "3. Traditional Hosting:"
    echo "   - Upload the contents of 'build' folder to your web server"
    echo "   - Configure DNS records"
    echo ""
    echo "📖 For detailed instructions, see DOMAIN_SETUP_GUIDE.md"
    echo ""
    echo "🎉 Good luck with your deployment!"
else
    echo "❌ Build failed. Please check for errors and try again."
    exit 1
fi
