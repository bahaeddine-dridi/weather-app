# 🚀 Quick Deploy Script

Write-Host "=================================" -ForegroundColor Cyan
Write-Host "  Weather App - Git Deployment" -ForegroundColor Cyan
Write-Host "  By Baha Eddine DRIDI" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git initialized" -ForegroundColor Green
} else {
    Write-Host "✓ Git already initialized" -ForegroundColor Green
}

Write-Host ""
Write-Host "Adding remote repository..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/bahaeddine-dridi/weather-app.git
Write-Host "✓ Remote added: https://github.com/bahaeddine-dridi/weather-app.git" -ForegroundColor Green

Write-Host ""
Write-Host "Staging all files..." -ForegroundColor Yellow
git add .
Write-Host "✓ Files staged" -ForegroundColor Green

Write-Host ""
$commitMessage = Read-Host "Enter commit message (or press Enter for default)"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Deploy Weather App - $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m $commitMessage
Write-Host "✓ Changes committed" -ForegroundColor Green

Write-Host ""
Write-Host "Setting main branch..." -ForegroundColor Yellow
git branch -M main
Write-Host "✓ Branch set to main" -ForegroundColor Green

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main --force
Write-Host "✓ Code pushed to GitHub!" -ForegroundColor Green

Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "  Deployment Instructions" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to: https://dashboard.render.com/" -ForegroundColor White
Write-Host "2. Click 'New +' → 'Web Service'" -ForegroundColor White
Write-Host "3. Connect your repository:" -ForegroundColor White
Write-Host "   https://github.com/bahaeddine-dridi/weather-app" -ForegroundColor Cyan
Write-Host "4. Configure:" -ForegroundColor White
Write-Host "   - Name: weather-app" -ForegroundColor Gray
Write-Host "   - Environment: Docker" -ForegroundColor Gray
Write-Host "   - Plan: Free" -ForegroundColor Gray
Write-Host "5. Click 'Create Web Service'" -ForegroundColor White
Write-Host ""
Write-Host "Your app will be live in ~5-10 minutes! 🎉" -ForegroundColor Green
Write-Host ""
Write-Host "Repository: https://github.com/bahaeddine-dridi/weather-app" -ForegroundColor Cyan
Write-Host "Portfolio: https://baha-porfolio.onrender.com" -ForegroundColor Cyan
Write-Host ""
