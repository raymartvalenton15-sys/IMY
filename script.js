const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// -----------------------------
// FIREWORK
// -----------------------------

class Firework {

    constructor(x, targetY) {

        this.x = x;
        this.y = canvas.height;

        this.targetY = targetY;

        this.speed = 8;

        this.exploded = false;

        // Random color
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
    }

    update() {

        this.y -= this.speed;

        // When the firework reaches its target,
        // create the explosion
        if (this.y <= this.targetY) {

            this.explode();

            this.exploded = true;
        }
    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = this.color;

        ctx.fill();
    }

    explode() {

        const particleCount = 100;

        for (let i = 0; i < particleCount; i++) {

            const angle =
                Math.random() * Math.PI * 2;

            const speed =
                Math.random() * 6 + 2;

            particles.push(
                new Particle(
                    this.x,
                    this.y,
                    angle,
                    speed,
                    this.color
                )
            );
        }
    }
}


// -----------------------------
// PARTICLE
// -----------------------------

class Particle {

    constructor(x, y, angle, speed, color) {

        this.x = x;
        this.y = y;

        this.speedX =
            Math.cos(angle) * speed;

        this.speedY =
            Math.sin(angle) * speed;

        this.color = color;

        this.life = 100;

        this.gravity = 0.08;

        this.size = Math.random() * 3 + 1;
    }

    update() {

        this.x += this.speedX;

        this.y += this.speedY;

        // Gravity
        this.speedY += this.gravity;

        // Slow down
        this.speedX *= 0.98;
        this.speedY *= 0.98;

        this.life -= 1;
    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            this.color;

        ctx.globalAlpha =
            this.life / 100;

        ctx.fill();

        ctx.globalAlpha = 1;
    }
}


// -----------------------------
// CREATE FIREWORK
// -----------------------------

function createFirework(x = null) {

    if (x === null) {

        x =
            Math.random() *
            canvas.width;
    }

    const targetY =
        Math.random() *
        (canvas.height * 0.5);

    fireworks.push(
        new Firework(
            x,
            targetY
        )
    );
}


// -----------------------------
// ANIMATION
// -----------------------------

function animate() {

    requestAnimationFrame(animate);

    // Slight dark transparent layer
    // Keeps the background photo visible
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Update fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {

        fireworks[i].update();
        fireworks[i].draw();

        if (fireworks[i].exploded) {
            fireworks.splice(i, 1);
        }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {

        particles[i].update();
        particles[i].draw();

        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }
}


// -----------------------------
// AUTOMATIC FIREWORKS
// -----------------------------

setInterval(() => {

    createFirework();

}, 10000);


// -----------------------------
// CLICK TO LAUNCH
// -----------------------------

// =============================
// MOUSE CLICK
// =============================

// =============================
// MOUSE CLICK
// =============================

canvas.addEventListener("click", (event) => {

    createFirework(
        event.clientX,
        event.clientY
    );

});

// =============================
// MOUSE CLICK
// =============================

canvas.addEventListener("click", (event) => {

    createFirework(
        event.clientX,
        event.clientY
    );

});


// =============================
// TOUCH SCREEN
// =============================

canvas.addEventListener("touchstart", (event) => {

    event.preventDefault();

    const touch = event.touches[0];

    createFirework(
        touch.clientX,
        touch.clientY
    );

}, { passive: false });

// =============================
// SHOW PHOTO WHEN CLICKED
// =============================

function showPhoto(x, y) {

    const photo = document.createElement("img");

    photo.src = "bg.jpg";
    photo.className = "click-photo";

    photo.style.left = x + "px";
    photo.style.top = y + "px";

    document.body.appendChild(photo);

    // Remove photo after 3 seconds
    setTimeout(() => {
        photo.remove();
    }, 3000);
}


// MOUSE CLICK
canvas.addEventListener("click", (event) => {

   // =============================
// PHOTO COLLECTION
// =============================

const photos = [
    "bg.jpg",
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg"
];

let lastPhoto = -1;


// =============================
// SHOW RANDOM PHOTO
// =============================

function showPhoto(x, y) {

    let photoNumber;

    // Prevent the same photo from appearing twice in a row
    do {
        photoNumber =
            Math.floor(Math.random() * photos.length);
    } while (
        photos.length > 1 &&
        photoNumber === lastPhoto
    );

    lastPhoto = photoNumber;

    const photo = document.createElement("img");

    photo.src = photos[photoNumber];

    photo.className = "click-photo";

    photo.style.left = x + "px";
    photo.style.top = y + "px";

    document.body.appendChild(photo);

    // Remove after 4 seconds
    setTimeout(() => {
        photo.remove();
    }, 4000);
}


// =============================
// MOUSE CLICK
// =============================

canvas.addEventListener("click", (event) => {

    showPhoto(
        event.clientX,
        event.clientY
    );

    createExplosion(
        event.clientX,
        event.clientY
    );

});


// =============================
// TOUCH SCREEN
// =============================

canvas.addEventListener("touchstart", (event) => {

    event.preventDefault();

    const touch = event.touches[0];

    showPhoto(
        touch.clientX,
        touch.clientY
    );

    createExplosion(
        touch.clientX,
        touch.clientY
    );

}, { passive: false });

    createExplosion(
        event.clientX,
        event.clientY
    );

});


// TOUCH SCREEN
canvas.addEventListener("touchstart", (event) => {

    event.preventDefault();

    const touch = event.touches[0];

    showPhoto(
        touch.clientX,
        touch.clientY
    );

    createExplosion(
        touch.clientX,
        touch.clientY
    );

}, { passive: false });

// Start animation
animate();