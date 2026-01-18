export class SnowballGame {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.player = { x: this.width / 2, y: this.height - 50, width: 40, height: 40 };
        this.projectiles = [];
        this.enemies = [];
        this.score = 0;
        this.isRunning = false;
        this.spawnRate = 2000;
        this.lastSpawn = 0;

        // Input State
        this.keys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false };
        this.playerSpeed = 5;

        // "High Spec" Enemies
        this.enemyTypes = [
            "年収1000万", "身長180cm", "医者", "長男以外", "20代", "港区在住"
        ];

        this.canvas.addEventListener('click', (e) => this.shoot(e));

        // Keyboard Bindings
        window.addEventListener('keydown', (e) => {
            if (this.keys.hasOwnProperty(e.code)) this.keys[e.code] = true;
        });
        window.addEventListener('keyup', (e) => {
            if (this.keys.hasOwnProperty(e.code)) this.keys[e.code] = false;
        });

        this.loop = this.loop.bind(this);
    }

    start() {
        this.isRunning = true;
        this.score = 0;
        this.projectiles = [];
        this.enemies = [];
        this.player.x = this.width / 2;
        this.player.y = this.height - 50;
        requestAnimationFrame(this.loop);
    }

    shoot(e) {
        if (!this.isRunning) return;
        // Shoot straight up from current position
        this.projectiles.push({
            x: this.player.x,
            y: this.player.y,
            speed: 8,
            radius: 5
        });
    }

    spawnEnemy() {
        const text = this.enemyTypes[Math.floor(Math.random() * this.enemyTypes.length)];
        const x = Math.random() * (this.width - 60) + 30;
        this.enemies.push({
            x: x,
            y: 0,
            text: text,
            speed: 1 + (this.score / 500) // Get faster
        });
    }

    update() {
        const now = Date.now();

        // Player Movement
        if (this.keys.ArrowLeft && this.player.x > 20) this.player.x -= this.playerSpeed;
        if (this.keys.ArrowRight && this.player.x < this.width - 20) this.player.x += this.playerSpeed;
        if (this.keys.ArrowUp && this.player.y > 20) this.player.y -= this.playerSpeed;
        if (this.keys.ArrowDown && this.player.y < this.height - 20) this.player.y += this.playerSpeed;

        if (now - this.lastSpawn > this.spawnRate) {
            this.spawnEnemy();
            this.lastSpawn = now;
            // Decrease spawn rate
            if (this.spawnRate > 500) this.spawnRate -= 20;
        }

        // Move Projectiles
        this.projectiles.forEach((p, index) => {
            p.y -= p.speed;
            if (p.y < 0) this.projectiles.splice(index, 1);
        });

        // Move Enemies
        this.enemies.forEach((e, index) => {
            e.y += e.speed;
            if (e.y > this.height) {
                // Game Over logic or lose life? For now just reset score
                // this.score = Math.max(0, this.score - 50);
                this.enemies.splice(index, 1);
            }
        });

        // Collision Detection
        this.projectiles.forEach((p, pIndex) => {
            this.enemies.forEach((e, eIndex) => {
                const dist = Math.hypot(p.x - e.x, p.y - e.y);
                if (dist < 30) { // Rough hit box
                    this.score += 100;
                    this.enemies.splice(eIndex, 1);
                    this.projectiles.splice(pIndex, 1);
                }
            });
        });
    }

    draw() {
        this.ctx.fillStyle = '#0f172a'; // Match theme
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Player
        this.ctx.fillStyle = '#00f2ea';
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, 20, 0, Math.PI * 2);
        this.ctx.fill();

        // Projectiles
        this.ctx.fillStyle = '#ffffff';
        this.projectiles.forEach(p => {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Enemies
        this.ctx.font = '14px Noto Sans JP';
        this.ctx.textAlign = 'center';
        this.enemies.forEach(e => {
            this.ctx.fillStyle = '#ff6b81';
            this.ctx.fillText(e.text, e.x, e.y);
            // Bubble effect
            this.ctx.strokeStyle = '#ff6b81';
            this.ctx.strokeRect(e.x - 40, e.y - 15, 80, 20);
        });

        // Score
        this.ctx.fillStyle = '#ffd700';
        this.ctx.font = '20px Share Tech Mono';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`SCORE: ${this.score}`, 10, 30);
    }

    loop() {
        if (!this.isRunning) return;
        this.update();
        this.draw();
        requestAnimationFrame(this.loop);
    }
}
