# deploy.ps1 — 一键部署 dsh-appearance-kit / One-click deploy for dsh-appearance-kit
#
# 用法 / Usage:
#   在本目录下右键本文件 →「使用 PowerShell 运行」，或：
#   powershell -ExecutionPolicy Bypass -File .\deploy.ps1
#
# 作用：把 dsh-appearance-kit 复制进你的 DSH Web profile 的 node_modules，
#       并在 profile 的 cordis.patch.yml 里登记插件行（幂等，可重复运行）。
# What it does: copy the plugin into your DSH Web profile's node_modules and
#        register the plugin row in cordis.patch.yml (idempotent).

$ErrorActionPreference = "Stop"

# ── 1. 定位 DSH 主目录 / locate DSH home ──────────────────────────────────────
$dshHome = $env:DSH_HOME
if (-not $dshHome) {
    $dshHome = Join-Path $env:USERPROFILE ".dsh"
}

$profileDir = Join-Path $dshHome "profiles\web"
$pkgDir     = Join-Path $profileDir "node_modules\dsh-appearance-kit"
$patchFile  = Join-Path $profileDir "cordis.patch.yml"
$srcPkg     = Join-Path $PSScriptRoot "dsh-appearance-kit"

Write-Host "DSH Home : $dshHome" -ForegroundColor Cyan
Write-Host "Profile  : $profileDir" -ForegroundColor Cyan

# ── 2. 校验源包 / verify source package ──────────────────────────────────────
if (-not (Test-Path (Join-Path $srcPkg "package.json"))) {
    Write-Host "[错误/ERROR] 找不到 dsh-appearance-kit\package.json" -ForegroundColor Red
    Write-Host "           请把本脚本和 dsh-appearance-kit\ 文件夹放在同一目录。" -ForegroundColor Red
    exit 1
}

# ── 3. 复制到 profile / copy into profile ────────────────────────────────────
Write-Host "[1/3] 复制插件到 node_modules ..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path (Join-Path $pkgDir "lib") -Force | Out-Null
Copy-Item (Join-Path $srcPkg "package.json")      $pkgDir -Force
Copy-Item (Join-Path $srcPkg "cordis.patch.yml")  $pkgDir -Force
Copy-Item (Join-Path $srcPkg "lib\index.js")      (Join-Path $pkgDir "lib") -Force
Copy-Item (Join-Path $srcPkg "lib\client.js")     (Join-Path $pkgDir "lib") -Force
Write-Host "  已复制到 $pkgDir" -ForegroundColor Green

# ── 4. 登记插件行 / register the row (idempotent) ────────────────────────────
Write-Host "[2/3] 写入 cordis.patch.yml ..." -ForegroundColor Cyan
if (-not (Test-Path $patchFile)) {
    Set-Content -Path $patchFile -Value "# dsh profile patch" -Encoding utf8
}
$content = Get-Content $patchFile -Raw -ErrorAction SilentlyContinue
if ($content -notmatch "id:\s*appearance-kit") {
    $block = @"

- insert:
    - id: appearance-kit
      name: 'dsh-appearance-kit'
"@
    Add-Content -Path $patchFile -Value $block -Encoding utf8
    Write-Host "  已登记 appearance-kit 行" -ForegroundColor Green
} else {
    Write-Host "  appearance-kit 行已存在，跳过" -ForegroundColor Green
}

# ── 5. 完成 / done ────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "[3/3] 部署完成！/ Deployed!" -ForegroundColor Green
Write-Host "  重启 DSH 服务后生效。/ Restart the DSH service to take effect." -ForegroundColor Yellow
Write-Host "  之后在「设置 → 预设主题 / 自定义颜色 / 背景」里配置。" -ForegroundColor Yellow
Write-Host "  Then configure under Settings → Themes / Custom Colors / Background." -ForegroundColor Yellow
