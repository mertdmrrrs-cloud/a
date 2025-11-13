// CaseSolver Online - AI Integration Module
class AIAssistant {
    constructor() {
        this.storyGenerator = new StoryGenerator();
        this.evidenceGenerator = new EvidenceGenerator();
        this.psychologyAnalyzer = new PsychologyAnalyzer();
        this.decisionEngine = new DecisionEngine();
        this.dialogueGenerator = new DialogueGenerator();
        
        this.initializeAI();
    }

    initializeAI() {
        console.log('AI Assistant initialized');
        this.loadModels();
    }

    loadModels() {
        // Simulate loading AI models
        setTimeout(() => {
            console.log('AI models loaded successfully');
            this.showAINotification('AI sistemleri hazır', 'success');
        }, 1000);
    }

    // Story Generation
    generateRandomCase() {
        const caseTemplate = {
            title: this.storyGenerator.generateTitle(),
            genre: this.storyGenerator.generateGenre(),
            complexity: this.storyGenerator.generateComplexity(),
            characters: this.storyGenerator.generateCharacters(),
            evidence: this.storyGenerator.generateEvidence(),
            timeline: this.storyGenerator.generateTimeline(),
            plot: this.storyGenerator.generatePlot()
        };

        return caseTemplate;
    }

    // Evidence Analysis
    analyzeEvidence(evidence) {
        return this.evidenceGenerator.analyze(evidence);
    }

    generateEvidence(type, context) {
        return this.evidenceGenerator.generate(type, context);
    }

    // Psychology Analysis
    analyzePsychology(response, context) {
        return this.psychologyAnalyzer.analyze(response, context);
    }

    detectLie(behavior) {
        return this.psychologyAnalyzer.detectLie(behavior);
    }

    // Decision Making
    makeDecision(clues, timeline, suspectProfiles) {
        return this.decisionEngine.analyze(clues, timeline, suspectProfiles);
    }

    // Dialogue Generation
    generateResponse(suspect, question, history) {
        return this.dialogueGenerator.generate(suspect, question, history);
    }

    // AI Notifications
    showAINotification(message, type) {
        // Integrate with main game notification system
        if (window.game) {
            window.game.showNotification(`🤖 AI: ${message}`, type);
        }
    }
}

class StoryGenerator {
    constructor() {
        this.titles = [
            "Phantom Patent", "Digital Ghost", "Cipher Code", "Neural Network Murder",
            "AI Conspiracy", "Cyber Betrayal", "Quantum Heist", "Virtual Reality Murder",
            "Binary Blackmail", "Data Stream Killer", "Algorithm of Death", "Neural Trap"
        ];
        
        this.crimeTypes = [
            "Patent Dolandırıcılığı + Cinayet",
            "Siber Terör",
            "Kriptografik Terör",
            "AI Kullanım Dolandırıcılığı",
            "Quantum Suç",
            "Beyaz Yakalı Cinayet",
            "Teknolojik Casusluk",
            "Veri Hırsızlığı"
        ];

        this.cities = [
            "Neoİstanbul", "CyberAnkara", "Digital İzmir", "Virtual Bursa",
            "Quantum Antalya", "Neural Adana", "Cyber Trabzon", "Digital Samsun"
        ];
    }

    generateTitle() {
        return this.titles[Math.floor(Math.random() * this.titles.length)];
    }

    generateGenre() {
        return this.crimeTypes[Math.floor(Math.random() * this.crimeTypes.length)];
    }

    generateComplexity() {
        const levels = ['Başlangıç', 'Orta', 'Zor', 'Uzman', 'Efsane'];
        return levels[Math.floor(Math.random() * levels.length)];
    }

