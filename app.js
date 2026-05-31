// ==========================================
// エレメンタル・アルケミスト ゲームデータ & ロジック
// ==========================================

// --- 1. エレメントデータ定義 ---
const ELEMENTS = {
    1: { id: 1, name: "火", enName: "Fire", emoji: "🔥", category: "basic", color: "#ff4d4d", desc: "万物を燃やし尽くす熱きエネルギー。すべてのはじまり。" },
    2: { id: 2, name: "水", enName: "Water", emoji: "💧", category: "basic", color: "#3399ff", desc: "命の源となる清らかな液体。静かに流れる無限の可能性。" },
    3: { id: 3, name: "土", enName: "Earth", emoji: "🌍", category: "basic", color: "#2ecc71", desc: "万物を支え育む大地の恵み。揺るぎない土台。" },
    4: { id: 4, name: "風", enName: "Air", emoji: "💨", category: "basic", color: "#f1c40f", desc: "世界を巡り、変化を促す自由な息吹。目に見えぬ力。" },
    5: { id: 5, name: "蒸気", enName: "Steam", emoji: "♨️", category: "nature", color: "#a582ff", desc: "熱せられた水が天へと昇る姿。目に見える熱気。" },
    6: { id: 6, name: "溶岩", enName: "Lava", emoji: "🌋", category: "nature", color: "#ff7f27", desc: "大地の底から湧き出る灼熱の泥。火と土の恐るべき融合。" },
    7: { id: 7, name: "煙", enName: "Smoke", emoji: "🌫️", category: "nature", color: "#7f8c8d", desc: "不完全な燃焼の後に空中を漂う灰の記憶。" },
    8: { id: 8, name: "泥", enName: "Mud", emoji: "🤎", category: "nature", color: "#8e7a5c", desc: "水を含んで柔らかくなった土。生命を育む柔らかい粘土。" },
    9: { id: 9, name: "雨", enName: "Rain", emoji: "🌧️", category: "nature", color: "#4fc3f7", desc: "雲から降り注ぐ恵みの水滴。大地を潤し命を目覚めさせる。" },
    10: { id: 10, name: "塵", enName: "Dust", emoji: "🌪️", category: "nature", color: "#bcaaa4", desc: "風に舞う大地の微粒子。時の経過の象徴。" },
    11: { id: 11, name: "石", enName: "Stone", emoji: "🪨", category: "nature", color: "#90a4ae", desc: "冷えて固まった大地の結晶。時間の試練に耐える硬さ。" },
    12: { id: 12, name: "砂", enName: "Sand", emoji: "⏳", category: "nature", color: "#ffe082", desc: "長い風化によって細かくなった石の粒。サラサラと流れる時。" },
    13: { id: 13, name: "金属", enName: "Metal", emoji: "🪙", category: "tech", color: "#cfd8dc", desc: "大地の熱から鍛え出された強靭な鉱物。文明の礎。" },
    14: { id: 14, name: "ガラス", enName: "Glass", emoji: "🧪", category: "tech", color: "#b2ebf2", desc: "極熱で溶けた砂が透き通った姿。光を通す不思議な障壁。" },
    15: { id: 15, name: "植物", enName: "Plant", emoji: "🌱", category: "nature", color: "#81c784", desc: "大地と雨の栄養を受け、優しく芽吹いた生命の緑。" },
    16: { id: 16, name: "樹木", enName: "Tree", emoji: "🌳", category: "nature", color: "#388e3c", desc: "大自然の中に深く根を張り、数百年を生き抜く巨木。" },
    17: { id: 17, name: "炭", enName: "Charcoal", emoji: "🟤", category: "nature", color: "#37474f", desc: "火に焼かれて黒化した木の魂。燃えやすい炭素。" },
    18: { id: 18, name: "沼地", enName: "Swamp", emoji: "🌾", category: "nature", color: "#4d5645", desc: "泥と植物が複雑に入り交じり、原始の熱気が立ち込める場所。" },
    19: { id: 19, name: "生命", enName: "Life", emoji: "✨", category: "nature", color: "#ff80ab", desc: "混沌の海から生まれた神秘的な躍動。魂の最初のまたたき。" },
    20: { id: 20, name: "人間", enName: "Human", emoji: "🧑", category: "tech", color: "#ffab91", desc: "知恵を手に入れた大地の子供。文明を築く創造者。" },
    21: { id: 21, name: "魚", enName: "Fish", emoji: "🐟", category: "nature", color: "#4db6ac", desc: "深い水底を優雅に泳ぐ最初の生命。冷たい鱗の戦士。" },
    22: { id: 22, name: "鳥", enName: "Bird", emoji: "🐦", category: "nature", color: "#80deea", desc: "大空を自由の翼で舞う風の使者。軽やかな羽ばたき。" },
    23: { id: 23, name: "道具", enName: "Tool", emoji: "🔨", category: "tech", color: "#d7ccc8", desc: "人間が知恵を具現化した最初の拡張。創造を加速する器具。" },
    24: { id: 24, name: "木材", enName: "Wood", emoji: "🪵", category: "nature", color: "#a1887f", desc: "樹木から切り出され、加工しやすくなった自然の建材。" },
    25: { id: 25, name: "紙", enName: "Paper", emoji: "📄", category: "tech", color: "#eceff1", desc: "知識や記憶を後世へと伝えるために平らにならされた薄片。" },
    26: { id: 26, name: "家", enName: "House", emoji: "🏠", category: "tech", color: "#ff8a65", desc: "厳しい自然の脅威から身を守るための、頑丈で温かい住処。" },
    27: { id: 27, name: "火薬", enName: "Gunpowder", emoji: "🧨", category: "tech", color: "#78909c", desc: "炭と塵から生まれた、衝撃によって激しく爆発する不安定な火薬。" },
    28: { id: 28, name: "電気", enName: "Electricity", emoji: "⚡", category: "tech", color: "#ffff00", desc: "金属を伝って奔流する天雷のエネルギー。近代文明の光。" },
    29: { id: 29, name: "コンピュータ", enName: "Computer", emoji: "💻", category: "tech", color: "#00e5ff", desc: "金属と電気を演算に変える知的な鉄の箱。現代の魔法石。" },
    30: { id: 30, name: "インターネット", enName: "Internet", emoji: "🌐", category: "tech", color: "#ff007f", desc: "世界中のコンピュータを繋ぐ目に見えない光の網。超生命の脳神経。" },
    31: { id: 31, name: "宇宙", enName: "Space", emoji: "🌌", category: "nature", color: "#3f51b5", desc: "果てしなく広がる神秘の暗黒。あらゆる星々の生誕地。" },
    32: { id: 32, name: "AI", enName: "Artificial Intelligence", emoji: "🤖", category: "tech", color: "#d500f9", desc: "人間の知性を超えて、データの中に誕生した新たなデジタル魂。" }
};

