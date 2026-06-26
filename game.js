// ==========================================
// SCENE MENU
// ==========================================
class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    preload() {
        // Load gambar untuk menu
        this.load.image('bg', 'assets/images/bg.jpg');
        this.load.image('startBtn', 'assets/images/start.png');
        this.load.image('scoreIcon', 'assets/images/score.png');
        this.load.image('highscoreIcon', 'assets/images/highscore.png');
        this.load.image('leftarrow', 'assets/images/leftarrow.png');
        
        // Load buah (untuk dekorasi menu)
        this.load.image('banana', 'assets/images/banana.png');
        this.load.image('cherry', 'assets/images/cherry.png');
        this.load.image('strawberry', 'assets/images/strawberry.png');
    }

    create() {
        // ---- Background ----
        const bg = this.add.image(300, 350, 'bg');
        bg.setDisplaySize(600, 700);

        // ---- Judul ----
        this.add.text(300, 80, '🍎 FRUIT CATCHER 🍎', {
            fontSize: '36px',
            color: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            backgroundColor: '#e94560',
            padding: { x: 20, y: 10 },
            stroke: '#1a1a2e',
            strokeThickness: 3
        }).setOrigin(0.5);

        // ---- Buah dekorasi ----
        const fruits = ['banana', 'cherry', 'strawberry'];
        const positions = [120, 300, 480];
        for (let i = 0; i < fruits.length; i++) {
            const fruit = this.add.image(positions[i], 250, fruits[i]);
            fruit.setDisplaySize(60, 60);
            
            // Tween: buah bergoyang
            this.tweens.add({
                targets: fruit,
                y: 240,
                duration: 800,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut',
                delay: i * 200
            });
        }

        // ---- Deskripsi ----
        this.add.text(300, 330, 'Tangkap hanya BUAH SEGAR!', {
            fontSize: '20px',
            color: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: { x: 15, y: 8 }
        }).setOrigin(0.5);

        this.add.text(300, 370, 'Hindari buah busuk & sampah!', {
            fontSize: '16px',
            color: '#ff6b6b',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);

        // ---- Tombol START (pake gambar) ----
        const startBtn = this.add.image(300, 480, 'startBtn');
        startBtn.setDisplaySize(200, 60);
        startBtn.setInteractive({ useHandCursor: true });

        startBtn.on('pointerdown', () => {
            console.log('Mulai game!');
            this.scene.start('MainScene');
        });

        // Hover efek
        startBtn.on('pointerover', () => {
            startBtn.setScale(1.1);
        });
        startBtn.on('pointerout', () => {
            startBtn.setScale(1);
        });

        // ---- High Score ----
        const highScore = localStorage.getItem('fruitCatcherHighScore') || 0;
        this.add.text(300, 580, '🏆 High Score: ' + highScore, {
            fontSize: '20px',
            color: '#fdcb6e',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            backgroundColor: 'rgba(0,0,0,0.7)',
            padding: { x: 15, y: 8 }
        }).setOrigin(0.5);

        // ---- Kontrol ----
        this.add.text(300, 640, 'Mohon di yaa ACC kak, terima kasih!', {
            fontSize: '14px',
            color: '#dfe6e9',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: { x: 10, y: 4 }
        }).setOrigin(0.5);
    }
}

// ==========================================
// SCENE MAIN (GAMEPLAY)
// ==========================================
class MainScene extends Phaser.Scene {
    constructor() {
        super('MainScene');
        this.score = 0;
        this.cursors = null;
        this.fruits = [];
        this.spawnTimer = 0;
        this.highScore = 0;
        this.gameOver = false;
    }

    preload() {
        // Load semua gambar
        this.load.image('bg', 'assets/images/bg.jpg');
        this.load.image('basket', 'assets/images/basket.png');
        this.load.image('scoreIcon', 'assets/images/score.png');
        
        // Buah segar
        this.load.image('banana', 'assets/images/banana.png');
        this.load.image('cherry', 'assets/images/cherry.png');
        this.load.image('lemon', 'assets/images/lemon.png');
        this.load.image('orange', 'assets/images/orange.png');
        this.load.image('pear', 'assets/images/pear.png');
        this.load.image('strawberry', 'assets/images/strawberry.png');
        this.load.image('watermelon', 'assets/images/watermelon.png');
        this.load.image('star-fruit', 'assets/images/star-fruit.png');
        
        // Buah busuk
        this.load.image('rotten', 'assets/images/rotten.png');
        
        // Sampah
        this.load.image('rubbish1', 'assets/images/rubbish1.png');
        this.load.image('rubbish2', 'assets/images/rubbish2.png');
    }

