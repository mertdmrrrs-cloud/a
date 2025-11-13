// CaseSolver Online - Main Game Logic
class CaseSolverGame {
    constructor() {
        this.currentSection = 'investigation';
        this.evidence = [];
        this.suspects = new Map();
        this.timeline = [];
        this.gameTimer = null;
        this.playerProfile = {
            name: "Alex Ghost Demir",
            level: 23,
            solvedCases: 15,
            successRate: 89,
            totalTime: "5.2h",
            badges: 8
        };
        
        this.initializeGame();
        this.setupEventListeners();
    }

    initializeGame() {
        // Simulate loading
        setTimeout(() => {
            this.hideLoadingScreen();
        }, 2000);

        // Initialize suspects data
        this.initializeSuspects();
        
        // Initialize evidence
        this.initializeEvidence();
        
        // Start game timer
        this.startGameTimer();
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        const mainMenu = document.getElementById('mainMenu');
        
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            mainMenu.classList.remove('hidden');
        }, 500);
    }

    initializeSuspects() {
        this.suspects.set('zeynep', {
            name: 'Dr. Zeynep Kurali',
            occupation: 'AI Araştırmacısı',
            avatar: '👩‍🔬',
            trustLevel: 23,
            suspicionLevel: 67,
            lieLevel: 10,
            status: 'active',
            background: 'Tekno Merkezi\'nde AI araştırmacısı. Patent dolandırıcılığı şüphesi.',
            evidenceAgainst: ['Güvenlik kamerası', 'Patent başvurusu', 'Banka transferi']
        });

        this.suspects.set('selin', {
            name: 'Selin Akar',
            occupation: 'Corporate Lawyer',
            avatar: '👩‍💼',
            trustLevel: 75,
            suspicionLevel: 20,
            lieLevel: 5,
            status: 'available',
            background: 'Kurumsal hukuk uzmanı. Müvekkilini korumak için bilgi saklıyor.',
            evidenceAgainst: ['Gizli motivasyonlar']
        });

        this.suspects.set('mert', {
            name: 'Mert Alkan',
            occupation: 'Eski Hacker',
            avatar: '👨‍💻',
            trustLevel: 30,
            suspicionLevel: 45,
            lieLevel: 25,
            status: 'available',
            background: 'Eski siber güvenlik hacker\'ı. Patent sahipliğini iddia ediyor.',
            evidenceAgainst: ['Patentsiz teknoloji kullanımı']
        });
    }

    initializeEvidence() {
        this.evidence = [
            {
                id: 'security_camera',
                type: 'visual',
                title: 'Güvenlik Kamerası Kaydı',
                description: '15 Kasım 2045, 19:45 - Patent Ofisi',
                content: 'Dr. Zeynep Kurali bilgisayar terminalinde çalışıyor. Ekranda "Patent Transfer" yazısı görünüyor.',
                analysis: {
                    suspicious: '19:47\'de başka birinin kimlik bilgileriyle giriş yapılıyor.',
                    important: '19:52\'de para transferi onaylanıyor.'
                },
                reliability: 95
            },
            {
                id: 'car_evidence',
                type: 'physical',
                title: 'Araba İçi Deliller',
                description: 'Kan lekesi, parmak izi',
                content: 'Metropolis Garaj\'da boş araba bulundu. İçinde kan lekesi var.',
                analysis: {
                    suspicious: 'Anahtarlar arabanın içinde, acele terk edilmiş.',
                    important: 'Parmak izleri Dr. Zeynep\'e ait.'
                },
                reliability: 88
            },
            {
                id: 'bank_transfers',
                type: 'digital',
                title: 'Banka Transferleri',
                description: 'Şüpheli 50.000 TL transferler',
                content: 'Patent başvurusu sonrası şüpheli para transferleri tespit edildi.',
                analysis: {
                    suspicious: 'Zamanlaması patent başvurusu ile uyumlu.',
                    important: 'Para kaynağı belirsiz.'
                },
                reliability: 92
            },
            {
                id: 'email_traffic',
                type: 'digital',
                title: 'E-posta Trafiği',
                description: 'Ege & Zeynep arası teknik tartışmalar',
                content: 'Algoritma hakkında teknik tartışmalar var.',
                analysis: {
                    suspicious: 'Zeynep algoritma hakkında detaylı bilgi istiyor.',
                    important: 'Ege algoritmanın herkese açık olmaması konusunda uyarı yapıyor.'
                },
                reliability: 85
            }
        ];
    }

    startGameTimer() {
        let minutes = 18;
        let seconds = 45;
        
        this.gameTimer = setInterval(() => {
            const timerElement = document.getElementById('timer');
            
            if (seconds > 0) {
                seconds--;
            } else {
                minutes--;
                seconds = 59;
            }
            
            if (minutes < 5) {
                timerElement.classList.add('timer-urgent');
            }
            
            if (minutes < 0) {
                minutes = 23;
            }
            
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            timerElement.textContent = timeString;
        }, 1000);
    }

    setupEventListeners() {
        // Enter key for chat
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage();
                }
            });
        }

        // Custom question input
        const customQuestion = document.getElementById('customQuestion');
        if (customQuestion) {
            customQuestion.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.askCustomQuestion();
                }
            });
        }
    }

    // Navigation Functions
    showSection(sectionName) {
        // Hide all sections
        const sections = ['investigation', 'evidence', 'dialogue', 'timeline', 'analysis'];
        sections.forEach(section => {
            const element = document.getElementById(section + 'Section');
            if (element) {
                element.classList.add('hidden');
            }
        });

        // Show selected section
        const targetSection = document.getElementById(sectionName + 'Section');
        if (targetSection) {
            targetSection.classList.remove('hidden');
            targetSection.style.opacity = '0';
            setTimeout(() => {
                targetSection.style.opacity = '1';
            }, 50);
        }

        this.currentSection = sectionName;

        // Update navigation
        this.updateNavigation(sectionName);
    }

    updateNavigation(activeSection) {
        const navButtons = document.querySelectorAll('nav button');
        navButtons.forEach(button => {
            button.className = 'w-full p-3 rounded-lg bg-gray-700/30 border border-gray-600/30 text-left hover:bg-gray-700/50 transition-colors';
        });

        const activeButton = Array.from(navButtons).find(button => 
            button.textContent.toLowerCase().includes(activeSection)
        );
        
        if (activeButton) {
            activeButton.className = 'w-full p-3 rounded-lg bg-neo-blue/20 border border-neo-blue/50 text-left hover:bg-neo-blue/30 transition-colors';
        }
    }

    // Game Actions
    startNewGame() {
        const mainMenu = document.getElementById('mainMenu');
        const gameInterface = document.getElementById('gameInterface');
        const multiplayerChat = document.getElementById('multiplayerChat');
        
        mainMenu.classList.add('hidden');
        gameInterface.classList.remove('hidden');
        multiplayerChat.classList.add('hidden'); // Single player
        
        this.showSection('investigation');
        
        // Show welcome message
        this.showNotification('Yeni dava başlatıldı: "Phantom Patent"', 'success');
    }

    joinMultiplayerGame() {
        const mainMenu = document.getElementById('mainMenu');
        const gameInterface = document.getElementById('gameInterface');
        const multiplayerChat = document.getElementById('multiplayerChat');
        
        mainMenu.classList.add('hidden');
        gameInterface.classList.remove('hidden');
        multiplayerChat.classList.remove('hidden'); // Show multiplayer chat
        
        this.showSection('investigation');
        
        // Show welcome message
        this.showNotification('Çok oyunculu dava başlatıldı!', 'info');
    }

    openProfile() {
        this.showNotification('Profil sayfası geliştiriliyor...', 'warning');
    }

    openSettings() {
        this.showNotification('Ayarlar sayfası geliştiriliyor...', 'info');
    }

    // Interactive Elements
    interactWith(objectType) {
        switch(objectType) {
            case 'computer':
                this.showEvidenceViewer({
                    title: 'Bilgisayar Analizi',
                    content: 'Patent verileri ve giriş logları inceleniyor...',
                    icon: '💻'
                });
                break;
            case 'safe':
                this.showEvidenceViewer({
                    title: 'Güvenli Kasası',
                    content: 'Gizli dosyalar ve belgeler bulundu!',
                    icon: '🔐'
                });
                break;
            case 'camera':
                this.showEvidenceViewer({
                    title: 'Kamera Sistemi',
                    content: 'Güvenlik kayıtları ve geçiş verileri...',
                    icon: '📹'
                });
                break;
        }
    }

    showEvidenceViewer(evidence) {
        // This would show a modal or expand the evidence section
        console.log('Showing evidence:', evidence);
        this.showNotification(`${evidence.title} açıldı`, 'info');
    }

    // Dialogue System
    interrogate(suspectId) {
        const suspect = this.suspects.get(suspectId);
        if (suspect) {
            this.showDialogueInterface(suspect);
        }
    }

    showDialogueInterface(suspect) {
        // Update dialogue interface with suspect info
        console.log('Interrogating:', suspect.name);
        this.showNotification(`${suspect.name} ile sorgu başlatıldı`, 'info');
    }

    askQuestion(questionType) {
        const responses = {
            patent: "Tabii ki, patent başvurusu tamamen meşru. Ege'nin çalışmasından esinlendim ama...",
            relationship: "Ege ile teknik konularda sık tartışırdık. O çok yetenekli bir programcıydı.",
            alibi: "O gün laboratuvarda yalnız çalıştım. Kimse görmedi mi? Belki kamera kayıtları vardır."
        };

        const response = responses[questionType] || "Bu soruyu cevaplayamam.";
        
        // Add psychological analysis
        this.analyzeResponse(response, questionType);
        
        this.showNotification('Sorgu tamamlandı, psikolojik analiz yapılıyor...', 'info');
    }

    askCustomQuestion() {
        const input = document.getElementById('customQuestion');
        if (input && input.value.trim()) {
            const question = input.value.trim();
            this.showNotification('Özel soru: "' + question + '"', 'info');
            
            // Simulate AI response
            setTimeout(() => {
                this.showNotification('AI analiz ediyor... Beklenmedik bir tepki tespit edildi!', 'warning');
            }, 1000);
            
            input.value = '';
        }
    }

    analyzeResponse(response, questionType) {
        // Simulate AI psychological analysis
        const analysis = this.getAIAnalysis(questionType);
        
        // Update trust/suspicion levels
        console.log('AI Analysis:', analysis);
    }

    getAIAnalysis(questionType) {
        const analyses = {
            patent: {
                confidence: 85,
                detection: 'Mimik değişikliği tespit edildi',
                recommendation: 'Daha derinlemesine sorgulayın'
            },
            relationship: {
                confidence: 60,
                detection: 'Ses tonu değişikliği',
                recommendation: 'Normal görünüyor'
            },
            alibi: {
                confidence: 75,
                detection: 'Göz kaçırma tespit edildi',
                recommendation: 'Şüpheli cevap - daha fazla delil gerekli'
            }
        };
        
        return analyses[questionType] || { confidence: 50, detection: 'Belirsiz', recommendation: 'Daha fazla analiz gerekli' };
    }

    // Evidence Management
    addEvidence(evidence) {
        this.evidence.push(evidence);
        this.updateEvidenceCount();
        this.showNotification('Yeni delil eklendi: ' + evidence.title, 'success');
    }

    updateEvidenceCount() {
        // Update evidence counter in header
        const evidenceCount = this.evidence.length;
        console.log(`Evidence count updated: ${evidenceCount}`);
    }

    // Game Completion
    makeAccusation() {
        const accusation = `
            🎯 SUÇLU İLAN EDİLİYOR: Dr. Zeynep Kurali
            
            ✅ Gerekçeler:
            • Patent başvurusu Ege'nin algoritmasının birebir kopyası
            • Güvenlik kamerasında şüpheli aktivite
            • Banka transferleri şüpheli zamanlamada
            • Arabanın içinde parmak izleri
            
            📊 Suç Oranı: 85% (Çok Yüksek)
            🏆 Başarı Bonusu: +250 XP
            ⏱️ Süre: İyi (18:45)
        `;
        
        this.showNotification('Suçlunuz belirlendi! Detaylar analiz ediliyor...', 'success');
        
        setTimeout(() => {
            this.showCaseCompletion(accusation);
        }, 2000);
    }

    showCaseCompletion(details) {
        alert(details);
    }

    reviewEvidence() {
        this.showSection('evidence');
        this.showNotification('Deliller yeniden inceleniyor...', 'info');
    }

    // Chat System
    sendChatMessage() {
        const input = document.getElementById('chatInput');
        if (input && input.value.trim()) {
            const message = input.value.trim();
            
            // Add message to chat
            this.addChatMessage('Ghost', message);
            
            // Simulate AI response
            setTimeout(() => {
                const responses = [
                    "Bu delil çok önemli!",
                    "Aynı fikirdeyim.",
                    "Başka bir açıdan bakmamız gerekiyor.",
                    "Bu bilgiyi kimsenin paylaşmamasını öneriyorum."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                this.addChatMessage('AI Assistant', randomResponse);
            }, 1000);
            
            input.value = '';
        }
    }

    addChatMessage(sender, message) {
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'p-2 bg-neo-blue/10 rounded text-sm';
            
            const time = new Date().toLocaleTimeString('tr-TR', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            messageDiv.innerHTML = `
                <div class="font-orbitron text-neo-blue">${sender}:</div>
                <div class="text-gray-300">${message}</div>
                <div class="text-gray-500 text-xs">${time}</div>
            `;
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    // Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg border z-50 max-w-sm transition-all duration-300 transform translate-x-full`;
        
        const colors = {
            success: 'bg-neo-green/20 border-neo-green/50 text-neo-green',
            warning: 'bg-neo-orange/20 border-neo-orange/50 text-neo-orange',
            error: 'bg-neo-red/20 border-neo-red/50 text-neo-red',
            info: 'bg-neo-blue/20 border-neo-blue/50 text-neo-blue'
        };
        
        notification.className += ` ${colors[type]}`;
        notification.innerHTML = `
            <div class="flex items-center justify-between">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white/70 hover:text-white">×</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(full)';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    // Game State Management
    saveGameState() {
        const gameState = {
            currentSection: this.currentSection,
            evidence: this.evidence,
            suspects: Array.from(this.suspects.entries()),
            timeline: this.timeline,
            timestamp: Date.now()
        };
        
        localStorage.setItem('caseSolverSave', JSON.stringify(gameState));
    }

    loadGameState() {
        const saved = localStorage.getItem('caseSolverSave');
        if (saved) {
            const gameState = JSON.parse(saved);
            // Restore game state
            console.log('Game state loaded:', gameState);
        }
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.game = new CaseSolverGame();
});

// Export for global access
window.CaseSolverGame = CaseSolverGame;
