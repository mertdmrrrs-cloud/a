// CaseSolver Online - Multiplayer System
class MultiplayerManager {
    constructor() {
        this.isConnected = false;
        this.gameRoom = null;
        this.players = new Map();
        this.socket = null;
        this.reconnectionAttempts = 0;
        this.maxReconnectionAttempts = 5;
        
        this.initializeMultiplayer();
    }

    initializeMultiplayer() {
        this.setupMockSocket();
        this.setupEventHandlers();
    }

    setupMockSocket() {
        // Mock WebSocket for demonstration
        this.socket = {
            connected: false,
            rooms: new Map(),
            
            connect() {
                console.log('MockSocket: Bağlantı kuruluyor...');
                setTimeout(() => {
                    this.connected = true;
                    this.onopen();
                }, 1000);
            },
            
            disconnect() {
                console.log('MockSocket: Bağlantı kesildi');
                this.connected = false;
                this.onclose();
            },
            
            send(data) {
                if (this.connected) {
                    this.onmessage({ data: JSON.stringify(data) });
                }
            },
            
            onopen: null,
            onclose: null,
            onmessage: null,
            onerror: null
        };
    }

    setupEventHandlers() {
        this.socket.onopen = () => {
            this.isConnected = true;
            this.showConnectionStatus('Bağlantı kuruldu', 'success');
            console.log('Multiplayer bağlantısı kuruldu');
        };

        this.socket.onclose = () => {
            this.isConnected = false;
            this.showConnectionStatus('Bağlantı kesildi', 'error');
            this.handleReconnection();
        };

        this.socket.onerror = (error) => {
            this.showConnectionStatus('Bağlantı hatası', 'error');
            console.error('Socket error:', error);
        };

        this.socket.onmessage = (event) => {
            this.handleMessage(JSON.parse(event.data));
        };
    }

    // Room Management
    async createRoom(roomName, maxPlayers = 6) {
        if (!this.isConnected) {
            this.socket.connect();
        }

        const roomId = this.generateRoomId();
        const room = {
            id: roomId,
            name: roomName,
            maxPlayers: maxPlayers,
            players: new Map(),
            gameState: 'waiting',
            case: null,
            createdAt: Date.now()
        };

        this.gameRoom = room;
        this.socket.rooms.set(roomId, room);
        
        // Add creator as room master
        this.addPlayerToRoom(roomId, 'GhostDetective', 'master');
        
        this.showNotification(`Oda oluşturuldu: ${roomName}`, 'success');
        return roomId;
    }

    async joinRoom(roomId) {
        if (!this.isConnected) {
            this.socket.connect();
        }

        const room = this.socket.rooms.get(roomId);
        if (!room) {
            throw new Error('Oda bulunamadı');
        }

        if (room.players.size >= room.maxPlayers) {
            throw new Error('Oda dolu');
        }

        this.gameRoom = room;
        this.addPlayerToRoom(roomId, 'GhostDetective', 'player');
        
        this.showNotification(`Odaya katıldınız: ${room.name}`, 'success');
        return room;
    }

    addPlayerToRoom(roomId, playerName, role = 'player') {
        const room = this.socket.rooms.get(roomId);
        if (!room) return;

        const player = {
            id: this.generatePlayerId(),
            name: playerName,
            role: role,
            joinedAt: Date.now(),
            isActive: true,
            lastActivity: Date.now(),
            avatar: this.getRandomAvatar(),
            status: 'online',
            game: {
                progress: 0,
                cluesFound: 0,
                correctAnswers: 0
            }
        };

        room.players.set(player.id, player);
        this.players.set(player.id, player);

        this.broadcastToRoom(roomId, {
            type: 'player_joined',
            player: {
                name: player.name,
                avatar: player.avatar,
                role: player.role
            }
        });

        this.updatePlayerList(roomId);
    }

    // Game Synchronization
    syncGameState(gameState) {
        if (!this.gameRoom) return;

        const state = {
            type: 'game_state_update',
            timestamp: Date.now(),
            data: gameState
        };

        this.broadcastToRoom(this.gameRoom.id, state);
    }

    syncEvidence(evidence) {
        if (!this.gameRoom) return;

        const syncData = {
            type: 'evidence_sync',
            evidence: evidence,
            player: 'GhostDetective',
            timestamp: Date.now()
        };

        this.broadcastToRoom(this.gameRoom.id, syncData);
    }