// --- 2. 合成レシピ定義 ---
// キーは ID の昇順で "A-B" という形式に統一 (例: "1-2" -> 火+水 = 蒸気)
const RECIPES = {
    "1-2": 5,   // 火 + 水 = 蒸気
    "1-3": 6,   // 火 + 土 = 溶岩
    "1-4": 7,   // 火 + 风 = 煙
    "2-3": 8,   // 水 + 土 = 泥
    "2-4": 9,   // 水 + 風 = 雨
    "3-4": 10,  // 土 + 風 = 塵
    "2-6": 11,  // 溶岩 + 水 = 石
    "4-11": 12, // 石 + 風 = 砂
    "1-11": 13, // 石 + 火 = 金属
    "1-12": 14, // 砂 + 火 = ガラス
    "3-9": 15,  // 土 + 雨 = 植物
    "3-15": 16, // 植物 + 土 = 樹木
    "1-16": 17, // 樹木 + 火 = 炭
    "8-15": 18, // 泥 + 植物 = 沼地
    "5-18": 19, // 蒸気 + 沼地 = 生命
    "3-19": 20, // 生命 + 土 = 人間
    "2-19": 21, // 生命 + 水 = 魚
    "4-19": 22, // 生命 + 風 = 鳥
    "13-20": 23,// 人間 + 金属 = 道具
    "16-23": 24,// 樹木 + 道具 = 木材
    "2-24": 25, // 木材 + 水 = 紙
    "11-24": 26,// 石 + 木材 = 家
    "10-17": 27,// 炭 + 塵 = 火薬
    "9-13": 28, // 金属 + 雨 = 電気
    "13-28": 29,// 金属 + 電気 = コンピュータ
    "29-29": 30,// コンピュータ + コンピュータ = インターネット
    "10-10": 31,// 塵 + 塵 = 宇宙
    "19-29": 32 // 生命 + コンピュータ = AI
};

// --- 3. 音響生成システム (Web Audio API) ---
class AudioManager {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playSynth(type) {
        if (this.isMuted) return;
        this.init();

        const now = this.ctx.currentTime;

