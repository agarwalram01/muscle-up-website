/* ==========================================================================
   IRONCORE FITNESS - INTERACTIVE COMPONENTS & DYNAMIC UTILITIES
   ========================================================================== */

// 1. Central Configuration Object (For Easy Customization)
const CONFIG = {
    gymName: "Muscle Up Health and Performance",
    phone: "+91 77329 34362",
    phoneLink: "tel:+917732934362",
    email: "info@muscleup.com",
    emailLink: "mailto:info@muscleup.com",
    address: "Kardhani Jhotwara, Opp D Mart",
    whatsappPhone: "917732934362", // No spaces, country code included
    openingHours: {
        weekdays: "Mon - Sat: 5:00 AM - 11:00 AM & 4:00 PM - 10:00 PM",
        weekends: "Sunday: Closed"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Inject Configuration Data Dynamically
    injectConfiguration();

    // Initialize Components
    initPreloader();
    initNavigation();
    initScrollEffects();
    initStatsCounters();
    initBmiCalculator();
    initBeforeAfterSlider();
    initTestimonialsSlider();
    initGalleryLightbox();
    initFormValidation();
    initBackToTop();
    initInstagramVideos();

    // Trigger Lucide Icons Rendering
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

/* --------------------------------------------------------------------------
   Inject Config Details
   -------------------------------------------------------------------------- */
function injectConfiguration() {
    // Inject Gym Name to all matching targets
    document.querySelectorAll(".gym-name-text").forEach(el => {
        el.textContent = CONFIG.gymName;
    });

    // Inject contact info
    document.querySelectorAll('[data-config="phone"]').forEach(el => {
        el.textContent = CONFIG.phone;
    });
    document.querySelectorAll('[data-config="phone-link"]').forEach(el => {
        el.href = CONFIG.phoneLink;
    });

    document.querySelectorAll('[data-config="email"]').forEach(el => {
        el.textContent = CONFIG.email;
    });
    document.querySelectorAll('[data-config="email-link"]').forEach(el => {
        el.href = CONFIG.emailLink;
    });

    document.querySelectorAll('[data-config="address"]').forEach(el => {
        el.textContent = CONFIG.address;
    });

    // Opening Hours
    document.querySelectorAll('[data-config="hours-weekdays"]').forEach(el => {
        el.textContent = CONFIG.openingHours.weekdays;
    });
    document.querySelectorAll('[data-config="hours-weekends"]').forEach(el => {
        el.textContent = CONFIG.openingHours.weekends;
    });

    // WhatsApp Button Link
    const whatsappBtn = document.getElementById("whatsapp-btn");
    if (whatsappBtn) {
        const initialText = encodeURIComponent(`Hi ${CONFIG.gymName}, I'm interested in booking a free trial. Please guide me.`);
        whatsappBtn.href = `https://api.whatsapp.com/send?phone=${CONFIG.whatsappPhone}&text=${initialText}`;
    }
}

/* --------------------------------------------------------------------------
   Preloader Fade-Out
   -------------------------------------------------------------------------- */
function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    window.addEventListener("load", () => {
        preloader.classList.add("fade-out");
        // Re-calculate IntersectionObservers after preloader disappears
        document.body.style.overflow = "visible";
    });
}

/* --------------------------------------------------------------------------
   Header Sticky & Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerClose = document.getElementById("drawer-close");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    // Scroll Sticky Effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Toggle Mobile Drawer Open
    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mobileDrawer.classList.contains("open");
            mobileDrawer.classList.toggle("open", !isOpen);
            menuToggle.setAttribute("aria-expanded", !isOpen);
        });
    }

    // Close Mobile Drawer
    const closeDrawer = () => {
        if (mobileDrawer) {
            mobileDrawer.classList.remove("open");
            if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        }
    };

    if (drawerClose) {
        drawerClose.addEventListener("click", closeDrawer);
    }

    // Close Drawer when a link is clicked
    drawerLinks.forEach(link => {
        link.addEventListener("click", closeDrawer);
    });

    // Close on outside overlay click
    document.addEventListener("click", (e) => {
        if (mobileDrawer && mobileDrawer.classList.contains("open")) {
            if (!mobileDrawer.contains(e.target) && !menuToggle.contains(e.target)) {
                closeDrawer();
            }
        }
    });
}

/* --------------------------------------------------------------------------
   Scroll Animations & Active Menu Highlighter
   -------------------------------------------------------------------------- */
function initScrollEffects() {
    // 1. Scroll Reveal using IntersectionObserver
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                // Unobserve after revealing to prevent repeated animations
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Active Navigation link observer based on visible sections
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                
                // Desktop Link State
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });

                // Mobile Drawer Link State
                drawerLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    }, {
        threshold: 0.4,
        rootMargin: "-20% 0px -40% 0px"
    });

    sections.forEach(sec => sectionObserver.observe(sec));
}

