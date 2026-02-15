// Initialize AOS (Animate on Scroll)
AOS.init({ 
    duration: 1000, 
    once: true,
    offset: 100
});

/**
 * Header Scroll Effect
 * ၅၀ pixel ထက်ပိုပြီး scroll ဆင်းရင် header ကို ကျဉ်းစေပြီး shadow ထည့်ပေးပါတယ်။
 */
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/**
 * Smooth Scroll for Navigation Links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