        switch (type) {
            case 'drag': // 持ち上げ音（控えめな高周波）
                this.playTone(600, 'sine', 0.05, 0.05);
                break;
            case 'success': // 合成成功（美しい上昇アルペジオ）
                this.playTone(261.63, 'triangle', 0.1, 0.2, now); // C4
                this.playTone(329.63, 'triangle', 0.1, 0.2, now + 0.08); // E4
                this.playTone(392.00, 'triangle', 0.1, 0.2, now + 0.16); // G4
                this.playTone(523.25, 'sine', 0.15, 0.4, now + 0.24); // C5
                break;
            case 'fail': // 合成失敗（下降する悲しいトーン）
                this.playTone(220, 'sine', 0.1, 0.15, now); // A3
                this.playTone(180, 'sine', 0.1, 0.2, now + 0.1); // G3 (下降)
                break;
            case 'new': // 新エレメント発見（大聖堂のような壮大なファンファーレ）
                this.playTone(261.63, 'triangle', 0.15, 0.3, now); // C4
                this.playTone(329.63, 'triangle', 0.15, 0.3, now + 0.1); // E4
                this.playTone(392.00, 'triangle', 0.15, 0.3, now + 0.2); // G4
                this.playTone(523.25, 'triangle', 0.2, 0.4, now + 0.3); // C5
                this.playTone(659.25, 'sine', 0.25, 0.6, now + 0.4); // E5
                this.playTone(783.99, 'sine', 0.3, 0.8, now + 0.5); // G5
                break;
            case 'clear': // クリア音
                this.playTone(440, 'sine', 0.1, 0.1, now);
                this.playTone(330, 'sine', 0.1, 0.1, now + 0.05);
                break;
        }
    }

    playTone(freq, type, vol, duration, startTime = null) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime || this.ctx.currentTime);

        // 音量フェードアウト（クリック音を防ぎ、神秘的になめらかに消す）
        const time = startTime || this.ctx.currentTime;
        gain.gain.setValueAtTime(vol, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(time);
        osc.stop(time + duration);
    }
}

const audio = new AudioManager();

// --- 4. パーティクルエンジン (HTML5 Canvas) ---
class ParticleEngine {
    constructor() {
        this.canvas = document.getElementById('particle-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createExplosion(x, y, color) {
        const count = 35;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 8;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 2 + Math.random() * 4,
                color: color,
                alpha: 1,
                decay: 0.015 + Math.random() * 0.02
            });
        }
        this.start();
    }

    createMagicSparkles(x, y, color) {
        const count = 15;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 3;
            this.particles.push({
                x: x + (Math.random() - 0.5) * 40,
                y: y + (Math.random() - 0.5) * 40,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1, // 少し上昇する
                size: 1 + Math.random() * 3,
                color: color,
                alpha: 1,
                decay: 0.02 + Math.random() * 0.02
            });
        }
        this.start();
    }

    start() {
        if (!this.animationId) {
            this.loop();
        }
    }

    loop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.particles.length === 0) {
            this.animationId = null;
            return;
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
                continue;
            }

            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }

        this.animationId = requestAnimationFrame(() => this.loop());
    }
}

let particles;

// --- 5. ゲーム進捗＆ステート管理 ---
class GameState {
    constructor() {
        this.discoveredIds = [1, 2, 3, 4]; // 初期は火、水、土、風
        this.activeCategory = 'all';
        this.loadProgress();
    }

    saveProgress() {
        localStorage.setItem('alchemist_discovered', JSON.stringify(this.discoveredIds));
    }

    loadProgress() {
        const saved = localStorage.getItem('alchemist_discovered');
        if (saved) {
            try {
                this.discoveredIds = JSON.parse(saved);
                // 基本の4元素は必ず所持
                [1, 2, 3, 4].forEach(id => {
                    if (!this.discoveredIds.includes(id)) {
                        this.discoveredIds.push(id);
                    }
                });
            } catch (e) {
                this.discoveredIds = [1, 2, 3, 4];
            }
        }
    }

    resetProgress() {
        this.discoveredIds = [1, 2, 3, 4];
        this.saveProgress();
    }

    discover(id) {
        if (!this.discoveredIds.includes(id)) {
            this.discoveredIds.push(id);
            this.saveProgress();
            return true; // 新発見！
        }
        return false;
    }

    get progressText() {
        return `${this.discoveredIds.length} / ${Object.keys(ELEMENTS).length}`;
    }