/* --------------------------------------------------------------------------
   Animated Stats Counters
   -------------------------------------------------------------------------- */
function initStatsCounters() {
    const statsSection = document.getElementById("stats");
    const counters = document.querySelectorAll(".stats-number");
    if (!statsSection || counters.length === 0) return;

    let hasAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"), 10);
            const duration = 2000; // 2 seconds
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;

            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    counter.textContent = target + (target === 1000 ? "+" : target === 15 || target === 10 ? "+" : "");
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            }, stepTime);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                animateCounters();
                hasAnimated = true;
                statsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    statsObserver.observe(statsSection);
}

/* --------------------------------------------------------------------------
   BMI Calculator Logic
   -------------------------------------------------------------------------- */
function initBmiCalculator() {
    const bmiForm = document.getElementById("bmi-form");
    const heightInput = document.getElementById("bmi-height");
    const weightInput = document.getElementById("bmi-weight");
    const resultBox = document.getElementById("bmi-result");
    const valueDisplay = document.getElementById("bmi-value");
    const categoryDisplay = document.getElementById("bmi-category");
    const gaugeBar = document.getElementById("bmi-gauge-bar");
    const messageDisplay = document.getElementById("bmi-message");

    if (!bmiForm) return;

    bmiForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);

        let isValid = true;

        // Reset errors
        heightInput.closest(".form-group").classList.remove("invalid");
        weightInput.closest(".form-group").classList.remove("invalid");

        if (isNaN(height) || height < 100 || height > 250) {
            heightInput.closest(".form-group").classList.add("invalid");
            isValid = false;
        }

        if (isNaN(weight) || weight < 30 || weight > 250) {
            weightInput.closest(".form-group").classList.add("invalid");
            isValid = false;
        }

        if (!isValid) return;

        // BMI Formula: weight (kg) / (height(m) * height(m))
        const heightMeters = height / 100;
        const bmi = parseFloat((weight / (heightMeters * heightMeters)).toFixed(1));

        // Determine category and parameters
        let category = "";
        let gaugeWidth = 0;
        let catClass = "";
        let adviceMsg = "";

        if (bmi < 18.5) {
            category = "Underweight";
            catClass = "cat-underweight";
            gaugeWidth = Math.min((bmi / 18.5) * 25, 25);
            adviceMsg = "Focus on nutrient-dense meals and structured strength training to build functional muscle mass.";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = "Normal Weight";
            catClass = "cat-normal";
            gaugeWidth = 25 + ((bmi - 18.5) / 6.4) * 25;
            adviceMsg = "Great shape! Keep maintaining your stamina and strength using our custom progressive workout templates.";
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = "Overweight";
            catClass = "cat-overweight";
            gaugeWidth = 50 + ((bmi - 25) / 4.9) * 25;
            adviceMsg = "Incorporate functional high-intensity interval programs combined with caloric control plans.";
        } else {
            category = "Obese";
            catClass = "cat-obese";
            gaugeWidth = Math.min(75 + ((bmi - 30) / 10) * 25, 100);
            adviceMsg = "Prioritize regular cardio conditioning, joint-friendly strength training, and guided nutritional consultation.";
        }

        // Show Result box with transition
        resultBox.classList.remove("hidden");
        valueDisplay.textContent = bmi;
        categoryDisplay.textContent = category;

        // Reset class lists
        categoryDisplay.className = "result-category " + catClass;
        gaugeBar.className = "bmi-gauge-bar " + catClass;
        
        // Animating the gauge bar width
        setTimeout(() => {
            gaugeBar.style.width = gaugeWidth + "%";
        }, 50);

        messageDisplay.textContent = adviceMsg;
    });
}

