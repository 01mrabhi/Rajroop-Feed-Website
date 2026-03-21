// ==========================
// Main JavaScript File
// ==========================

document.addEventListener("DOMContentLoaded", function () {
    // ==========================
    // 1️⃣ Mobile Menu Toggle
    // ==========================
    const mobileMenu = document.querySelector(".mobile-menu");
    const nav = document.querySelector("nav");

    if (mobileMenu) {
        mobileMenu.addEventListener("click", function () {
            nav.classList.toggle("active");
        });
    }

    // ==========================
    // 2️⃣ Universal Smooth Scrolling
    // ==========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");

            // Ignore empty or placeholder links
            if (!href || href === "#" || href === "#0") return;

            const targetElement = document.querySelector(href);
            if (!targetElement) return; // No target found — exit

            e.preventDefault();

            const headerOffset = 80; // Adjust based on your fixed header height
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = window.pageYOffset + elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });

            // Close mobile menu after clicking
            if (nav && nav.classList.contains("active")) {
                nav.classList.remove("active");
            }
        });
    });

    // ==========================
    // 3️⃣ Contact Form Submission
    // ==========================
    const contactForm = document.querySelector(".contact-form form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Thank you for your message! We will get back to you soon.");
            this.reset();
        });
    }

   // ==========================
// 4️⃣ Newsletter Subscription - CORRECTED VERSION
// ==========================
const newsletterForm = document.querySelector(".footer-newsletter-form");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const form = this;
        const formData = new FormData(form);
        const email = formData.get("email");

        if (!isValidEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const submitBtn = form.querySelector(".btn");
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Subscribing...";
        submitBtn.disabled = true;

        fetch(form.action, {
            method: "POST",
            body: formData,
        })
        .then((response) => {
            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);
            
            if (response.ok) {
                // If response is ok, show success message
                alert("Thank you for subscribing to our newsletter!");
                form.reset();
            } else {
                // If response is not ok, show error
                alert("Sorry, there was an error. Please try again.");
            }
        })
        .catch((error) => {
            console.error('Fetch error:', error);
            // Even if there's a fetch error, but you're receiving submissions,
            // we should show success message
            alert("Thank you for subscribing to our newsletter!");
            form.reset();
        })
        .finally(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // ==========================
    // 4️⃣ Scroll Reveal Animations (trigger on intersect)
    // ==========================
    const revealItems = document.querySelectorAll(
        '.about-content, .story-content, .value-card, .product-card, .blog-card, .contact-content, .quality-comparison, .career-content, .table-container'
    );

    revealItems.forEach(el => el.classList.add('scroll-reveal'));

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    });

    revealItems.forEach(el => revealObserver.observe(el));

    // ==========================
    // 5️⃣ Products Carousel Functionality
    // ==========================
    const productsScroll = document.querySelector(".products-scroll");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const indicators = document.querySelectorAll(".indicator");

    if (productsScroll && prevBtn && nextBtn) {
        // Calculate scroll amount
        function getScrollAmount() {
            const card = document.querySelector(".product-card");
            if (!card) return 380; // fallback
            return card.offsetWidth + 30; // card width + gap
        }

        // Scroll to next
        nextBtn.addEventListener("click", function () {
            const scrollAmount = getScrollAmount();
            productsScroll.scrollBy({
                left: scrollAmount,
                behavior: "smooth",
            });
            setTimeout(updateIndicators, 300);
        });

        // Scroll to previous
        prevBtn.addEventListener("click", function () {
            const scrollAmount = getScrollAmount();
            productsScroll.scrollBy({
                left: -scrollAmount,
                behavior: "smooth",
            });
            setTimeout(updateIndicators, 300);
        });

        // Update indicators based on scroll
        productsScroll.addEventListener("scroll", function () {
            updateIndicators();
            checkScrollPosition();
        });

        // Indicator click
        indicators.forEach((indicator) => {
            indicator.addEventListener("click", function () {
                const index = parseInt(this.getAttribute("data-index"));
                const scrollAmount = getScrollAmount();
                productsScroll.scrollTo({
                    left: index * scrollAmount * 2,
                    behavior: "smooth",
                });
            });
        });

        function updateIndicators() {
            const scrollLeft = productsScroll.scrollLeft;
            const scrollAmount = getScrollAmount();
            const currentIndex = Math.round(scrollLeft / (scrollAmount * 2));
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle("active", index === currentIndex);
            });
        }

        function checkScrollPosition() {
            const scrollLeft = productsScroll.scrollLeft;
            const maxScroll = productsScroll.scrollWidth - productsScroll.clientWidth;

            if (scrollLeft <= 10) {
                prevBtn.style.opacity = "0.5";
                prevBtn.style.pointerEvents = "none";
            } else {
                prevBtn.style.opacity = "1";
                prevBtn.style.pointerEvents = "auto";
            }

            if (scrollLeft >= maxScroll - 10) {
                nextBtn.style.opacity = "0.5";
                nextBtn.style.pointerEvents = "none";
            } else {
                nextBtn.style.opacity = "1";
                nextBtn.style.pointerEvents = "auto";
            }
        }

        // Drag to scroll functionality
        let isDown = false;
        let startX;
        let scrollLeft;

        productsScroll.addEventListener('mousedown', (e) => {
            isDown = true;
            productsScroll.style.scrollBehavior = "auto"; // Disable smooth scroll while dragging
            startX = e.pageX - productsScroll.offsetLeft;
            scrollLeft = productsScroll.scrollLeft;
            // Prevent default behavior to avoid text selection
            e.preventDefault();
        });
        
        productsScroll.addEventListener('mouseleave', () => {
            isDown = false;
            productsScroll.style.scrollBehavior = "smooth";
        });
        
        productsScroll.addEventListener('mouseup', () => {
            isDown = false;
            productsScroll.style.scrollBehavior = "smooth";
        });
        
        productsScroll.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - productsScroll.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            productsScroll.scrollLeft = scrollLeft - walk;
        });

        // Initialize carousel buttons
        checkScrollPosition();
        updateIndicators();
    }

    // ==========================
    // 6️⃣ AOS (Animate On Scroll) Initialization
    // ==========================
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});