    syncDialogue(dialogueData) {
        if (!this.gameRoom) return;

        const syncData = {
            type: 'dialogue_sync',
            dialogue: dialogueData,
            player: 'GhostDetective',
            timestamp: Date.now()
        };

        this.broadcastToRoom(this.gameRoom.id, syncData);
    }

    // Chat System
    sendChatMessage(message, roomId = null) {
        if (!this.isConnected) return;

        const room = roomId || (this.gameRoom && this.gameRoom.id);
        if (!room) return;

        const chatMessage = {
            type: 'chat_message',
            player: 'GhostDetective',
            message: message,
            timestamp: Date.now(),
            room: room
        };

        this.socket.send(chatMessage);
        this.addChatMessageToUI(chatMessage);
    }

    addChatMessageToUI(message) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'p-2 bg-neo-blue/10 rounded text-sm';
        
        const time = new Date(message.timestamp).toLocaleTimeString('tr-TR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        const avatar = this.getPlayerAvatar(message.player);
        
        messageDiv.innerHTML = `
            <div class="flex items-center mb-1">
                <span class="mr-2">${avatar}</span>
                <div class="font-orbitron text-neo-blue">${message.player}:</div>
                <div class="ml-auto text-gray-500 text-xs">${time}</div>
            </div>
            <div class="text-gray-300 ml-6">${message.message}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Voice Chat (Mock)
    toggleVoiceChat() {
        const currentState = document.getElementById('voiceChatState');
        if (currentState) {
            const isActive = currentState.textContent.includes('Aktif');
            currentState.textContent = isActive ? 'Kapalı' : 'Aktif';
            
            this.showNotification(
                isActive ? 'Sesli sohbet kapatıldı' : 'Sesli sohbet açıldı', 
                'info'
            );
        }
    }

    // Real-time Collaboration
    highlightEvidence(evidenceId, playerId) {
        this.broadcastToRoom(this.gameRoom.id, {
            type: 'evidence_highlight',
            evidenceId: evidenceId,
            playerId: playerId,
            timestamp: Date.now()
        });
    }

    lockEvidence(evidenceId, playerId) {
        this.broadcastToRoom(this.gameRoom.id, {
            type: 'evidence_lock',
            evidenceId: evidenceId,
            playerId: playerId,
            timestamp: Date.now()
        });
    }

    // Game Voting System
    startVoting(question) {
        if (!this.gameRoom) return;

        const vote = {
            type: 'start_voting',
            question: question,
            options: this.generateVoteOptions(question),
            endsAt: Date.now() + 30000, // 30 seconds
            room: this.gameRoom.id
        };

        this.broadcastToRoom(this.gameRoom.id, vote);
        this.showVotingInterface(vote);
    }

    castVote(option, playerId) {
        this.broadcastToRoom(this.gameRoom.id, {
            type: 'cast_vote',
            option: option,
            playerId: playerId,
            timestamp: Date.now()
        });
    }

    generateVoteOptions(question) {
        const suspects = ['Dr. Zeynep Kurali', 'Selin Akar', 'Mert Alkan', 'Diğer'];
        return suspects.slice(0, 3); // Return 3 suspects
    }

    // Role-based Gameplay
    assignRoles() {
        if (!this.gameRoom) return;

        const roles = ['analyst', 'interrogator', 'researcher', 'timeline_expert', 'evidence_specialist'];
        const players = Array.from(this.gameRoom.players.values());
        
        players.forEach((player, index) => {
            if (index < roles.length) {
                player.role = roles[index];
                this.broadcastToRoom(this.gameRoom.id, {
                    type: 'role_assigned',
                    playerId: player.id,
                    role: roles[index]
                });
            }
        });
    }

    // Player Status Management
    updatePlayerStatus(status) {
        if (!this.gameRoom) return;

        const player = this.players.get('GhostDetective');
        if (player) {
            player.status = status;
            player.lastActivity = Date.now();
            
            this.broadcastToRoom(this.gameRoom.id, {
                type: 'status_update',
                playerId: player.id,
                status: status,
                timestamp: Date.now()
            });
        }
    }

    // AI Assistant for Multiplayer
    getAIHint() {
        const hints = [
            "Güvenlik kamerasında şüpheli bir aktivite var",
            "Banka transferlerinin zamanlaması dikkat çekici",
            "Patent başvurusu Ege'nin algoritmasıyla aynı",
            "Parmak izi analizi tamamlandı",
            "Tanık ifadelerinde çelişki var"
        ];
        
        const randomHint = hints[Math.floor(Math.random() * hints.length)];
        
        this.broadcastToRoom(this.gameRoom.id, {
            type: 'ai_hint',
            hint: randomHint,
            player: 'AI Assistant',
            timestamp: Date.now()
        });
    }

    // Matchmaking System
    async findMatch() {
        this.showNotification('Eşleştirme aranıyor...', 'info');
        
        // Mock matchmaking
        setTimeout(() => {
            const availableRooms = Array.from(this.socket.rooms.values())
                .filter(room => room.players.size < room.maxPlayers && room.gameState === 'waiting');
            
            if (availableRooms.length > 0) {
                const randomRoom = availableRooms[Math.floor(Math.random() * availableRooms.length)];
                this.joinRoom(randomRoom.id);
                this.showNotification('Eşleşme bulundu!', 'success');
            } else {
                this.showNotification('Uygun oda bulunamadı, yeni oda oluşturuluyor...', 'info');
                this.createRoom('Quick Match ' + Date.now());
            }
        }, 2000);
    }

    // Event Broadcasting
    broadcastToRoom(roomId, data) {
        if (this.socket.connected) {
            // Simulate broadcasting to all players in room
            console.log('Broadcasting to room:', roomId, data);
            
            // Simulate receiving the message (for demo purposes)
            setTimeout(() => {
                this.handleMessage(data);
            }, 100);
        }
    }

    handleMessage(message) {
        switch (message.type) {
            case 'chat_message':
                this.addChatMessageToUI(message);
                break;
                
            case 'player_joined':
                this.handlePlayerJoined(message.player);
                break;
                
            case 'game_state_update':
                this.handleGameStateUpdate(message.data);
                break;
                
            case 'evidence_sync':
                this.handleEvidenceSync(message.evidence, message.player);
                break;
                
            case 'ai_hint':
                this.handleAIHint(message.hint, message.player);
                break;
                
            case 'voting_started':
                this.handleVotingStarted(message);
                break;
                
            case 'role_assigned':
                this.handleRoleAssigned(message.playerId, message.role);
                break;
                
            default:
                console.log('Unknown message type:', message.type);
        }
    }

    handlePlayerJoined(player) {
        this.showNotification(`${player.name} odaya katıldı`, 'info');
        this.updatePlayerList(this.gameRoom.id);
    }

    handleGameStateUpdate(gameState) {
        // Update game state across all clients
        console.log('Game state updated:', gameState);
    }

    handleEvidenceSync(evidence, player) {
        this.showNotification(`${player} yeni delil buldu: ${evidence.title}`, 'success');
    }

    handleAIHint(hint, player) {
        this.addChatMessageToUI({
            type: 'ai_hint',
            player: player,
            message: hint,
            timestamp: Date.now()
        });
    }

    // UI Updates
    updatePlayerList(roomId) {
        const room = this.socket.rooms.get(roomId);
        if (!room) return;

        const playersList = document.querySelector('#playersList');
        if (!playersList) return;

        playersList.innerHTML = '';
        
        room.players.forEach((player, playerId) => {
            const playerDiv = document.createElement('div');
            playerDiv.className = 'flex items-center justify-between p-2 text-sm';
            
            const status = player.status === 'online' ? '🟢' : '🔴';
            const role = this.getRoleIcon(player.role);
            
            playerDiv.innerHTML = `
                <div class="flex items-center">
                    <span class="mr-2">${player.avatar}</span>
                    <span>${player.name}</span>
                    <span class="ml-2">${role}</span>
                </div>
                <div class="text-gray-400">${status}</div>
            `;
            
            playersList.appendChild(playerDiv);
        });
    }

    showVotingInterface(vote) {
        const votingModal = document.createElement('div');
        votingModal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
        votingModal.innerHTML = `
            <div class="bg-neo-gray rounded-lg p-6 border border-neo-blue/50 max-w-md w-full mx-4">
                <h3 class="text-xl font-orbitron text-neo-blue mb-4">Oylama</h3>
                <p class="text-gray-300 mb-4">${vote.question}</p>
                <div class="space-y-2 mb-4">
                    ${vote.options.map(option => `
                        <button onclick="window.multiplayer.castVote('${option}', 'GhostDetective')" 
                                class="w-full p-3 bg-neo-blue/10 border border-neo-blue/30 text-left rounded hover:bg-neo-blue/20 transition-colors">
                            ${option}
                        </button>
                    `).join('')}
                </div>
                <button onclick="this.parentElement.parentElement.remove()" 
                        class="bg-neo-red/20 border border-neo-red/50 text-neo-red px-4 py-2 rounded hover:bg-neo-red/30 transition-colors">
                    İptal
                </button>
            </div>
        `;
        
        document.body.appendChild(votingModal);
    }

    // Utility Functions
    generateRoomId() {
        return 'room_' + Math.random().toString(36).substr(2, 9);
    }

    generatePlayerId() {
        return 'player_' + Math.random().toString(36).substr(2, 9);
    }

    getRandomAvatar() {
        const avatars = ['🕵️', '👩‍💼', '👨‍💻', '👩‍🔬', '🧑‍🎓', '👨‍🔧', '👩‍🚀', '🧑‍💼'];
        return avatars[Math.floor(Math.random() * avatars.length)];
    }

    getPlayerAvatar(playerName) {
        const avatars = {
            'GhostDetective': '🕵️',
            'DetectiveAnna': '👩‍💼',
            'CyberSherlock': '👨‍💻',
            'DetectiveMike': '🧑‍🎓',
            'AI Assistant': '🤖'
        };
        return avatars[playerName] || '👤';
    }

    getRoleIcon(role) {
        const icons = {
            'analyst': '📊',
            'interrogator': '💬',
            'researcher': '🔍',
            'timeline_expert': '📅',
            'evidence_specialist': '🔬',
            'master': '👑',
            'player': '🎯'
        };
        return icons[role] || '🎯';
    }

    // Connection Management
    handleReconnection() {
        if (this.reconnectionAttempts < this.maxReconnectionAttempts) {
            this.reconnectionAttempts++;
            this.showNotification(`Yeniden bağlanma denemesi: ${this.reconnectionAttempts}/${this.maxReconnectionAttempts}`, 'warning');
            
            setTimeout(() => {
                this.socket.connect();
            }, 2000 * this.reconnectionAttempts);
        } else {
            this.showNotification('Bağlantı kurulamadı. Lütfen sayfayı yenileyin.', 'error');
        }
    }

    showConnectionStatus(status, type) {
        const statusElement = document.getElementById('connectionStatus');
        if (statusElement) {
            statusElement.textContent = status;
            statusElement.className = `px-3 py-1 rounded-full text-sm font-orbitron ${
                type === 'success' ? 'bg-neo-green/20 text-neo-green' :
                type === 'error' ? 'bg-neo-red/20 text-neo-red' :
                'bg-neo-blue/20 text-neo-blue'
            }`;
        }
    }

    showNotification(message, type) {
        if (window.game) {
            window.game.showNotification(message, type);
        }
    }

    // Game Flow Control
    startGame() {
        if (!this.gameRoom) return;

        this.gameRoom.gameState = 'active';
        this.assignRoles();
        
        this.broadcastToRoom(this.gameRoom.id, {
            type: 'game_started',
            room: this.gameRoom.id,
            timestamp: Date.now()
        });

        this.showNotification('Oyun başladı!', 'success');
    }

    endGame(results) {
        if (!this.gameRoom) return;

        this.gameRoom.gameState = 'finished';
        
        this.broadcastToRoom(this.gameRoom.id, {
            type: 'game_ended',
            results: results,
            timestamp: Date.now()
        });

        this.showNotification('Oyun bitti! Sonuçlar açıklandı.', 'info');
    }

    // Cleanup
    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
        }
        this.isConnected = false;
        this.gameRoom = null;
        this.players.clear();
    }
}

// Initialize multiplayer manager
document.addEventListener('DOMContentLoaded', () => {
    window.multiplayer = new MultiplayerManager();
});

// Global functions for HTML integration
function startNewGame() {
    if (window.game) {
        window.game.startNewGame();
    }
    if (window.multiplayer) {
        window.multiplayer.createRoom('Solo Dava');
    }
}

function joinMultiplayerGame() {
    if (window.multiplayer) {
        window.multiplayer.findMatch();
    }
}

function sendChatMessage() {
    if (window.multiplayer) {
        const input = document.getElementById('chatInput');
        if (input && input.value.trim()) {
            window.multiplayer.sendChatMessage(input.value.trim());
            input.value = '';
        }
    }
}

function toggleVoiceChat() {
    if (window.multiplayer) {
        window.multiplayer.toggleVoiceChat();
    }
}

// Export for global access
window.MultiplayerManager = MultiplayerManager;
