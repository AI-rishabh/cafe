Write-Host "Setting up Coffee Landing Page..." -ForegroundColor Cyan

# Check if node_modules exists, if not install dependencies
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    npm install gsap lucide-react
}

Write-Host "Starting Development Server..." -ForegroundColor Green
npm run dev