    generateCharacters() {
        const occupations = [
            "AI Araştırmacısı", "Kurumsal Avukat", "Eski Hacker", 
            "Bağımsız Gazeteci", "Üniversite Profesörü", "Yazılım Geliştirici",
            "Siber Güvenlik Uzmanı", "Blockchain Geliştirici"
        ];

        const names = [
            "Dr. Zeynep Kurali", "Selin Akar", "Mert Alkan", "Aylin Kıran",
            "Prof. Derman Yılmaz", "Ege Soner", "Elif Sarı", "Can Özdemir",
            "Merve Han", "Burak Çelik", "Deniz Ak", "Selçuk Demir"
        ];

        const characters = [];
        const numCharacters = 3 + Math.floor(Math.random() * 4);

        for (let i = 0; i < numCharacters; i++) {
            characters.push({
                name: names[Math.floor(Math.random() * names.length)],
                occupation: occupations[Math.floor(Math.random() * occupations.length)],
                motivation: this.generateMotivation(),
                alibi: this.generateAlibi(),
                evidence: this.generateCharacterEvidence()
            });
        }

        return characters;
    }

    generateMotivation() {
        const motivations = [
            "Patent Sahipliği",
            "Para Kazanma",
            "İntikam",
            "Güç Arzusu",
            "Gizli Ajanlık",
            "Bilişim Suçları",
            "Kişisel Kıskançlık",
            "Kar Yıkımı",
            "Gizli Bilgi",
            "Teknoloji Casusluğu"
        ];
        return motivations[Math.floor(Math.random() * motivations.length)];
    }

    generateAlibi() {
        const alibis = [
            "Evde yalnız çalışıyordum",
            "Toplantıdaydım",
            "Diğer şehirdeydim",
            "Konsoldaydım",
            "Evde uyuyordum",
            "Ofiste geç çıkmıştım",
            "Beklenmedik bir durum",
            "Acil toplantı",
            "Hasta oldum",
            "Kişisel sorunlarım vardı"
        ];
        return alibis[Math.floor(Math.random() * alibis.length)];
    }

    generateCharacterEvidence() {
        const evidenceTypes = [
            "Parmak İzi", "CCTV Kaydı", "E-posta İmzası", "Kullanım Kaydı",
            "Konum Verisi", "Ses Kaydı", "Parça Kanıt", "Dijital İmza",
            "Banka Kaydı", "Telefon Logları", "Hesap Hareketleri", "Kimlik Verisi"
        ];
        return evidenceTypes[Math.floor(Math.random() * evidenceTypes.length)];
    }

    generateEvidence() {
        const evidenceTypes = [
            {
                type: 'visual',
                icon: '🖼️',
                items: ['Güvenlik Kamerası', 'Araba İçi Fotoğraf', 'Olak Yer Fotoğrafı', 'Ekran Görüntüsü']
            },
            {
                type: 'digital',
                icon: '📄',
                items: ['E-posta Trafiği', 'Banka Transferi', 'Telefon Kayıtları', 'Dijital İmza', 'Veri Logları']
            },
            {
                type: 'physical',
                icon: '🔬',
                items: ['Kan Lekesi', 'Parmak İzi', 'DNA Örneği', 'Giyim Parçası', 'Matçı']
            },
            {
                type: 'audio',
                icon: '🎧',
                items: ['Ses Kaydı', 'Telefon Konuşması', 'Mikrofon Kaydı', 'Ambient Ses']
            }
        ];

        return evidenceTypes.map(category => ({
            category: category.type,
            icon: category.icon,
            items: category.items.map(item => this.generateEvidenceDetail(item))
        }));
    }

    generateEvidenceDetail(baseItem) {
        const details = [
            {
                title: baseItem,
                description: this.generateEvidenceDescription(baseItem),
                reliability: 70 + Math.floor(Math.random() * 30),
                analysis: this.generateEvidenceAnalysis(baseItem)
            }
        ];
        return details[0];
    }

    generateEvidenceDescription(item) {
        const descriptions = {
            "Güvenlik Kamerası": "15 Kasım 2045, 19:45 - Patent Ofisi kayıtları",
            "Banka Transferi": "Şüpheli para transferleri, kimlik kaybı",
            "E-posta Trafiği": "Ege & Dr. Zeynep arası teknik tartışmalar",
            "Araba İçi Fotoğraf": "Kan lekesi, parmak izi tespit edildi",
            "Telefon Kayıtları": "Kritik zamanlarda yapılan çağrılar"
        };
        return descriptions[item] || `${item} detaylı analiz gerektiriyor...`;
    }

