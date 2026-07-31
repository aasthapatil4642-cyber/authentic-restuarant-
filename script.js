/**
 * Royal Spice Palace - Production Interaction Engine
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Structural Preloader Management
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        });
        // Safety execution fallback if window load event already processed
        setTimeout(() => {
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
        }, 2000);
    }

    // 2. Responsive Sticky Navigation Engine
    const navbar = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
        spyNavigationHighlight();
    });

    // Mobile Hamburger Menu Toggle Trigger
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    // Auto Collapse Mobile Nav Menu on Link Selection Click
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    });

    // Scrollspy Component Implementation
    function spyNavigationHighlight() {
        const sections = document.querySelectorAll("section[id]");
        let scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    // 3. Global Light/Dark Ambiance Theme Toggle
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector("i") : null;
    
    if (themeToggleBtn && themeIcon) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.body.getAttribute("data-theme");
            if (currentTheme === "dark") {
                document.body.setAttribute("data-theme", "light");
                themeIcon.className = "fas fa-sun";
            } else {
                document.body.setAttribute("data-theme", "dark");
                themeIcon.className = "fas fa-moon";
            }
        });
    }

    // 4. Advanced Live Interactive Menu Filtering and Search Core
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");
    const menuSearch = document.getElementById("menu-search");

    function processMenuSearchAndFilter() {
        const searchPhrase = menuSearch ? menuSearch.value.toLowerCase().trim() : "";
        const activeFilterBtn = document.querySelector(".filter-btn.active");
        const selectedCategory = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";

        menuCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category") || "";
            const titleElement = card.querySelector(".menu-info h3");
            const descElement = card.querySelector(".menu-info p");
            
            const matchesText = (titleElement && titleElement.textContent.toLowerCase().includes(searchPhrase)) || 
                                (descElement && descElement.textContent.toLowerCase().includes(searchPhrase));
            
            const matchesCategory = (selectedCategory === "all" || cardCategory === selectedCategory);

            if (matchesText && matchesCategory) {
                card.style.setProperty("display", "flex", "important");
            } else {
                card.style.setProperty("display", "none", "important");
            }
        });
    }

    // Event Bindings for Menu Interaction
    if (filterButtons) {
        filterButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                filterButtons.forEach(b => b.classList.remove("active"));
                e.currentTarget.classList.add("active");
                processMenuSearchAndFilter();
            });
        });
    }

    if (menuSearch) {
        menuSearch.addEventListener("input", processMenuSearchAndFilter);
    }

    // 5. Dynamic High-Performance Counter Animation Framework
    const statNumbers = document.querySelectorAll(".stat-number");
    let countersStarted = false;

    function startAnimatedCounters() {
        statNumbers.forEach(counter => {
            const target = parseFloat(counter.getAttribute("data-target"));
            const duration = 2000; // Animation running millisecond duration
            const incrementStep = target / (duration / 16); // Derived based on ~60 frames a second frame targeting rate
            
            let currentVal = 0;
            const updateVal = () => {
                currentVal += incrementStep;
                if (currentVal >= target) {
                    // Check if value requires float precision rendering configuration
                    counter.textContent = Number.isInteger(target) ? target : target.toFixed(1);
                    if (Number.isInteger(target) && target >= 1000) {
                        counter.textContent = target.toLocaleString();
                    }
                    // Append suffix structures cleanly
                    if(target === 15 || target === 120 || target === 25) counter.textContent += "+";
                    if(target === 4.9) counter.textContent += "/5";
                } else {
                    counter.textContent = Number.isInteger(target) ? Math.floor(currentVal) : currentVal.toFixed(1);
                    requestAnimationFrame(updateVal);
                }
            };
            requestAnimationFrame(updateVal);
        });
    }

    // Intersection Observer Engine configuration checking for operational visibility triggers
    const statsSection = document.querySelector(".stats-section");
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startAnimatedCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }

    // 6. Interactive FAQ Accordion Panel Configuration
    const accordionHeaders = document.querySelectorAll(".accordion-header");
    accordionHeaders.forEach(header => {
        header.addEventListener("click", (e) => {
            const currentItem = e.currentTarget.parentElement;
            const isOpen = currentItem.classList.contains("active");
            
            // Auto close sibling elements to maximize screen cleanliness
            document.querySelectorAll(".accordion-item").forEach(item => {
                item.classList.remove("active");
            });

            if (!isOpen) {
                currentItem.classList.add("active");
            }
        });
    });

    // 7. Intelligent Back To Top Trigger Button Logic
    const backToTopBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.style.display = "flex";
            } else {
                backToTopBtn.style.display = "none";
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 8. Functional Client UI Response Mockups (Reservation & Newsletters)
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Pranams! Your Imperial Reservation request has been received. Our Palace Concierge team will verify and dispatch your confirmation confirmation code via SMS/Email momentarily.");
            bookingForm.reset();
        });
    }

    const newsletterForm = document.getElementById("newsletterForm");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for choosing to keep pace with our Royal Heritage updates. Your address has been added securely to our elite VIP registry list.");
            newsletterForm.reset();
        });
    }
});