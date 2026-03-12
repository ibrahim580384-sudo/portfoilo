document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================
       Set Current Year in Footer
    ========================== */
    const yearSpan = document.getElementById("current-year");
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ==========================
       Mobile Menu Toggle
    ========================== */
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const navLinks = document.querySelector(".nav-links");

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuBtn.querySelector("i").classList.toggle("fa-times");
        menuBtn.querySelector("i").classList.toggle("fa-bars");
    });

    /* Close menu when a link is clicked */
    document.querySelectorAll(".nav-links li a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.querySelector("i").classList.remove("fa-times");
            menuBtn.querySelector("i").classList.add("fa-bars");
        });
    });

    /* ==========================
       Theme Toggle (Dark / Light)
    ========================== */
    const themeBtn = document.getElementById("theme-btn");
    const body = document.body;

    themeBtn.addEventListener("click", () => {
        body.classList.toggle("light-mode");
        
        // Change Icon based on mode
        const icon = themeBtn.querySelector("i");
        if(body.classList.contains("light-mode")) {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
        } else {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        }
    });

    /* ==========================
       Navbar Scroll Effect
    ========================== */
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    /* ==========================
       Active Link Highlighting
    ========================== */
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links li a");

    window.addEventListener("scroll", () => {
        let current = "";
        
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach((a) => {
            a.classList.remove("active");
            if (a.getAttribute("href").includes(current)) {
                a.classList.add("active");
            }
        });
    });

    /* ==========================
       Typing Effect
    ========================== */
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    const textArray = ["Full Stack PHP Developer", "Web Developer"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if(textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }

    // Start the typing effect on load
    if(textArray.length) setTimeout(type, newTextDelay + 250);

});