    generateEvidenceAnalysis(item) {
        const analyses = {
            "Güvenlik Kamerası": {
                suspicious: "Şüpheli davranış tespit edildi",
                important: "Önemli zaman damgası"
            },
            "Banka Transferi": {
                suspicious: "Zamanlama şüpheli",
                important: "Yüksek meblağ transfer"
            },
            "E-posta Trafiği": {
                suspicious: "Gizli bilgi paylaşımı",
                important: "Teknik detaylar açıklanmamış"
            }
        };
        return analyses[item] || {
            suspicious: "Belirsiz durum",
            important: "Daha fazla analiz gerekli"
        };
    }

    generateTimeline() {
        const events = [
            "14:30 - Mağdur son görünüm",
            "16:45 - Şüpheli hareket",
            "19:45 - Kritik olay",
            "21:15 - Delil bulunma",
            "10:30 - Resmi başvuru"
        ];
        
        return events.map(event => ({
            time: event.split(' - ')[0],
            description: event.split(' - ')[1],
            importance: Math.floor(Math.random() * 5) + 1,
            verified: Math.random() > 0.3
        }));
    }

    generatePlot() {
        const plots = [
            {
                summary: "Genç bir yazılımcı, AI algoritması için patent başvurusu yapar.",
                twist: "Patenti aynı zamanda başka biri de başvurusu yapar.",
                climax: "Patent sahibi kaybolur ve şüpheli patent ofisinde görünür.",
                resolution: "Gerçek suçlu mekanı manipüle ederken yakalanır."
            },
            {
                summary: "Siber güvenlik uzmanı sistemlere sızar.",
                twist: "Kurban sisteme kendisi davet etmiştir.",
                climax: "Manipülasyon ortaya çıkar ve suçlu ortaya çıkar.",
                resolution: "Gerçek motivasyon tamamen farklıdır."
            }
        ];
        return plots[Math.floor(Math.random() * plots.length)];
    }
}

class EvidenceGenerator {
    constructor() {
        this.evidenceTypes = {
            visual: { probability: 0.8, quality: 'high' },
            digital: { probability: 0.9, quality: 'medium' },
            physical: { probability: 0.7, quality: 'variable' },
            audio: { probability: 0.6, quality: 'low' }
        };
    }

    analyze(evidence) {
        return {
            reliability: this.calculateReliability(evidence),
            authenticity: this.checkAuthenticity(evidence),
            connections: this.findConnections(evidence),
            recommendations: this.generateRecommendations(evidence)
        };
    }

    generate(type, context) {
        const generator = this.evidenceTypes[type];
        if (Math.random() > generator.probability) {
            return null; // Evidence not found
        }

        return {
            type: type,
            quality: generator.quality,
            timestamp: this.generateTimestamp(),
            analysis: this.analyze(type, context)
        };
    }

    calculateReliability(evidence) {
        let base = 50;
        
        // Add randomness based on evidence type
        if (evidence.type === 'digital') base += 30;
        else if (evidence.type === 'visual') base += 25;
        else if (evidence.type === 'physical') base += 20;
        else if (evidence.type === 'audio') base += 15;
        
        return Math.min(100, Math.max(0, base + Math.random() * 20 - 10));
    }

    checkAuthenticity(evidence) {
        return Math.random() > 0.2; // 80% chance of being authentic
    }

    findConnections(evidence) {
        // AI finds connections between different evidence
        const connections = [];
        
        // Simulate connection finding
        setTimeout(() => {
            if (evidence.type === 'digital') {
                connections.push({
                    type: 'temporal',
                    description: 'Zaman damgası uyumlu',
                    confidence: 85
                });
            }
        }, 100);
        
        return connections;
    }

    generateRecommendations(evidence) {
        return [
            "Daha fazla bağlam araştırması yapılmalı",
            "Diğer delillerle karşılaştırılmalı",
            "Uzman analizi gerekli",
            "Zamanlama doğrulanmalı"
        ];
    }

    generateTimestamp() {
        const now = new Date();
        return now.toISOString();
    }
}