    create() {
        console.log('MainScene dimulai!');

        // ---- Background ----
        const bg = this.add.image(300, 350, 'bg');
        bg.setDisplaySize(600, 700);

        // ---- Ground ----
        this.add.rectangle(300, 680, 600, 40, 0x55a853);
        this.add.rectangle(300, 680, 600, 4, 0x2d7d46);

        // ---- Ambil High Score ----
        this.highScore = parseInt(localStorage.getItem('fruitCatcherHighScore')) || 0;

        // ---- Skor ----
        this.scoreText = this.add.text(20, 20, 'Skor: 0', {
            fontSize: '24px',
            color: '#2d3436',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            backgroundColor: 'rgba(255,255,255,0.8)',
            padding: { x: 10, y: 5 }
        });

        // ---- High Score ----
        this.highScoreText = this.add.text(470, 20, '🏆 ' + this.highScore, {
            fontSize: '20px',
            color: '#fdcb6e',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            backgroundColor: 'rgba(44,62,80,0.8)',
            padding: { x: 10, y: 5 }
        });

        // ---- KERANJANG (pake gambar) ----
        this.basket = this.add.image(300, 600, 'basket');
        this.basket.setDisplaySize(80, 80);
        this.basket.setOrigin(0.5);

        // ---- Keyboard ----
        this.cursors = this.input.keyboard.createCursorKeys();

        // ---- Mouse ----
        this.input.on('pointermove', (pointer) => {
            if (!this.gameOver) {
                this.basket.x = pointer.x;
            }
        });

        // ---- Tombol KEMBALI ----
        const backBtn = this.add.text(520, 20, '✕', {
            fontSize: '24px',
            color: '#ffffff',
            backgroundColor: '#e17055',
            padding: { x: 10, y: 5 }
        });
        backBtn.setInteractive({ useHandCursor: true });
        backBtn.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });

        // ---- Spawn buah pertama ----
        this.gameOver = false;
        this.spawnFruit();
    }

    spawnFruit() {
        const x = Phaser.Math.Between(50, 550);
        
        // Pilih jenis: 1=segar, 2=busuk, 3=sampah
        const type = Phaser.Math.Between(1, 3);
        let fruit;
        let key;

        if (type === 1) {
            // BUAH SEGAR (random dari 8 jenis)
            const freshFruits = [
                'banana', 'cherry', 'lemon', 'orange', 
                'pear', 'strawberry', 'watermelon', 'star-fruit'
            ];
            key = freshFruits[Phaser.Math.Between(0, freshFruits.length - 1)];
            fruit = this.add.image(x, -30, key);
            fruit.setDisplaySize(50, 50);
            fruit.isFresh = true;
            fruit.isTrash = false;
        } else if (type === 2) {
            // BUAH BUSUK
            fruit = this.add.image(x, -30, 'rotten');
            fruit.setDisplaySize(50, 50);
            fruit.isFresh = false;
            fruit.isTrash = false;
            fruit.setTint(0x666666); // Gelapkan warnanya
        } else {
            // SAMPAH (random rubbish1/rubbish2)
            const trashes = ['rubbish1', 'rubbish2'];
            key = trashes[Phaser.Math.Between(0, 1)];
            fruit = this.add.image(x, -30, key);
            fruit.setDisplaySize(45, 45);
            fruit.isFresh = false;
            fruit.isTrash = true;
            fruit.setTint(0x888888);
        }

        fruit.setOrigin(0.5);

        // Tween: buah berputar
        this.tweens.add({
            targets: fruit,
            angle: 360,
            duration: 2000,
            repeat: -1,
            ease: 'Linear'
        });

        this.fruits.push(fruit);
    }

    update(time, delta) {
        if (this.gameOver) return;

        // ---- Keyboard ----
        if (this.cursors.left.isDown) {
            this.basket.x -= 5;
        } else if (this.cursors.right.isDown) {
            this.basket.x += 5;
        }

        // ---- Batas keranjang ----
        if (this.basket.x < 40) this.basket.x = 40;
        if (this.basket.x > 560) this.basket.x = 560;

        // ---- Gerakkan buah ----
        for (let i = this.fruits.length - 1; i >= 0; i--) {
            const fruit = this.fruits[i];
            fruit.y += 3;

            // Buah keluar layar
            if (fruit.y > 720) {
                fruit.destroy();
                this.fruits.splice(i, 1);
                continue;
            }

            // ---- COLLISION ----
            if (this.checkCollision(this.basket, fruit)) {
                if (fruit.isFresh) {
                    // BUAH SEGAR → +10 poin
                    this.score += 10;
                    this.scoreText.setText('Skor: ' + this.score);
                    console.log('✅ +10 poin! Skor: ' + this.score);
                    
                    // Efek partikel (sederhana)
                    this.createParticles(fruit.x, fruit.y);
                } else {
                    // BUAH BUSUK / SAMPAH → GAME OVER
                    console.log('💀 GAME OVER!');
                    this.gameOver = true;
                    
                    // Update High Score
                    if (this.score > this.highScore) {
                        this.highScore = this.score;
                        localStorage.setItem('fruitCatcherHighScore', this.highScore.toString());
                        console.log('🏆 HIGH SCORE BARU!');
                    }
                    
                    // Efek merah
                    const flash = this.add.rectangle(300, 350, 600, 700, 0xff0000, 0);
                    this.tweens.add({
                        targets: flash,
                        alpha: 0.3,
                        duration: 200,
                        yoyo: true,
                        repeat: 2,
                        onComplete: () => {
                            flash.destroy();
                        }
                    });

                    this.time.delayedCall(1000, () => {
                        this.scene.start('GameOverScene', { 
                            finalScore: this.score,
                            highScore: this.highScore
                        });
                    });
                }

                fruit.destroy();
                this.fruits.splice(i, 1);
            }
        }

        // ---- Spawn buah baru ----
        this.spawnTimer += delta;
        if (this.spawnTimer > 1000) {
            this.spawnTimer = 0;
            if (!this.gameOver) {
                this.spawnFruit();
            }
        }
    }

    checkCollision(basket, fruit) {
        const dx = basket.x - fruit.x;
        const dy = basket.y - fruit.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 50;
    }

    createParticles(x, y) {
        // Efek bintang sederhana
        const colors = [0xffd700, 0xff6b6b, 0x4ecdc4, 0xffe66d, 0xa29bfe];
        for (let i = 0; i < 12; i++) {
            const particle = this.add.rectangle(x, y, 6, 6, colors[i % colors.length]);
            
            const angle = Phaser.Math.Between(0, 360);
            const speed = Phaser.Math.Between(50, 150);
            const distance = Phaser.Math.Between(30, 70);

            this.tweens.add({
                targets: particle,
                x: x + Math.cos(angle) * distance,
                y: y + Math.sin(angle) * distance,
                alpha: 0,
                scaleX: 0,
                scaleY: 0,
                duration: Phaser.Math.Between(300, 600),
                ease: 'Power2.easeOut',
                onComplete: () => particle.destroy()
            });
        }
    }
}