    get progressPercent() {
        return (this.discoveredIds.length / Object.keys(ELEMENTS).length) * 100;
    }
}

const state = new GameState();

// --- 6. UI制御 & ドラッグ＆ドロップエンジン ---
class GameApp {
    constructor() {
        this.workspace = document.getElementById('workspace');
        this.libraryGrid = document.getElementById('library-grid');
        this.progressText = document.getElementById('progress-text');
        this.progressBar = document.getElementById('progress-bar');
        
        this.discoveryModal = document.getElementById('discovery-modal');
        this.resetModal = document.getElementById('reset-confirm-modal');
        
        // ドラッグ状態
        this.draggedEl = null;
        this.dragOffsetX = 0;
        this.dragOffsetY = 0;

        // イベントバインド
        this.initEvents();
    }

    init() {
        particles = new ParticleEngine();
        this.renderLibrary();
        this.updateProgress();
        this.spawnInitialElements();
    }

    initEvents() {
        // 音量ボタン
        const soundBtn = document.getElementById('sound-btn');
        soundBtn.addEventListener('click', () => {
            audio.isMuted = !audio.isMuted;
            soundBtn.classList.toggle('muted', audio.isMuted);
            soundBtn.style.opacity = audio.isMuted ? '0.4' : '1';
            audio.init();
        });

        // リセットダイアログ
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.resetModal.classList.add('active');
        });

        document.getElementById('cancel-reset-btn').addEventListener('click', () => {
            this.resetModal.classList.remove('active');
        });

        document.getElementById('confirm-reset-btn').addEventListener('click', () => {
            state.resetProgress();
            this.resetModal.classList.remove('active');
            this.clearWorkspace();
            this.renderLibrary();
            this.updateProgress();
            this.spawnInitialElements();
            audio.playSynth('clear');
        });

        // モーダルクローズ
        document.getElementById('close-modal-btn').addEventListener('click', () => {
            this.discoveryModal.classList.remove('active');
            const sparkles = this.discoveryModal.querySelector('.sparkles-container');
            sparkles.innerHTML = '';
        });

        // 作業台クリア
        document.getElementById('clear-workspace-btn').addEventListener('click', () => {
            this.clearWorkspace();
            audio.playSynth('clear');
        });

        // カテゴリタブ
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                state.activeCategory = e.target.dataset.category;
                this.renderLibrary();
            });
        });

        // Pointer Events による作業台内のドラッグ＆ドロップ制御 (PC・モバイル双方で完璧に動く)
        this.workspace.addEventListener('pointerdown', (e) => this.onPointerDown(e));
        window.addEventListener('pointermove', (e) => this.onPointerMove(e));
        window.addEventListener('pointerup', (e) => this.onPointerUp(e));
    }

    // --- ライブラリのレンダリング ---
    renderLibrary() {
        this.libraryGrid.innerHTML = '';
        
        Object.values(ELEMENTS).forEach(el => {
            // カテゴリフィルタ判定
            if (state.activeCategory !== 'all' && el.category !== state.activeCategory) {
                return;
            }

            const isDiscovered = state.discoveredIds.includes(el.id);
            const card = document.createElement('div');
            card.className = `element-card in-library ${isDiscovered ? '' : 'locked'}`;
            card.dataset.elementId = el.id;

            if (isDiscovered) {
                card.style.setProperty('--glow-color', el.color);
                card.innerHTML = `
                    <span class="element-icon">${el.emoji}</span>
                    <span class="element-name">${el.name}</span>
                `;

                // ライブラリからのドラッグ開始処理
                card.addEventListener('pointerdown', (e) => {
                    e.preventDefault();
                    audio.playSynth('drag');
                    this.createFloatingElementFromLibrary(el.id, e.clientX, e.clientY);
                });
            } else {
                card.innerHTML = `
                    <div class="lock-badge">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"/>
                        </svg>
                    </div>
                    <span class="element-icon">❓</span>
                    <span class="element-name">未発見</span>
                `;
            }
            this.libraryGrid.appendChild(card);
        });
    }

    // --- 進捗の更新 ---
    updateProgress() {
        this.progressText.innerText = state.progressText;
        this.progressBar.style.width = `${state.progressPercent}%`;
    }

    // --- 作業台の初期エレメント配置 ---
    spawnInitialElements() {
        // 最初の4基本元素を作業台の中央周辺に散らして配置
        const rect = this.workspace.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const positions = [
            { x: centerX - 100, y: centerY - 60 },
            { x: centerX + 40, y: centerY - 60 },
            { x: centerX - 100, y: centerY + 40 },
            { x: centerX + 40, y: centerY + 40 }
        ];

        [1, 2, 3, 4].forEach((id, index) => {
            this.spawnElementInWorkspace(id, positions[index].x, positions[index].y);
        });
    }

    // --- 作業台にエレメントを実体化 ---
    spawnElementInWorkspace(id, x, y) {
        const el = ELEMENTS[id];
        const card = document.createElement('div');
        card.className = 'element-card in-workspace';
        card.dataset.elementId = id;
        card.style.setProperty('--glow-color', el.color);
        card.style.left = `${x}px`;
        card.style.top = `${y}px`;
        card.style.borderColor = el.color;
        card.style.boxShadow = `0 0 15px ${el.color}33`;
        card.innerHTML = `
            <span class="element-icon">${el.emoji}</span>
            <span class="element-name">${el.name}</span>
        `;
        this.workspace.appendChild(card);
        
        // 登場エフェクト
        card.style.transform = 'scale(0)';
        requestAnimationFrame(() => {
            card.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.transform = 'scale(1)';
            setTimeout(() => card.style.transition = '', 300);
        });

        // 浮遊スパークル
        const rect = card.getBoundingClientRect();
        particles.createMagicSparkles(rect.left + rect.width/2, rect.top + rect.height/2, el.color);

        return card;
    }

    // --- ライブラリからドラッグして浮遊エレメントを作成 ---
    createFloatingElementFromLibrary(id, clientX, clientY) {
        const el = ELEMENTS[id];
        const card = document.createElement('div');
        card.className = 'element-card in-workspace dragging';
        card.dataset.elementId = id;
        card.style.setProperty('--glow-color', el.color);
        card.innerHTML = `
            <span class="element-icon">${el.emoji}</span>
            <span class="element-name">${el.name}</span>
        `;
        
        this.workspace.appendChild(card);
        
        // ドラッグ位置の設定
        const wRect = this.workspace.getBoundingClientRect();
        const cardWidth = 90;
        const cardHeight = 90;

        const left = clientX - wRect.left - cardWidth / 2;
        const top = clientY - wRect.top - cardHeight / 2;

        card.style.left = `${left}px`;
        card.style.top = `${top}px`;

        this.draggedEl = card;
        this.dragOffsetX = cardWidth / 2;
        this.dragOffsetY = cardHeight / 2;
    }

    // --- 作業台を空にする ---
    clearWorkspace() {
        const cards = this.workspace.querySelectorAll('.element-card.in-workspace');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const el = ELEMENTS[card.dataset.elementId];
            particles.createExplosion(rect.left + rect.width/2, rect.top + rect.height/2, el.color);
            card.remove();
        });
    }

    // --- Pointer Events ハンドラ ---
    onPointerDown(e) {
        const target = e.target.closest('.element-card.in-workspace');
        if (!target) return;

        e.preventDefault();
        this.draggedEl = target;
        this.draggedEl.classList.add('dragging');
        this.workspace.appendChild(this.draggedEl); // 最前面に持ってくる

        const rect = target.getBoundingClientRect();
        this.dragOffsetX = e.clientX - rect.left;
        this.dragOffsetY = e.clientY - rect.top;

        audio.playSynth('drag');
    }

    onPointerMove(e) {
        if (!this.draggedEl) return;

        const wRect = this.workspace.getBoundingClientRect();
        
        // 作業台の範囲内に制限
        let left = e.clientX - wRect.left - this.dragOffsetX;
        let top = e.clientY - wRect.top - this.dragOffsetY;

        // はみ出し制御
        const maxLeft = wRect.width - 90;
        const maxTop = wRect.height - 90;

        left = Math.max(0, Math.min(left, maxLeft));
        top = Math.max(0, Math.min(top, maxTop));

        this.draggedEl.style.left = `${left}px`;
        this.draggedEl.style.top = `${top}px`;

        // 微かなドラッグ中の火花エフェクト
        if (Math.random() < 0.1) {
            const rect = this.draggedEl.getBoundingClientRect();
            const el = ELEMENTS[this.draggedEl.dataset.elementId];
            particles.createMagicSparkles(rect.left + 45, rect.top + 45, el.color);
        }
    }

    onPointerUp(e) {
        if (!this.draggedEl) return;

        this.draggedEl.classList.remove('dragging');
        
        // 作業台の範囲外にドロップされた場合は削除
        const wRect = this.workspace.getBoundingClientRect();
        if (e.clientX < wRect.left || e.clientX > wRect.right || e.clientY < wRect.top || e.clientY > wRect.bottom) {
            const el = ELEMENTS[this.draggedEl.dataset.elementId];
            particles.createExplosion(e.clientX, e.clientY, el.color);
            this.draggedEl.remove();
            this.draggedEl = null;
            return;
        }

        // 重なりと融合の判定
        this.checkMerge(this.draggedEl);
        
        this.draggedEl = null;
    }

    // --- 重なりとマージの判定 ---
    checkMerge(activeCard) {
        const activeRect = activeCard.getBoundingClientRect();
        const activeId = parseInt(activeCard.dataset.elementId);
        
        const otherCards = this.workspace.querySelectorAll('.element-card.in-workspace');
        let merged = false;

        for (const otherCard of otherCards) {
            if (otherCard === activeCard) continue;

            const otherRect = otherCard.getBoundingClientRect();
            
            // 中心点同士の距離で判定 (閾値: 50px)
            const dx = (activeRect.left + 45) - (otherRect.left + 45);
            const dy = (activeRect.top + 45) - (otherRect.top + 45);
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 55) {
                const otherId = parseInt(otherCard.dataset.elementId);
                
                // レシピ探索のキー作成（IDを昇順に並べて "A-B" にする）
                const recipeKey = activeId < otherId ? `${activeId}-${otherId}` : `${otherId}-${activeId}`;
                const resultId = RECIPES[recipeKey];

                if (resultId) {
                    // 合成成功！
                    const newEl = ELEMENTS[resultId];
                    const mergeX = (parseFloat(activeCard.style.left) + parseFloat(otherCard.style.left)) / 2;
                    const mergeY = (parseFloat(activeCard.style.top) + parseFloat(otherCard.style.top)) / 2;

                    // 古いカードを削除
                    activeCard.remove();
                    otherCard.remove();

                    // 美しいエフェクトの発生
                    const absoluteX = (activeRect.left + otherRect.left) / 2 + 45;
                    const absoluteY = (activeRect.top + otherRect.top) / 2 + 45;
                    particles.createExplosion(absoluteX, absoluteY, newEl.color);

                    // 新エレメントを作業台に配置
                    this.spawnElementInWorkspace(resultId, mergeX, mergeY);

                    // 新発見判定
                    const isNew = state.discover(resultId);
                    if (isNew) {
                        this.showDiscoveryModal(resultId);
                        this.renderLibrary();
                        this.updateProgress();
                        audio.playSynth('new');
                    } else {
                        audio.playSynth('success');
                    }

                    merged = true;
                    break;
                }
            }
        }

        if (!merged) {
            // 合成に失敗して近くに落としただけの場合
            // audio.playSynth('fail'); // ドラッグを置いた時のSEが強すぎるのを防ぐため、あえて再生しないか静かにする
        }
    }

    // --- 新エレメント発見モーダルの表示 ---
    showDiscoveryModal(id) {
        const el = ELEMENTS[id];
        const card = document.getElementById('discovery-card');
        const name = document.getElementById('discovery-name');
        const desc = document.getElementById('discovery-desc');

        card.style.setProperty('--glow-color', el.color);
        card.innerHTML = `
            <span class="element-icon">${el.emoji}</span>
            <span class="element-name">${el.name}</span>
        `;

        name.innerText = `${el.name} (en: ${el.enName})`;
        name.style.color = el.color;
        desc.innerText = el.desc;

        this.discoveryModal.classList.add('active');

        // モーダルの背景に神秘的なキラキラを自動生成
        const sparkles = this.discoveryModal.querySelector('.sparkles-container');
        sparkles.innerHTML = '';
        for (let i = 0; i < 20; i++) {
            const sp = document.createElement('div');
            sp.style.position = 'absolute';
            sp.style.left = `${Math.random() * 100}%`;
            sp.style.top = `${Math.random() * 100}%`;
            sp.style.width = `${2 + Math.random() * 4}px`;
            sp.style.height = sp.style.width;
            sp.style.background = el.color;
            sp.style.borderRadius = '50%';
            sp.style.boxShadow = `0 0 10px ${el.color}`;
            sp.style.opacity = Math.random();
            sp.style.animation = `pulseGlow ${1 + Math.random() * 2}s infinite alternate`;
            sparkles.appendChild(sp);
        }
    }
}

// ページ読み込み完了時に起動
window.addEventListener('DOMContentLoaded', () => {
    const app = new GameApp();
    app.init();
});
