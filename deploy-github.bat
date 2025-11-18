@echo off
echo 🚀 Portfolio Git Deployment Script
echo ==================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Git is not installed. Please install Git first.
    echo Download from: https://git-scm.com/download/win
    pause
    exit /b 1
)

REM Initialize git repository if not exists
if not exist ".git" (
    echo 📁 Initializing Git repository...
    git init
    echo ✅ Git repository initialized
)

REM Add all files
echo 📝 Adding all files to Git...
git add .

REM Check for changes and commit
set /p commit_message="Enter commit message (or press Enter for default): "
if "%commit_message%"=="" (
    set "commit_message=Portfolio update - %date% %time%"
)

git commit -m "%commit_message%"
echo ✅ Changes committed: %commit_message%

REM Set main branch
git branch -M main

echo.
echo 🌐 DEPLOYMENT OPTIONS:
echo ======================
echo.
echo 1️⃣  GITHUB PAGES (Free + Custom Domain)
echo    • Go to GitHub.com and create new repository
echo    • Name it: your-username.github.io
echo    • Make it PUBLIC (required for free GitHub Pages)
echo    • Copy the repository URL
echo    • Run: git remote add origin [YOUR_REPO_URL]
echo    • Run: git push -u origin main
echo    • Go to Settings ^> Pages and enable GitHub Pages
echo.
echo 2️⃣  NETLIFY (Easiest - 2 minutes)
echo    • Create ZIP of this Portfolio folder
echo    • Go to: app.netlify.com/drop
echo    • Drag ZIP file ^> Get instant live URL!
echo.
echo 3️⃣  VERCEL (Professional)
echo    • Push to GitHub first (option 1)
echo    • Go to: vercel.com ^> Import repository
echo.

REM Check if remote repository is already set
git remote get-url origin >nul 2>&1
if not errorlevel 1 (
    echo 4️⃣  PUSH TO EXISTING REPOSITORY
    echo    Repository URL found. Ready to push!
    echo.
    set /p push_confirm="Push to existing repository? (y/n): "
    if /i "%push_confirm%"=="y" (
        echo Pushing to repository...
        git push origin main
        echo ✅ Successfully pushed to repository!
        echo.
        echo 🎉 Your portfolio should be live shortly!
        echo Check your hosting platform for the live URL.
    )
) else (
    echo.
    echo 📋 NEXT STEPS TO GO LIVE:
    echo 1. Create GitHub repository at github.com
    echo 2. Copy the repository URL
    echo 3. Run: git remote add origin [URL]
    echo 4. Run: git push -u origin main
    echo 5. Enable GitHub Pages in repository settings
)

echo.
echo ✨ PORTFOLIO FEATURES READY:
echo • 🤖 AI Assistant projects showcase
echo • 📧 Contact form saves to: contact_messages.txt
echo • 🎨 Modern responsive design
echo • 🌓 Dark/Light theme toggle
echo • 📱 Mobile-friendly layout
echo.
echo 🔗 After deployment, update project links with live URLs!
echo.
pause