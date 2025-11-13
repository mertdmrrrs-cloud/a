@echo off
REM CaseSolver Online - Windows Deployment Script

echo 🕵️ CaseSolver Online - Deployment Script
echo ========================================
echo.

REM Renk kodları (Windows cmd'de sınırlı destek)
set "RED=[91m"
set "GREEN=[92m"
set "BLUE=[94m"
set "YELLOW=[93m"
set "NC=[0m"

REM Çıkış fonksiyonu
goto :main

:exit_error
echo %RED%❌ %1%NC%
exit /b 1

:success_msg
echo %GREEN%✅ %1%NC%
exit /b 0

:info_msg
echo %BLUE%ℹ️ %1%NC%
exit /b 0

:warning_msg
echo %YELLOW%⚠️ %1%NC%
exit /b 0

REM Node.js kontrol et
:check_node
where node >nul 2>&1
if errorlevel 1 goto :node_missing
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
goto :check_npm

:node_missing
call :exit_error "Node.js yüklü değil! Lütfen Node.js yükleyin: https://nodejs.org"

REM NPM kontrol et
:check_npm
where npm >nul 2>&1
if errorlevel 1 goto :npm_missing
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
call :info_msg "NPM %NPM_VERSION% bulundu"
goto :continue

:npm_missing
call :exit_error "NPM yüklü değil!"

REM Bağımlılıkları yükle
:install_deps
call :info_msg "Bağımlılıklar yükleniyor..."
npm install
if errorlevel 1 goto :install_failed
call :success_msg "Bağımlılıklar başarıyla yüklendi"
goto :eof

:install_failed
call :exit_error "Bağımlılık yükleme hatası"

REM Build işlemi
:build_project
call :info_msg "Proje build ediliyor..."
npm run build
if errorlevel 1 (
    call :warning_msg "Build hatası, mevcut dosyalarla devam ediliyor"
) else (
    call :success_msg "Build işlemi tamamlandı"
)
goto :eof

REM Vercel deployment
:deploy_vercel
echo.
echo %BLUE%🚀 Vercel Deployment%NC%
echo ====================

REM Vercel CLI kontrol et
where vercel >nul 2>&1
if errorlevel 1 (
    call :warning_msg "Vercel CLI yüklü değil. Yükleniyor..."
    npm install -g vercel
    if errorlevel 1 goto :vercel_install_failed
)

REM Login kontrol et
vercel whoami >nul 2>&1
if errorlevel 1 (
    call :warning_msg "Vercel hesabı bulunamadı. Login yapmanız gerekiyor."
    vercel login
    if errorlevel 1 goto :vercel_login_failed
) else (
    for /f "tokens=*" %%i in ('vercel whoami') do set VERCEL_USER=%%i
    call :success_msg "Vercel hesabı bulundu: %VERCEL_USER%"
)

REM Deploy
call :info_msg "Deploy işlemi başlıyor..."
vercel --prod
if errorlevel 1 goto :vercel_deploy_failed
call :success_msg "Vercel deployment tamamlandı!"
goto :end

:vercel_install_failed
call :exit_error "Vercel CLI yükleme hatası"

:vercel_login_failed
call :exit_error "Vercel login hatası"

:vercel_deploy_failed
call :exit_error "Vercel deployment hatası"

REM Netlify deployment
:deploy_netlify
echo.
echo %BLUE%🚀 Netlify Deployment%NC%
echo ====================

REM Netlify CLI kontrol et
where netlify >nul 2>&1
if errorlevel 1 (
    call :warning_msg "Netlify CLI yüklü değil. Yükleniyor..."
    npm install -g netlify-cli
    if errorlevel 1 goto :netlify_install_failed
)

REM Build ve deploy
call :build_project
call :info_msg "Netlify'e deploy ediliyor..."
netlify deploy --prod --dir=dist
if errorlevel 1 goto :netlify_deploy_failed
call :success_msg "Netlify deployment tamamlandı!"
goto :end

:netlify_install_failed
call :exit_error "Netlify CLI yükleme hatası"

:netlify_deploy_failed
call :exit_error "Netlify deployment hatası"

REM GitHub Pages setup
:setup_github
echo.
echo %BLUE%📁 GitHub Pages Setup%NC%
echo ====================

REM Git kontrol et
where git >nul 2>&1
if errorlevel 1 goto :git_missing

REM Git repo kontrolü
if not exist ".git" (
    call :info_msg "Git repository oluşturuluyor..."
    git init
)

REM GitHub remote kontrolü
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    set /p REPO_URL="GitHub repository URL'sini girin (örnek: https://github.com/username/case-solver-online.git): "
    git remote add origin !REPO_URL!
)

