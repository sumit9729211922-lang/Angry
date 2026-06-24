// ==========================
// Photo Slideshow
// ==========================
const slides = document.querySelectorAll(".slide");
let current = 0;

function changeSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
}

if (slides.length > 1) {
    setInterval(changeSlide, 2500);
}

// ==========================
// Funny Running "No" Button
// ==========================
const noBtn = document.getElementById("no");

if (noBtn) {
    noBtn.addEventListener("mouseenter", () => {
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;

        noBtn.style.left = Math.random() * maxX + "px";
        noBtn.style.top = Math.random() * maxY + "px";
    });
}

// ==========================
// Show Final Message
// ==========================
function showFinal() {
    const finalBox = document.getElementById("final");

    finalBox.style.display = "block";
    finalBox.scrollIntoView({
        behavior: "smooth"
    });

    // Celebration
    for (let i = 0; i < 20; i++) {
        createHeart();
    }
}

// ==========================
// Floating Hearts
// ==========================
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (16 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Hearts continuously floating
setInterval(createHeart, 800);

// ==========================
// Console Message 😄
// ==========================
console.log("Dear Dhakkan ❤️, if you're reading this... please forgive him. 😂");