#!/bin/bash

# Git deployment script for portfolio
echo "🚀 Portfolio Git Deployment Script"
echo "=================================="

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
fi

# Add all files
echo "📝 Adding all files to Git..."
git add .

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "⚠️  No changes to commit"
else
    # Commit changes
    echo "💾 Committing changes..."
    read -p "Enter commit message (or press Enter for default): " commit_message
    if [ -z "$commit_message" ]; then
        commit_message="Portfolio update - $(date '+%Y-%m-%d %H:%M')"
    fi
    git commit -m "$commit_message"
    echo "✅ Changes committed: $commit_message"
fi

# Set main branch
git branch -M main

echo ""
echo "🌐 DEPLOYMENT OPTIONS:"
echo "======================"
echo ""
echo "1️⃣  GITHUB PAGES (Free + Custom Domain)"
echo "   • Create repository: your-username.github.io"
echo "   • Make it PUBLIC (required for free)"
echo "   • Run: git remote add origin [YOUR_REPO_URL]"
echo "   • Run: git push -u origin main"
echo "   • Enable Pages in Settings"
echo ""
echo "2️⃣  NETLIFY (Easiest - Drag & Drop)"
echo "   • Create ZIP of this folder"
echo "   • Go to: app.netlify.com/drop"
echo "   • Drag ZIP file"
echo ""
echo "3️⃣  VERCEL (Professional)"
echo "   • Push to GitHub first (option 1)"
echo "   • Go to: vercel.com"
echo "   • Import GitHub repository"
echo ""

# Check if remote exists
if git remote get-url origin &> /dev/null; then
    echo "4️⃣  PUSH TO EXISTING REPOSITORY"
    echo "   • Running: git push origin main"
    
    read -p "Push to existing repository? (y/n): " push_confirm
    if [ "$push_confirm" = "y" ] || [ "$push_confirm" = "Y" ]; then
        git push origin main
        echo "✅ Successfully pushed to repository!"
        echo ""
        echo "🎉 Your portfolio should be live shortly!"
        echo "Check your hosting platform for the live URL."
    fi
else
    echo ""
    echo "📋 NEXT STEPS:"
    echo "1. Create a GitHub repository"
    echo "2. Copy the repository URL"
    echo "3. Run: git remote add origin [URL]"
    echo "4. Run: git push -u origin main"
fi

echo ""
echo "✨ Portfolio files ready for deployment!"
echo "📧 Contact form will save to: contact_messages.txt"
echo "🔗 Don't forget to update project links with live URLs!"