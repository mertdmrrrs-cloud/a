#!/bin/bash

# CaseSolver Online - Deployment Script
# Bu script projeyi birkaç farklı platforma deploy etmenizi sağlar

echo "🕵️ CaseSolver Online - Deployment Script"
echo "========================================"
echo ""

# Renk kodları
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Çıkış fonksiyonu
exit_with_message() {
    echo -e "${RED}❌ $1${NC}"
    exit 1
}

# Başarı fonksiyonu
success_with_message() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Bilgi fonksiyonu
info_with_message() {
    echo -e "${BLUE}ℹ️ $1${NC}"
}

# Uyarı fonksiyonu
warning_with_message() {
    echo -e "${YELLOW}⚠️ $1${NC}"
}

# Node.js kontrol et
check_node() {
    if ! command -v node &> /dev/null; then
        exit_with_message "Node.js yüklü değil! Lütfen Node.js yükleyin: https://nodejs.org"
    fi
    info_with_message "Node.js $(node --version) bulundu"
}

# NPM kontrol et
check_npm() {
    if ! command -v npm &> /dev/null; then
        exit_with_message "NPM yüklü değil!"
    fi
    info_with_message "NPM $(npm --version) bulundu"
}

# Bağımlılıkları yükle
install_deps() {
    info_with_message "Bağımlılıklar yükleniyor..."
    if npm install; then
        success_with_message "Bağımlılıklar başarıyla yüklendi"
    else
        exit_with_message "Bağımlılık yükleme hatası"
    fi
}

# Build işlemi
build_project() {
    info_with_message "Proje build ediliyor..."
    if npm run build; then
        success_with_message "Build işlemi tamamlandı"
    else
        warning_with_message "Build hatası, mevcut dosyalarla devam ediliyor"
    fi
}

# Vercel deployment
deploy_vercel() {
    echo ""
    echo -e "${BLUE}🚀 Vercel Deployment${NC}"
    echo "===================="
    
    # Vercel CLI kontrol et
    if ! command -v vercel &> /dev/null; then
        warning_with_message "Vercel CLI yüklü değil. Yükleniyor..."
        npm install -g vercel || exit_with_message "Vercel CLI yükleme hatası"
    fi
    
    # Login kontrol et
    info_with_message "Vercel hesabınızı kontrol ediyor..."
    if vercel whoami &> /dev/null; then
        success_with_message "Vercel hesabı bulundu: $(vercel whoami)"
    else
        warning_with_message "Vercel hesabı bulunamadı. Login yapmanız gerekiyor."
        vercel login || exit_with_message "Vercel login hatası"
    fi
    
    # Deploy
    info_with_message "Deploy işlemi başlıyor..."
    if vercel --prod; then
        success_with_message "Vercel deployment tamamlandı!"
    else
        exit_with_message "Vercel deployment hatası"
    fi
}

# Netlify deployment
deploy_netlify() {
    echo ""
    echo -e "${BLUE}🚀 Netlify Deployment${NC}"
    echo "===================="
    
    # Netlify CLI kontrol et
    if ! command -v netlify &> /dev/null; then
        warning_with_message "Netlify CLI yüklü değil. Yükleniyor..."
        npm install -g netlify-cli || exit_with_message "Netlify CLI yükleme hatası"
    fi
    
    # Build
    build_project
    
    # Deploy
    info_with_message "Netlify'e deploy ediliyor..."
    if netlify deploy --prod --dir=dist; then
        success_with_message "Netlify deployment tamamlandı!"
    else
        exit_with_message "Netlify deployment hatası"
    fi
}

# GitHub Pages setup
setup_github() {
    echo ""
    echo -e "${BLUE}📁 GitHub Pages Setup${NC}"
    echo "===================="
    
    # Git kontrol et
    if ! command -v git &> /dev/null; then
        exit_with_message "Git yüklü değil!"
    fi
    
    # Git repo kontrolü
    if [ ! -d ".git" ]; then
        info_with_message "Git repository oluşturuluyor..."
        git init
    fi
    
    # GitHub remote kontrolü
    if ! git remote get-url origin &> /dev/null; then
        echo -n "GitHub repository URL'sini girin (örnek: https://github.com/username/case-solver-online.git): "
        read -r repo_url
        git remote add origin "$repo_url" || warning_with_message "Remote zaten mevcut olabilir"
    fi
    
    # Build ve push
    build_project
    info_with_message "GitHub'a push ediliyor..."
    git add .
    git commit -m "Deploy: CaseSolver Online - $(date)" || warning_with_message "Commit hatası"
    git push -u origin main || warning_with_message "Push hatası"
    
    success_with_message "GitHub setup tamamlandı!"
    echo ""
    echo -e "${YELLOW}⚠️ GitHub Pages'i aktifleştirmeniz gerekiyor:${NC}"
    echo "1. GitHub repository'nize gidin"
    echo "2. Settings > Pages seçeneğine tıklayın"
    echo "3. Source: Deploy from a branch seçin"
    echo "4. Branch: main, Folder: / (root) seçin"
    echo "5. Save tıklayın"
}

# Local server başlat
serve_local() {
    echo ""
    echo -e "${BLUE}🖥️ Local Server${NC}"
    echo "================="
    
    # Port kontrol
    port=3000
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        port=3001
        info_with_message "Port 3000 dolu, 3001 kullanılıyor"
    fi
    
    info_with_message "Local server başlatılıyor..."
    if npm run dev; then
        echo ""
        success_with_message "Server başlatıldı!"
        echo -e "${GREEN}🎮 Oyunu oynayın: http://localhost:$port${NC}"
        echo -e "${YELLOW}Press Ctrl+C to stop server${NC}"
    fi
}

# Yardım
show_help() {
    echo "Kullanım: $0 [komut]"
    echo ""
    echo "Komutlar:"
    echo "  vercel     - Vercel'e deploy et"
    echo "  netlify    - Netlify'e deploy et"
    echo "  github     - GitHub Pages setup"
    echo "  serve      - Local server başlat"
    echo "  build      - Proje build et"
    echo "  help       - Bu yardım mesajını göster"
    echo ""
    echo "Örnek:"
    echo "  $0 vercel    # Vercel'e deploy et"
    echo "  $0 serve     # Local server başlat"
}

# Ana menü
main_menu() {
    echo "Lütfen bir seçenek seçin:"
    echo "1) 🚀 Vercel Deploy"
    echo "2) 🚀 Netlify Deploy"
    echo "3) 📁 GitHub Pages Setup"
    echo "4) 🖥️ Local Server Başlat"
    echo "5) 🔨 Build Projesi"
    echo "6) ❌ Çıkış"
    echo ""
    echo -n "Seçiminizi girin (1-6): "
    read -r choice
    
    case $choice in
        1) deploy_vercel ;;
        2) deploy_netlify ;;
        3) setup_github ;;
        4) serve_local ;;
        5) build_project ;;
        6) exit 0 ;;
        *) warning_with_message "Geçersiz seçim" ;;
    esac
}

# Komut satırı argümanları
case "${1:-menu}" in
    "vercel")
        check_node && check_npm && install_deps && deploy_vercel
        ;;
    "netlify")
        check_node && check_npm && install_deps && deploy_netlify
        ;;
    "github")
        check_npm && setup_github
        ;;
    "serve")
        check_node && serve_local
        ;;
    "build")
        check_npm && install_deps && build_project
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    "menu"|"")
        check_node && check_npm && main_menu
        ;;
    *)
        warning_with_message "Bilinmeyen komut: $1"
        show_help
        ;;
esac