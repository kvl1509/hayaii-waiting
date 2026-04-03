document.addEventListener('DOMContentLoaded', () => {
    // Canvas Background
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    // Mouse tracking for interaction
    const mouse = {
        x: null,
        y: null,
        radius: 150
    };
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    // Touch support
    window.addEventListener('touchmove', (e) => {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    function initCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2;
            this.baseX = this.x;
            this.baseY = this.y;
            this.density = (Math.random() * 30) + 1;
            this.color = `rgba(${Math.floor(Math.random() * 50) + 80}, ${Math.floor(Math.random() * 50) + 80}, 255, ${Math.random() * 0.5 + 0.1})`;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
        
        update() {
            // Drift slightly
            this.baseY -= 0.3;
            if (this.baseY < 0) {
                this.baseY = height;
                this.baseX = Math.random() * width;
                this.x = this.baseX;
                this.y = this.baseY;
            }
            
            // Mouse interaction
            if (mouse.x != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;
                let maxDistance = mouse.radius;
                let force = (maxDistance - distance) / maxDistance;
                let directionX = forceDirectionX * force * this.density;
                let directionY = forceDirectionY * force * this.density;
                
                if (distance < mouse.radius) {
                    this.x -= directionX;
                    this.y -= directionY;
                } else {
                    if (this.x !== this.baseX) {
                        let dx = this.x - this.baseX;
                        this.x -= dx / 20;
                    }
                    if (this.y !== this.baseY) {
                        let dy = this.y - this.baseY;
                        this.y -= dy / 20;
                    }
                }
            } else {
                // Return to base position
                if (this.x !== this.baseX) {
                    let dx = this.x - this.baseX;
                    this.x -= dx / 40;
                }
                if (this.y !== this.baseY) {
                    let dy = this.y - this.baseY;
                    this.y -= dy / 40;
                }
            }
            this.draw();
        }
    }
    
    function createParticles() {
        particles = [];
        // Calculate particle count based on screen size to avoid lag
        const particleCount = Math.min((width * height) / 10000, 250);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);
        // Draw connecting lines between close particles
        connectParticles();
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
        }
        requestAnimationFrame(animateCanvas);
    }
    
    function connectParticles() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let distance = dx * dx + dy * dy;
                
                if (distance < 12000) {
                    let opacityValue = 1 - (distance / 12000);
                    ctx.strokeStyle = `rgba(100, 150, 255, ${opacityValue * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    window.addEventListener('resize', () => {
        initCanvas();
        createParticles();
    });
    
    initCanvas();
    createParticles();
    animateCanvas();
    
    // 3D Tilt Effect on Card
    const card = document.getElementById('mainCard');
    
    document.addEventListener('mousemove', (e) => {
        // Calculate rotation based on cursor position relative to the center of the screen
        let xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 40;
        
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${-yAxis}deg)`;
    });
    
    // Reset on mouse out
    document.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        card.style.transition = 'transform 0.5s ease';
        setTimeout(() => {
            card.style.transition = 'transform 0.1s ease';
        }, 500);
    });

    // Form submission simulation
    const form = document.getElementById('notifyForm');
    const successMsg = document.getElementById('successMsg');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add loading state to button
        const btn = document.getElementById('submitBtn');
        const btnText = btn.querySelector('.btn-text');
        const btnIcon = btn.querySelector('.btn-icon');
        
        btnText.innerText = 'Transmitting...';
        btnIcon.style.display = 'none';
        btn.style.opacity = '0.8';
        btn.style.pointerEvents = 'none';
        
        // Simulate API call
        setTimeout(() => {
            form.style.display = 'none';
            successMsg.style.display = 'block';
        }, 1500);
    });
});