/* --------------------------------------------------------------------------
   Before/After Transformation Image Slider (Drag Support)
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
    const container = document.getElementById("before-after-slider");
    const afterImgLayer = document.getElementById("after-image-layer");
    const handle = document.getElementById("slider-handle");

    if (!container || !afterImgLayer || !handle) return;

    let isDragging = false;

    const setSliderPosition = (x) => {
        const rect = container.getBoundingClientRect();
        // Calculate relative position percentage
        let offset = ((x - rect.left) / rect.width) * 100;
        
        // Boundaries
        if (offset < 0) offset = 0;
        if (offset > 100) offset = 100;

        // Apply width to top (after) image and left to handle
        afterImgLayer.style.width = `${100 - offset}%`;
        handle.style.left = `${offset}%`;
    };

    // Keyboard support (Accessibility)
    handle.addEventListener("keydown", (e) => {
        const rect = container.getBoundingClientRect();
        let currentLeft = parseFloat(handle.style.left) || 50;

        if (e.key === "ArrowLeft") {
            setSliderPosition(rect.left + (rect.width * (currentLeft - 2)) / 100);
        } else if (e.key === "ArrowRight") {
            setSliderPosition(rect.left + (rect.width * (currentLeft + 2)) / 100);
        }
    });

    // Mouse Listeners
    container.addEventListener("mousedown", (e) => {
        isDragging = true;
        setSliderPosition(e.clientX);
    });

    window.addEventListener("mouseup", () => {
        isDragging = false;
    });

    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        setSliderPosition(e.clientX);
    });

    // Touch Listeners (Mobile compatibility)
    container.addEventListener("touchstart", (e) => {
        isDragging = true;
        setSliderPosition(e.touches[0].clientX);
    });

    window.addEventListener("touchend", () => {
        isDragging = false;
    });

    window.addEventListener("touchmove", (e) => {
        if (!isDragging) return;
        setSliderPosition(e.touches[0].clientX);
    });
}

/* --------------------------------------------------------------------------
   Testimonials Slider (Carousel)
   -------------------------------------------------------------------------- */
function initTestimonialsSlider() {
    const carousel = document.getElementById("testimonials-carousel");
    const slides = document.querySelectorAll(".testimonial-slide");
    const prevBtn = document.getElementById("prev-testimonial");
    const nextBtn = document.getElementById("next-testimonial");
    const dotsContainer = document.getElementById("slider-dots");

    if (!carousel || slides.length === 0) return;

    let currentIndex = 0;
    let autoSlideInterval;
    const slideDuration = 6000; // 6 seconds

    // 1. Build pagination dots
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("dot");
        if (index === 0) dot.classList.add("active");
        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        dot.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    // 2. Go to slide function
    const goToSlide = (index) => {
        // Handle boundary cycling
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        // Remove active states
        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");

        currentIndex = index;

        // Set active states
        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    };

    // 3. Navigation Controls
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            goToSlide(currentIndex - 1);
            resetAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            goToSlide(currentIndex + 1);
            resetAutoSlide();
        });
    }

    // 4. Auto-rotation setup
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, slideDuration);
    };

    const stopAutoSlide = () => {
        clearInterval(autoSlideInterval);
    };

    const resetAutoSlide = () => {
        stopAutoSlide();
        startAutoSlide();
    };

    // Pause on hover
    carousel.addEventListener("mouseenter", stopAutoSlide);
    carousel.addEventListener("mouseleave", startAutoSlide);

    // Initial launch
    startAutoSlide();
}

/* --------------------------------------------------------------------------
   Gallery Lightbox Modal Dialog
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (galleryItems.length === 0 || !lightbox || !lightboxImg) return;

    let galleryImages = [];
    let currentImageIndex = 0;

    // Collect all high-res references
    galleryItems.forEach((item, index) => {
        const img = item.querySelector("img");
        const caption = item.querySelector(".gallery-overlay span").textContent;
        galleryImages.push({
            src: img.src,
            caption: caption
        });

        // Trigger open on click
        item.addEventListener("click", () => openLightbox(index));

        // Trigger open on enter key focus (Accessibility)
        item.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                openLightbox(index);
            }
        });
    });

    const openLightbox = (index) => {
        currentImageIndex = index;
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Disable scroll
        updateLightboxContent();
        lightbox.focus();
    };

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "visible"; // Restore scroll
    };

    const updateLightboxContent = () => {
        const item = galleryImages[currentImageIndex];
        lightboxImg.src = item.src;
        lightboxCaption.textContent = item.caption;
    };

    const nextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxContent();
    };

    const prevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxContent();
    };

    // Click Bindings
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (nextBtn) nextBtn.addEventListener("click", nextImage);
    if (prevBtn) prevBtn.addEventListener("click", prevImage);

    // Click outside image closes lightbox
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard controls
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
    });
}

/* --------------------------------------------------------------------------
   Contact Form & Newsletter Validation
   -------------------------------------------------------------------------- */
