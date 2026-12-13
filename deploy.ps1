param(
  [string]$Message = "Update Shivani Cake World website"
)

$ErrorActionPreference = "Stop"
$env:WRANGLER_HIDE_BANNER = "true"

Write-Host "==> Checking Git status..." -ForegroundColor Cyan
$status = git status --porcelain
if ($status) {
  git add -A
  git commit -m $Message
  Write-Host "==> Committed changes to local Git (main)." -ForegroundColor Green
} else {
  Write-Host "==> Working tree clean; no new Git changes to commit." -ForegroundColor Yellow
}

$remoteUrl = $null
try {
  $remoteUrl = (git remote get-url origin 2>$null)
} catch {}

if ($remoteUrl) {
  Write-Host "==> Pushing to remote 'origin' ($remoteUrl)..." -ForegroundColor Cyan
  git push -u origin main
} else {
  Write-Host "==> No Git remote 'origin' configured yet (local Git updated)." -ForegroundColor Yellow
}

$commitHash = (git rev-parse --short HEAD).Trim()
$dist = Join-Path $env:TEMP "shivani-cake-world-dist"
if (Test-Path $dist) {
  Remove-Item -Recurse -Force $dist
}
New-Item -ItemType Directory -Force -Path (Join-Path $dist "assets") | Out-Null

Copy-Item "index.html","menu.html","themes.html","guide.html","about.html","order.html","contact.html","styles.css","script.js" $dist -Force
Copy-Item "assets\*" (Join-Path $dist "assets") -Force

Write-Host "==> Deploying to Cloudflare Pages (shivani-cake-world)..." -ForegroundColor Cyan
npx.cmd --no-install wrangler pages deploy "$dist" --project-name=shivani-cake-world --branch=main --commit-hash="$commitHash" --commit-message="$Message"

Remove-Item -Recurse -Force $dist -ErrorAction SilentlyContinue
Write-Host "==> Done! Live at https://shivani-cake-world.pages.dev/" -ForegroundColor Green