class PsychologyAnalyzer {
    constructor() {
        this.behaviorPatterns = {
            deception: {
                indicators: ['göz kaçırma', 'ses tonu değişimi', 'jest dili değişimi'],
                confidence: 0.75
            },
            stress: {
                indicators: ['nefes alma', 'titreme', 'terleme'],
                confidence: 0.68
            },
            confidence: {
                indicators: ['duruş', 'ses tonu', 'göz teması'],
                confidence: 0.82
            }
        };
    }

    analyze(response, context) {
        const analysis = {
            emotional_state: this.detectEmotionalState(response),
            truth_probability: this.calculateTruthProbability(response, context),
            behavior_indicators: this.findBehaviorIndicators(response),
            recommendation: this.generateRecommendation(response, context)
        };

        return analysis;
    }

    detectEmotionalState(response) {
        const emotions = ['sakin', 'gergin', 'şüpheli', 'korkulu', 'sinirli', 'teselli'];
        return emotions[Math.floor(Math.random() * emotions.length)];
    }

    calculateTruthProbability(response, context) {
        let baseProbability = 50;
        
        // Context-based analysis
        if (context.includes('alibi')) baseProbability -= 20;
        if (context.includes('patent')) baseProbability -= 15;
        if (context.includes('ilişki')) baseProbability += 10;
        
        return Math.max(10, Math.min(90, baseProbability + Math.random() * 30 - 15));
    }

    findBehaviorIndicators(response) {
        const indicators = [];
        
        // Simulate behavior detection
        if (Math.random() > 0.6) {
            indicators.push({
                type: 'voice_change',
                description: 'Ses tonu değişimi tespit edildi',
                confidence: 70 + Math.floor(Math.random() * 20)
            });
        }
        
        if (Math.random() > 0.7) {
            indicators.push({
                type: 'eye_movement',
                description: 'Göz kaçırma hareketi gözlemlendi',
                confidence: 60 + Math.floor(Math.random() * 25)
            });
        }
        
        return indicators;
    }

    generateRecommendation(response, context) {
        const recommendations = [
            "Daha doğrudan sorgulama yapılmalı",
            "Başka şüphelilerle karşılaştırılmalı",
            "Fiziksel delillere dayanarak ilerlemek",
            "Zamanlama konusunda daha detaylı sorgu"
        ];
        
        return recommendations[Math.floor(Math.random() * recommendations.length)];
    }

    detectLie(behavior) {
        return {
            lie_probability: Math.floor(Math.random() * 100),
            indicators: this.behaviorPatterns.deception.indicators,
            confidence: this.behaviorPatterns.deception.confidence
        };
    }
}

class DecisionEngine {
    constructor() {
        this.decisionTrees = {
            evidence_weight: {
                visual: 0.25,
                digital: 0.30,
                physical: 0.20,
                audio: 0.15,
                testimonial: 0.10
            },
            suspect_profiles: {}
        };
    }

    analyze(clues, timeline, suspectProfiles) {
        const analysis = {
            primary_suspect: this.identifyPrimarySuspect(clues, suspectProfiles),
            confidence_level: this.calculateConfidence(clues, timeline),
            missing_evidence: this.identifyMissingEvidence(clues),
            recommendations: this.generateDecisionRecommendations(clues)
        };

        return analysis;
    }

    identifyPrimarySuspect(clues, suspectProfiles) {
        let primarySuspect = null;
        let highestScore = 0;
        
        suspectProfiles.forEach((profile, suspectId) => {
            let score = this.calculateSuspectScore(profile, clues);
            if (score > highestScore) {
                highestScore = score;
                primarySuspect = suspectId;
            }
        });
        
        return {
            suspect: primarySuspect,
            confidence: highestScore,
            reasoning: this.explainDecision(primarySuspect, clues)
        };
    }

    calculateSuspectScore(profile, clues) {
        let score = 0;
        
        // Evidence-based scoring
        clues.forEach(clue => {
            if (profile.evidence.includes(clue.type)) {
                score += clue.reliability || 50;
            }
        });
        
        // Background check
        if (profile.background && profile.background.includes('dolandırıcılık')) {
            score += 20;
        }
        
        // Timeline check
        if (profile.alibi) {
            score -= 10; // Having an alibi reduces suspicion
        }
        
        return score;
    }

