// GSAP Plugins Register karna zaroori hai
gsap.registerPlugin(ScrollTrigger);

// 1. Page Loading Logic
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    
    gsap.to(loader, {
        opacity: 0,
        duration: 0.8,
        onComplete: () => {
            loader.style.display = "none";
            revealHero(); // Page load hone ke baad Hero section dikhao
        }
    });
});

// 2. Hero Section Animation
function revealHero() {
    const tl = gsap.timeline();
    
    tl.to(".hero-title", { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        ease: "power4.out" 
    })
    .to(".hero-sub", { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: "power2.out" 
    }, "-=0.8");
}

// 3. Mobile Menu Toggle
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    const isHidden = menu.classList.contains('translate-x-full');
    
    if (isHidden) {
        menu.classList.remove('translate-x-full');
    } else {
        menu.classList.add('translate-x-full');
    }
}

// 4. Scroll Reveal for Work Cards
gsap.utils.toArray('.anim-card').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 90%", // Jab card screen ke niche se 10% upar aaye
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// 5. Parallax Effect on Hero Image
gsap.to(".hero-bg-img", {
    scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: 100,
    scale: 1.1
});