REM Build ve push
call :build_project
call :info_msg "GitHub'a push ediliyor..."
git add .
git commit -m "Deploy: CaseSolver Online - %date% %time%" >nul 2>&1 || call :warning_msg "Commit hatası"
git push -u origin main || call :warning_msg "Push hatası"

call :success_msg "GitHub setup tamamlandı!"
echo.
echo %YELLOW%⚠️ GitHub Pages'i aktifleştirmeniz gerekiyor:%NC%
echo "1. GitHub repository'nize gidin"
echo "2. Settings ^> Pages seçeneğine tıklayın"
echo "3. Source: Deploy from a branch seçin"
echo "4. Branch: main, Folder: / (root) seçin"
echo "5. Save tıklayın"
goto :end

:git_missing
call :exit_error "Git yüklü değil!"

REM Local server başlat
:serve_local
echo.
echo %BLUE%🖥️ Local Server%NC%
echo ===============

REM Port kontrol
netstat -an | find ":3000" >nul 2>&1
if not errorlevel 1 (
    set PORT=3001
    call :info_msg "Port 3000 dolu, 3001 kullanılıyor"
) else (
    set PORT=3000
)

call :info_msg "Local server başlatılıyor..."
npm run dev
echo.
call :success_msg "Server başlatıldı!"
echo %GREEN%🎮 Oyunu oynayın: http://localhost:%PORT%%NC%
echo %YELLOW%Press Ctrl+C to stop server%NC%
goto :end

REM Ana menü
:main_menu
echo Lütfen bir seçenek seçin:
echo 1^) 🚀 Vercel Deploy
echo 2^) 🚀 Netlify Deploy
echo 3^) 📁 GitHub Pages Setup
echo 4^) 🖥️ Local Server Başlat
echo 5^) 🔨 Build Projesi
echo 6^) ❌ Çıkış
echo.
set /p CHOICE="Seçiminizi girin (1-6): "

if "%CHOICE%"=="1" goto :deploy_vercel
if "%CHOICE%"=="2" goto :deploy_netlify
if "%CHOICE%"=="3" goto :setup_github
if "%CHOICE%"=="4" goto :serve_local
if "%CHOICE%"=="5" goto :build_project
if "%CHOICE%"=="6" goto :end
call :warning_msg "Geçersiz seçim"
goto :main_menu

REM Yardım
:show_help
echo Kullanım: %0 [komut]
echo.
echo Komutlar:
echo   vercel     - Vercel'e deploy et
echo   netlify    - Netlify'e deploy et
echo   github     - GitHub Pages setup
echo   serve      - Local server başlat
echo   build      - Proje build et
echo   help       - Bu yardım mesajını göster
echo.
echo Örnek:
echo   %0 vercel    # Vercel'e deploy et
echo   %0 serve     # Local server başlat
goto :end

REM Komut satırı argümanları işleme
:continue
set "ARG=%~1"

if "%ARG%"=="" goto :main_menu
if "%ARG%"=="vercel" goto :deploy_vercel
if "%ARG%"=="netlify" goto :deploy_netlify
if "%ARG%"=="github" goto :setup_github
if "%ARG%"=="serve" goto :serve_local
if "%ARG%"=="build" goto :build_project
if "%ARG%"=="help" goto :show_help
if "%ARG%"=="-h" goto :show_help
if "%ARG%"=="--help" goto :show_help

call :warning_msg "Bilinmeyen komut: %ARG%"
call :show_help
goto :end

:end
echo.
echo İşlem tamamlandı!
pause