    calculateConfidence(clues, timeline) {
        let totalReliability = 0;
        let evidenceCount = 0;
        
        clues.forEach(clue => {
            totalReliability += clue.reliability || 50;
            evidenceCount++;
        });
        
        const averageReliability = evidenceCount > 0 ? totalReliability / evidenceCount : 50;
        const timelineCompleteness = this.assessTimelineCompleteness(timeline);
        
        return Math.floor((averageReliability + timelineCompleteness) / 2);
    }

    assessTimelineCompleteness(timeline) {
        const expectedEvents = 5;
        const foundEvents = timeline.length;
        return Math.min(100, (foundEvents / expectedEvents) * 100);
    }

    identifyMissingEvidence(clues) {
        const missing = [];
        
        if (!clues.find(clue => clue.type === 'physical')) {
            missing.push('Fiziksel deliller eksik');
        }
        
        if (!clues.find(clue => clue.type === 'digital')) {
            missing.push('Dijital kanıtlar eksik');
        }
        
        if (!clues.find(clue => clue.type === 'testimonial')) {
            missing.push('Tanık ifadeleri eksik');
        }
        
        return missing;
    }

    generateDecisionRecommendations(clues) {
        return [
            "Fiziksel deliller toplanmalı",
            "Zamanlama daha detaylı analiz edilmeli",
            "Diğer şüpheliler sorgulanmalı",
            "Bağımsız tanık ifadeleri alınmalı"
        ];
    }

    explainDecision(suspectId, clues) {
        return `Şüpheli ${suspectId}, eldeki delillere göre en yüksek şüphe seviyesine sahip.`;
    }
}

class DialogueGenerator {
    constructor() {
        this.responseTemplates = {
            denial: [
                "Bu suçlamalar tamamen yanlış.",
                "Böyle bir şey yapmadım.",
                "Bu bir komplo olabilir.",
                "Yanlış anlaşılma var."
            ],
            evasion: [
                "Bu konuda konuşmak istemiyorum.",
                "Avukatımla görüşmem gerekiyor.",
                "Bana süre verin.",
                "Bu çok karmaşık bir durum."
            ],
            admission: [
                "Evet, yanlış yaptım.",
                "Bunu açıklayabilirim.",
                "Durum farklı.",
                "Tam detayı verebilirim."
            ]
        };
    }

    generate(suspect, question, history) {
        const response = {
            text: this.selectResponse(question, suspect.personality),
            emotional_state: this.detectEmotionalState(question),
            body_language: this.predictBodyLanguage(question),
            follow_up: this.suggestFollowUp(question, suspect)
        };

        return response;
    }

    selectResponse(question, personality) {
        const responseType = this.determineResponseType(question, personality);
        const templates = this.responseTemplates[responseType];
        return templates[Math.floor(Math.random() * templates.length)];
    }

    determineResponseType(question, personality) {
        if (personality === 'defensive') return 'denial';
        if (personality === 'cooperative') return 'admission';
        return 'evasion';
    }

    detectEmotionalState(question) {
        const emotions = ['gergin', 'sakin', 'şaşırmış', 'korkulu', 'sinirli'];
        return emotions[Math.floor(Math.random() * emotions.length)];
    }

    predictBodyLanguage(question) {
        const indicators = ['göz kaçırma', 'ellerini açma', 'önüne bakma', 'sessiz kalma'];
        return indicators[Math.floor(Math.random() * indicators.length)];
    }

    suggestFollowUp(question, suspect) {
        const followUps = [
            "Bu konuda daha detay verin",
            "Başka bir konuya geçelim",
            "Bu iddianızı kanıtlayabilir misiniz?",
            "Zamanlama konusunda ne düşünüyorsunuz?"
        ];
        return followUps[Math.floor(Math.random() * followUps.length)];
    }
}

// Initialize AI when loaded
document.addEventListener('DOMContentLoaded', () => {
    window.aiAssistant = new AIAssistant();
});

window.AIAssistant = AIAssistant;
