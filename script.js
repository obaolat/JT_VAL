// Stage management
let currentStage = 1;

// Get all stages
const stages = {
    1: document.getElementById('stage-1'),
    2: document.getElementById('stage-2'),
    3: document.getElementById('stage-3'),
    4: document.getElementById('stage-4'),
    5: document.getElementById('stage-5'),
    6: document.getElementById('stage-6')
};

// Buttons
const searchBtn = document.getElementById('search-btn');
const investigateBtn = document.getElementById('investigate-btn');
const matchBtn = document.getElementById('match-btn');
const confirmBtn = document.getElementById('confirm-btn');
const yesBtn = document.getElementById('yes-btn');
const absolutelyBtn = document.getElementById('absolutely-btn');

// Function to transition between stages
function transitionToStage(nextStage) {
    const currentStageEl = stages[currentStage];
    const nextStageEl = stages[nextStage];
    
    // Fade out current stage
    currentStageEl.classList.add('fade-out');
    
    setTimeout(() => {
        currentStageEl.classList.remove('active', 'fade-out');
        nextStageEl.classList.add('active');
        currentStage = nextStage;
        
        // Trigger stage-specific actions
        if (nextStage === 3) {
            startLogAnimation();
        }
    }, 400);
}

// Stage 1 → Stage 2
searchBtn.addEventListener('click', () => {
    transitionToStage(2);
});

// Stage 2 → Stage 3
investigateBtn.addEventListener('click', () => {
    transitionToStage(3);
});

// Stage 3: Log animation
function startLogAnimation() {
    const logLines = document.querySelectorAll('.log-line');
    
    logLines.forEach((line, index) => {
        const delay = parseInt(line.getAttribute('data-delay'));
        
        setTimeout(() => {
            line.classList.add('visible');
            
            // Show match button after last line
            if (index === logLines.length - 1) {
                setTimeout(() => {
                    matchBtn.style.display = 'inline-block';
                    matchBtn.style.animation = 'fadeIn 0.6s ease forwards';
                }, 500);
            }
        }, delay);
    });
}

// Stage 3 → Stage 4
matchBtn.addEventListener('click', () => {
    transitionToStage(4);
});

// Stage 4 → Stage 5
confirmBtn.addEventListener('click', () => {
    // Add dramatic fade to white effect
    document.body.style.transition = 'background 0.8s ease';
    document.body.style.background = '#fff';
    
    setTimeout(() => {
        transitionToStage(5);
        document.body.style.background = '#f8f8f8';
    }, 800);
});

// Stage 5 → Stage 6 (Final)
function handleAnswer() {
    launchConfetti();
    setTimeout(() => {
        transitionToStage(6);
    }, 1000);
}

yesBtn.addEventListener('click', handleAnswer);
absolutelyBtn.addEventListener('click', handleAnswer);

// Confetti effect
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const colors = ['#e85d75', '#ff6b9d', '#ff8fab', '#ffa5c0', '#ffb3c6'];
    const particleCount = 150;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 4;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            
            // Draw heart or confetti piece
            if (Math.random() > 0.5) {
                // Heart
                ctx.fillStyle = this.color;
                ctx.beginPath();
                const size = this.size / 2;
                ctx.moveTo(0, size);
                ctx.bezierCurveTo(-size, 0, -size * 1.5, -size * 0.5, 0, -size * 1.5);
                ctx.bezierCurveTo(size * 1.5, -size * 0.5, size, 0, 0, size);
                ctx.fill();
            } else {
                // Rectangle confetti
                ctx.fillStyle = this.color;
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            }
            
            ctx.restore();
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Stop after 10 seconds
    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 10000);
}

// Image loading handler
function checkImageLoaded() {
    const memeImage = document.getElementById('meme-image');
    const memeImage2 = document.getElementById('meme-image-2');
    
    // Load first image
    const img1 = new Image();
    img1.onload = function() {
        memeImage.classList.add('loaded');
        memeImage.parentElement.querySelector('.image-placeholder').style.display = 'none';
    };
    img1.onerror = function() {
        console.log('Image 1 failed to load');
    };
    img1.src = 'meme-placeholder.jpeg';
    memeImage.src = img1.src;
    
    // Load second image
    const img2 = new Image();
    img2.onload = function() {
        memeImage2.classList.add('loaded');
        memeImage2.parentElement.querySelector('.image-placeholder').style.display = 'none';
    };
    img2.onerror = function() {
        console.log('Image 2 failed to load');
    };
    img2.src = 'meme-placeholder_1.jpeg';
    memeImage2.src = img2.src;
}

// Initialize
window.addEventListener('load', () => {
    checkImageLoaded();
});

// Handle window resize for confetti
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti-canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
