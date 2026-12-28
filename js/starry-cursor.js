(function() {
    // 创建 Canvas 画布
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none'; // 让鼠标事件穿透画布，不影响正常点击
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];

    // 适配窗口大小
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // 粒子类
    class Particle {
        constructor(x, y, isClick = false) {
            this.x = x;
            this.y = y;
            this.isClick = isClick;
            
            if (isClick) {
                // 点击时的流星爆炸效果
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 4 + 2;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                this.size = Math.random() * 2.5 + 1;
                this.color = `hsla(${Math.random() * 60 + 180}, 100%, 80%, 1)`; // 蓝紫色系
            } else {
                // 移动时的星尘拖尾效果
                this.vx = (Math.random() - 0.5) * 1.5;
                this.vy = (Math.random() - 0.5) * 1.5;
                this.size = Math.random() * 2 + 0.5;
                this.color = `hsla(${Math.random() * 60 + 180}, 100%, 90%, 1)`; // 偏白蓝色
            }
            
            this.life = 1; // 生命值，用于控制透明度消散
            this.decay = Math.random() * 0.02 + 0.015; // 消散速度
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.life -= this.decay;
            if (this.isClick) {
                this.vx *= 0.95; // 摩擦力
                this.vy *= 0.95;
            }
        }

        draw() {
            ctx.globalAlpha = this.life;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    // 监听鼠标移动：生成星尘
    document.addEventListener('mousemove', (e) => {
        // 每次移动生成 2 个粒子，避免太密集卡顿
        for (let i = 0; i < 2; i++) {
            particles.push(new Particle(e.clientX, e.clientY));
        }
    });

    // 监听鼠标点击：生成流星爆炸
    document.addEventListener('mousedown', (e) => {
        for (let i = 0; i < 25; i++) {
            particles.push(new Particle(e.clientX, e.clientY, true));
        }
    });

    // 动画循环
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            let p = particles[i];
            p.update();
            p.draw();
            // 移除消失的粒子，释放内存
            if (p.life <= 0) {
                particles.splice(i, 1);
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
})();