function initFormValidation() {
    const contactForm = document.getElementById("contact-form");
    const successBox = document.getElementById("contact-success");
    const closeSuccessBtn = document.getElementById("btn-close-success");
    const selectPlanBtns = document.querySelectorAll(".select-plan-btn");
    const goalDropdown = document.getElementById("contact-goal");

    // Pre-populate fitness goal dropdown when plan card CTA is clicked
    selectPlanBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const plan = btn.getAttribute("data-plan");
            if (goalDropdown) {
                // Try matching
                if (plan === "Monthly") {
                    goalDropdown.value = "Weight Loss";
                } else if (plan === "3 Months") {
                    goalDropdown.value = "Strength Training";
                } else if (plan === "6 Months") {
                    goalDropdown.value = "Muscle Building";
                } else if (plan === "Yearly") {
                    goalDropdown.value = "Personal Training";
                }
            }
        });
    });

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Field references
            const nameEl = document.getElementById("contact-name");
            const phoneEl = document.getElementById("contact-phone");
            const emailEl = document.getElementById("contact-email");
            const goalEl = document.getElementById("contact-goal");
            const msgEl = document.getElementById("contact-message");

            let isValid = true;

            // Name checks
            if (nameEl.value.trim() === "") {
                nameEl.closest(".form-group").classList.add("invalid");
                isValid = false;
            } else {
                nameEl.closest(".form-group").classList.remove("invalid");
            }

            // Phone checks (10 digits basic regex validation)
            const phonePattern = /^[6-9]\d{9}$/;
            if (!phonePattern.test(phoneEl.value.trim())) {
                phoneEl.closest(".form-group").classList.add("invalid");
                isValid = false;
            } else {
                phoneEl.closest(".form-group").classList.remove("invalid");
            }

            // Email checks
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailEl.value.trim())) {
                emailEl.closest(".form-group").classList.add("invalid");
                isValid = false;
            } else {
                emailEl.closest(".form-group").classList.remove("invalid");
            }

            // Goal dropdown checks
            if (goalEl.value === "") {
                goalEl.closest(".form-group").classList.add("invalid");
                isValid = false;
            } else {
                goalEl.closest(".form-group").classList.remove("invalid");
            }

            // Message checks
            if (msgEl.value.trim() === "") {
                msgEl.closest(".form-group").classList.add("invalid");
                isValid = false;
            } else {
                msgEl.closest(".form-group").classList.remove("invalid");
            }

            if (!isValid) return;

            // Form Submit Simulation
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = "SENDING...";

            setTimeout(() => {
                // Hide form, reset and show success screen
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = "SEND MESSAGE";
                
                if (successBox) {
                    successBox.classList.remove("hidden");
                }
            }, 1200);
        });
    }

    if (closeSuccessBtn && successBox) {
        closeSuccessBtn.addEventListener("click", () => {
            successBox.classList.add("hidden");
        });
    }

    // Newsletter Validation
    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterEmail = document.getElementById("newsletter-email");
    const newsletterError = document.getElementById("newsletter-error");
    const newsletterSuccess = document.getElementById("newsletter-success");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const emailVal = newsletterEmail.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            newsletterError.style.display = "none";
            newsletterSuccess.style.display = "none";

            if (!emailPattern.test(emailVal)) {
                newsletterError.style.display = "block";
            } else {
                // Success animation simulation
                newsletterEmail.value = "";
                newsletterSuccess.style.display = "block";
                setTimeout(() => {
                    newsletterSuccess.style.display = "none";
                }, 4000);
            }
        });
    }
}

/* --------------------------------------------------------------------------
   Back to Top Button Control
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const backToTopBtn = document.getElementById("back-to-top");
    if (!backToTopBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* --------------------------------------------------------------------------
   20. Instagram Videos Playback Control
   -------------------------------------------------------------------------- */
function initInstagramVideos() {
    const containers = document.querySelectorAll(".insta-video-container");
    
    containers.forEach(container => {
        const video = container.querySelector(".insta-video");
        const overlay = container.querySelector(".insta-play-overlay");
        
        if (!video || !overlay) return;
        
        container.addEventListener("click", () => {
            if (video.paused) {
                // Pause and mute all other videos
                document.querySelectorAll(".insta-video").forEach(v => {
                    if (v !== video) {
                        v.pause();
                        v.muted = true;
                        const otherOverlay = v.closest(".insta-video-container").querySelector(".insta-play-overlay");
                        if (otherOverlay) otherOverlay.classList.remove("playing");
                    }
                });
                
                video.muted = false; // Unmute current video to play sound
                video.play();
                overlay.classList.add("playing");
            } else {
                video.pause();
                video.muted = true; // Mute when paused
                overlay.classList.remove("playing");
            }
        });
        
        // Show play overlay when video ends
        video.addEventListener("ended", () => {
            overlay.classList.remove("playing");
        });
    });
}