// ==========================================
// SCENE GAME OVER
// ==========================================
class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
    }

    preload() {
        this.load.image('gameover', 'assets/images/gameover.png');
        this.load.image('highscoreIcon', 'assets/images/highscore.png');
        this.load.image('scoreIcon', 'assets/images/score.png');
        this.load.image('leftarrow', 'assets/images/leftarrow.png');
    }

    create(data) {
        console.log('GameOverScene dimulai!');
        
        const finalScore = data?.finalScore || 0;
        const highScore = data?.highScore || 0;

        // ---- Background ----
        this.add.rectangle(300, 350, 600, 700, 0x2d3436);

        // ---- JUDUL: GAME OVER ----
        const gameoverImg = this.add.image(300, 100, 'gameover');
        gameoverImg.setDisplaySize(450, 130);

        // ==========================================
        // SCORE CARD (Angka agak ke kanan)
        // ==========================================
        const scoreCard = this.add.image(300, 260, 'scoreIcon');
        scoreCard.setDisplaySize(420, 90);

        // Angka score di posisi agak KE KANAN
        const scoreText = this.add.text(350, 260, finalScore.toString(), {
            fontSize: '52px',
            color: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            align: 'center'
        });
        scoreText.setOrigin(0.5, 0.5);  // Tetap di tengah tapi posisi X di 350

        // ==========================================
        // HIGH SCORE CARD (Angka agak ke kanan)
        // ==========================================
        const highCard = this.add.image(300, 390, 'highscoreIcon');
        highCard.setDisplaySize(420, 90);

        // Angka high score di posisi agak KE KANAN
        const highText = this.add.text(350, 390, highScore.toString(), {
            fontSize: '52px',
            color: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold',
            align: 'center'
        });
        highText.setOrigin(0.5, 0.5);  // Tetap di tengah tapi posisi X di 350

        // ==========================================
        // GARIS PEMISAH
        // ==========================================
        this.add.rectangle(300, 490, 400, 2, 0x636e72);

        // ==========================================
        // TOMBOL KEMBALI
        // ==========================================
        const menuBtn = this.add.image(230, 570, 'leftarrow');
        menuBtn.setDisplaySize(50, 50);
        menuBtn.setInteractive({ useHandCursor: true });

        menuBtn.on('pointerdown', () => {
            console.log('Kembali ke Menu');
            this.scene.start('MenuScene');
        });

        menuBtn.on('pointerover', () => {
            menuBtn.setScale(1.1);
        });
        menuBtn.on('pointerout', () => {
            menuBtn.setScale(1);
        });

        this.add.text(290, 555, 'Kembali ke Menu', {
            fontSize: '24px',
            color: '#dfe6e9',
            fontFamily: 'Arial',
            fontWeight: 'bold'
        });

        // ==========================================
        // EFEK ANIMASI
        // ==========================================
        scoreCard.setScale(0);
        scoreText.setScale(0);
        this.tweens.add({
            targets: [scoreCard, scoreText],
            scaleX: 1,
            scaleY: 1,
            duration: 500,
            ease: 'Back.easeOut',
            delay: 200
        });

        highCard.setScale(0);
        highText.setScale(0);
        this.tweens.add({
            targets: [highCard, highText],
            scaleX: 1,
            scaleY: 1,
            duration: 500,
            ease: 'Back.easeOut',
            delay: 400
        });
    }
}

// ==========================================
// KONFIGURASI GAME
// ==========================================
const config = {
    type: Phaser.AUTO,
    width: 600,
    height: 700,
    parent: 'game',
    backgroundColor: '#1a1a2e',
    scene: [MenuScene, MainScene, GameOverScene]
};

const game = new Phaser.Game(config);

console.log('Game siap! 🍎');