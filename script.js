const company = {

    phone: "",

    email: "",

    whatsappNumber: "",

    address: {

        en: "",

        kn: ""

    },

    location: {

        // Keep true until client confirms the office location

        isDemo: true,

        // Google Maps search location

        mapQuery: "Mysuru, Karnataka, India",

        // Map zoom level

        zoom: 12,

        // English location details

        cityEn: "Mysuru, Karnataka",

        // Kannada location details

        cityKn: "ಮೈಸೂರು, ಕರ್ನಾಟಕ"

    },

    social: {

        whatsapp: "",

        linkedin: "",

        instagram: "",

        facebook: "",

        youtube: "",

        x: ""

    }

};

function setContact(linkId, textId, value, scheme) {

    if (!value) return;

    const link = document.getElementById(linkId);

    document.getElementById(textId).textContent = value;

    link.href = scheme + value;
    link.removeAttribute("aria-disabled");
}

setContact("phoneLink", "phoneText", company.phone, "tel:");
setContact("emailLink", "emailText", company.email, "mailto:");

document.querySelectorAll("[data-social]").forEach(link => {

    const url = company.social[link.dataset.social];

    if (!url) return;

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
});

// ================= LANGUAGE SWITCH =================

let currentLanguage = "en";

try {
    currentLanguage =
        localStorage.getItem("abhiruddiLanguage") === "kn"
            ? "kn" : "en";
} catch (error) {
    // Continue if browser storage is unavailable.
}

const languageBtn = document.getElementById("languageBtn");
const languageText = document.getElementById("languageText");

function applyLanguage(lang) {

    currentLanguage = lang;
    document.documentElement.lang = lang;

    // Translate all bilingual text
    document.querySelectorAll("[data-en][data-kn]")
        .forEach(element => {
            element.textContent = element.dataset[lang];
        });

    // Language Button
    languageText.textContent =
        lang === "kn" ? "ಕನ್ನಡ / EN" : "EN / ಕನ್ನಡ";

    languageBtn.setAttribute(
        "aria-label",
        lang === "kn"
            ? "Switch to English"
            : "Switch to Kannada"
    );

    // Translate Top Contact Bar
    const tagline = document.querySelector(".top-tagline");

    tagline.innerHTML = lang === "kn"
        ? "ವಾಸ್ತುಶಿಲ್ಪ <span>·</span> ಎಂಜಿನಿಯರಿಂಗ್ <span>·</span> ನಿರ್ಮಾಣ"
        : "Architecture <span>·</span> Engineering <span>·</span> Construction";

    if (!company.phone) {
        document.getElementById("phoneText").textContent =
            lang === "kn" ? "ದೂರವಾಣಿ ಸಂಖ್ಯೆ" : "Phone number";
    }

    if (!company.email) {
        document.getElementById("emailText").textContent =
            lang === "kn" ? "ಇಮೇಲ್ ವಿಳಾಸ" : "Email address";
    }

    // Save Selected Language
    try {
        localStorage.setItem("abhiruddiLanguage", lang);
    } catch (error) {
        // Continue without saving the preference.
    }
}

languageBtn.addEventListener("click", () => {

    applyLanguage(
        currentLanguage === "en" ? "kn" : "en"
    );

});

applyLanguage(currentLanguage);


// ================= ABOUT ROTATING LOGO =================

const aboutSealText = document.getElementById("aboutSealText");

if (aboutSealText) {

    function renderAboutSeal() {

        const englishText =
            "DESIGNED TO INSPIRE • BUILT TO LAST • ";

        const kannadaText =
            "ವಿನ್ಯಾಸದಲ್ಲಿ ಸ್ಫೂರ್ತಿ • ನಿರ್ಮಾಣದಲ್ಲಿ ಗುಣಮಟ್ಟ • ";

        let sealText = currentLanguage === "kn"
            ? kannadaText
            : englishText;

        let letters;


        // Handle English and Kannada Letters

        if (typeof Intl.Segmenter === "function") {

            const segmenter = new Intl.Segmenter(
                currentLanguage === "kn" ? "kn" : "en",
                {
                    granularity: "grapheme"
                }
            );

            letters = Array.from(
                segmenter.segment(sealText),
                item => item.segment
            );

        } else {

            // English fallback for older browsers

            letters = Array.from(englishText);

        }


        // Clear Previous Circular Text

        aboutSealText.replaceChildren();


        // Arrange Letters Around Logo

        letters.forEach((letter, index) => {

            const wrapper = document.createElement("span");

            const text = document.createElement("b");

            const angle =
                (360 / letters.length) * index;

            wrapper.style.setProperty(
                "--angle",
                `${angle}deg`
            );

            text.textContent =
                letter === " " ? "\u00A0" : letter;

            wrapper.appendChild(text);

            aboutSealText.appendChild(wrapper);

        });

    }


   // Display Rotating Text

renderAboutSeal();


// Change Circular Text With Language

languageBtn.addEventListener(
    "click",
    renderAboutSeal
);

}


// ================= ABOUT SCROLL REVEAL =================

if (
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    const aboutRevealItems = document.querySelectorAll(

        ".home-about .about-visual, " +
        ".home-about .about-eyebrow, " +
        ".home-about .about-heading, " +
        ".home-about .about-description, " +
        ".home-about .about-feature, " +
        ".home-about .about-btn"

    );


    // Create Scroll Observer

    const aboutRevealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {

                entry.target.classList.remove(
                    "about-visible"
                );

            } else if (entry.intersectionRatio >= 0.1) {

                entry.target.classList.add(
                    "about-visible"
                );

            }

        });

    },

    {
        threshold: [0, 0.1]
    }

);


    // Enable Animation For About Elements

    aboutRevealItems.forEach(element => {

        element.classList.add("about-reveal");

        aboutRevealObserver.observe(element);

    });

}


// ================= MOBILE MENU =================

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {

    navLinks.classList.toggle("is-open", open);

    mobileMenuBtn.setAttribute(
        "aria-expanded",
        String(open)
    );

    mobileMenuBtn.setAttribute(
        "aria-label",
        open ? "Close menu" : "Open menu"
    );

    mobileMenuBtn.querySelector("i").className =
        open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

mobileMenuBtn.addEventListener("click", () => {

    setMenu(!navLinks.classList.contains("is-open"));

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => setMenu(false));

});

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navLinks.classList.contains("is-open")
    ) {
        setMenu(false);
        mobileMenuBtn.focus();
    }

});


// ================= ACTIVE PAGE =================

function setActivePage() {

    const page =
        window.location.pathname.split("/").pop()
        || "index.html";

    const target =
        page === "index.html" &&
        window.location.hash === "#contact"
            ? "contact"
            : page;

    navLinks.querySelectorAll("a").forEach(link => {

        const active = link.dataset.page === target;

        link.classList.toggle("active", active);

        if (active) {

            link.setAttribute(
                "aria-current",
                target === "contact" ? "location" : "page"
            );

        } else {
            link.removeAttribute("aria-current");
        }
    });
}

setActivePage();

window.addEventListener("hashchange", setActivePage);
// ================= BANNER SLIDER =================

const heroBanner = document.getElementById("heroBanner");

if (heroBanner) {

    const slides = heroBanner.querySelectorAll(".hero-slide");
    const dots = heroBanner.querySelectorAll(".hero-dot");
    const pauseButton = document.getElementById("heroPause");

    let slideIndex = 0;
    let slideTimer;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let playing = !reduceMotion.matches;


    // Display Current Image

    function showSlide(index) {

        slideIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle(
                "active",
                i === slideIndex
            );

        });

        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === slideIndex
            );

            dot.setAttribute(
                "aria-pressed",
                String(i === slideIndex)
            );

        });

    }


    // Update Pause Button

    function updatePause() {

        const label = currentLanguage === "kn"

            ? (
                playing
                    ? "ಸ್ಲೈಡ್‌ಗಳನ್ನು ವಿರಾಮಗೊಳಿಸಿ"
                    : "ಸ್ಲೈಡ್‌ಗಳನ್ನು ಮುಂದುವರಿಸಿ"
            )

            : (
                playing
                    ? "Pause slideshow"
                    : "Play slideshow"
            );

        pauseButton.setAttribute("aria-label", label);

        pauseButton.title = label;

        pauseButton.querySelector("i").className =
            playing
                ? "fa-solid fa-pause"
                : "fa-solid fa-play";

    }


    // Automatic Background Image Change

    function startSlider() {

        clearInterval(slideTimer);

        if (playing && !document.hidden) {

            slideTimer = setInterval(() => {

                showSlide(slideIndex + 1);

            }, 6000);

        }

    }


    // Manual Image Selection

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

            startSlider();

        });

    });


    // Pause and Play

    pauseButton.addEventListener("click", () => {

        playing = !playing;

        updatePause();

        startSlider();

    });


    // Language Switch

    languageBtn.addEventListener("click", updatePause);


    // Pause When Browser Tab Is Hidden

    document.addEventListener(
        "visibilitychange",
        startSlider
    );


    // Reduced Motion Support

    reduceMotion.addEventListener("change", event => {

        if (event.matches) {

            playing = false;

            updatePause();

            startSlider();

        }

    });


   // Initialize Banner
showSlide(0);
updatePause();
startSlider();


// ================= ROTATING BANNER WORDS =================

const heroDreamWord = document.getElementById("heroDreamWord");
const heroRotateWord = document.getElementById("heroRotateWord");

if (heroDreamWord && heroRotateWord) {

    const rotatingWords = [

    {
        en: "FLATS.",
        kn: "ಫ್ಲ್ಯಾಟ್‌ಗಳನ್ನು"
    },

    {
        en: "HOMES.",
        kn: "ಮನೆಗಳನ್ನು"
    },

    {
    en: "DUPLEXES.",
    kn: "ಡ್ಯೂಪ್ಲೆಕ್ಸ್ ಮನೆಗಳನ್ನು"
},

    {
        en: "VILLAS.",
        kn: "ವಿಲ್ಲಾಗಳನ್ನು"
    }

];

    let wordIndex = 0;

    function changeBannerWord() {

        if (!playing || document.hidden) return;

        wordIndex = (wordIndex + 1) % rotatingWords.length;

        const nextWord = rotatingWords[wordIndex];

        // Update language values

        heroRotateWord.dataset.en = nextWord.en;
        heroDreamWord.dataset.kn = nextWord.kn;

        let animatedWord;

        if (currentLanguage === "kn") {

            heroDreamWord.textContent = nextWord.kn;

            animatedWord = heroDreamWord;

        } else {

            heroRotateWord.textContent = nextWord.en;

            animatedWord = heroRotateWord;

        }

        // Smooth fade animation

        if (!reduceMotion.matches && animatedWord.animate) {

            animatedWord.animate(

                [
                    { opacity: 0 },
                    { opacity: 1 }
                ],

                {
                    duration: 500,
                    easing: "ease-out"
                }

            );

        }

    }

   // Change word every 2 seconds

setInterval(changeBannerWord, 2000);

}

}


// ================= TRANSPARENT STICKY NAVBAR =================

const homeNavbar = document.querySelector(".main-header");

const homeHero = document.getElementById("heroBanner");

if (homeNavbar && homeHero) {

    const root = document.documentElement;


    // Update Navbar Height Automatically

    function updateNavbarHeight() {

        const navbarHeight =
            homeNavbar.getBoundingClientRect().height;

        root.style.setProperty(
            "--home-nav-height",
            `${navbarHeight}px`
        );

    }


    // Change Navbar Style On Scroll

    function updateNavbarScroll() {

        if (window.scrollY > 24) {

            homeNavbar.classList.add("is-scrolled");

        } else {

            homeNavbar.classList.remove("is-scrolled");

        }

    }


    // Initialize Navbar

    updateNavbarHeight();

    root.classList.add("home-overlay-nav");

    updateNavbarScroll();


    // Scroll Listener

    window.addEventListener(
        "scroll",
        updateNavbarScroll,
        { passive: true }
    );


    // Responsive Navbar Height

    window.addEventListener(
        "resize",
        updateNavbarHeight
    );


    // Detect Height Changes

    if ("ResizeObserver" in window) {

        const navbarObserver = new ResizeObserver(
            updateNavbarHeight
        );

        navbarObserver.observe(homeNavbar);

    }


    // Restore Correct Scroll State

window.addEventListener("pageshow", () => {

    updateNavbarHeight();

    updateNavbarScroll();

});

}


/* ================= SERVICES BLUEPRINT SCROLL ANIMATION ================= */

(() => {

    const serviceCards = document.querySelectorAll(
        ".home-services .home-service-card"
    );

    if (
        !serviceCards.length ||
        !("IntersectionObserver" in window) ||
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }


    const serviceRevealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {

                entry.target.classList.remove(
                    "service-reveal-visible"
                );

            } else if (entry.intersectionRatio >= 0.08) {

                entry.target.classList.add(
                    "service-reveal-visible"
                );

            }

        });

    },

    {
        threshold: [0, 0.08]
    }

);


    serviceCards.forEach((card) => {

        card.classList.add("service-reveal-ready");

        serviceRevealObserver.observe(card);

    });

})();
/* ================= WHY CHOOSE US SCROLL ANIMATION ================= */

(() => {

    const whyItems = document.querySelectorAll(

        ".home-why .why-visual, " +

        ".home-why .why-eyebrow, " +

        ".home-why .why-heading, " +

        ".home-why .why-description, " +

        ".home-why .why-feature"

    );


    if (

        !whyItems.length ||

        !("IntersectionObserver" in window) ||

        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

    ) {

        return;

    }


    const whyObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "why-reveal-visible"
                    );

                } else {

                    entry.target.classList.remove(
                        "why-reveal-visible"
                    );

                }

            });

        },

        {

            threshold: 0.08

        }

    );


    whyItems.forEach((item) => {

        item.classList.add(
            "why-reveal-ready"
        );

        whyObserver.observe(item);

    });


    /* Feature One By One Animation */

    document.querySelectorAll(
        ".home-why .why-feature"
    ).forEach((feature, index) => {

        feature.style.setProperty(

            "--why-delay",

            `${index * 110}ms`

        );

    });

})();
/* ================= FEATURED PROJECTS ================= */

(() => {

    const projectSection =
        document.getElementById("featuredProjects");

    if (!projectSection) return;


    const mainImage =
        document.getElementById("fpMainImage");

    const mainTitle =
        document.getElementById("fpMainTitle");

    const nextButton =
        document.getElementById("fpNextBtn");

    const mainCard =
        projectSection.querySelector(".fp-main-card");

    const projectItems =
        projectSection.querySelectorAll(".fp-project-item");


    /* ================= PROJECT DATA ================= */

    const featuredProjects = [

        {
            image: "images/luxury-villa.webp",

            en: "Luxury Villa",

            kn: "ಐಷಾರಾಮಿ ವಿಲ್ಲಾ"
        },

        {
            image: "images/independent-house.webp",

            en: "Independent House",

            kn: "ಸ್ವತಂತ್ರ ಮನೆ"
        },

        {
            image: "images/duplex-house.webp",

            en: "Duplex House",

            kn: "ಡ್ಯೂಪ್ಲೆಕ್ಸ್ ಮನೆ"
        },

        {
            image: "images/apartment.webp",

            en: "Residential Apartment",

            kn: "ವಸತಿ ಅಪಾರ್ಟ್‌ಮೆಂಟ್"
        }

    ];


    let currentProject = 0;


    /* ================= CHANGE FEATURED PROJECT ================= */

    function showFeaturedProject(index) {

        currentProject =

            (index + featuredProjects.length)

            % featuredProjects.length;


        const project =
            featuredProjects[currentProject];


        /* Change Main Image */

        mainImage.src = project.image;

        mainImage.alt =
            currentLanguage === "kn"
                ? project.kn
                : project.en;


        /* Update English and Kannada Title */

        mainTitle.dataset.en = project.en;

        mainTitle.dataset.kn = project.kn;

        mainTitle.textContent =

            currentLanguage === "kn"

                ? project.kn

                : project.en;


        /* Highlight Selected Project */

        projectItems.forEach(item => {

            const isActive =

                Number(item.dataset.project)

                === currentProject;


            item.classList.toggle(

                "is-active",

                isActive

            );


            item.setAttribute(

                "aria-pressed",

                String(isActive)

            );

        });


        /* Smooth Image Animation */

        mainCard.classList.remove("fp-changing");

        void mainCard.offsetWidth;

        mainCard.classList.add("fp-changing");

    }


    /* ================= RIGHT SIDE PROJECT CLICK ================= */

    projectItems.forEach(item => {

        item.addEventListener("click", () => {

            const selectedProject =

                Number(item.dataset.project);


            showFeaturedProject(selectedProject);

        });

    });


    /* ================= NEXT PROJECT BUTTON ================= */

    nextButton.addEventListener("click", () => {

        showFeaturedProject(currentProject + 1);

    });


    /* ================= LANGUAGE SWITCH ================= */

    if (languageBtn) {

        languageBtn.addEventListener("click", () => {

            const project =
                featuredProjects[currentProject];


            mainTitle.textContent =

                currentLanguage === "kn"

                    ? project.kn

                    : project.en;


            mainImage.alt =

                currentLanguage === "kn"

                    ? project.kn

                    : project.en;


            nextButton.setAttribute(

                "aria-label",

                currentLanguage === "kn"

                    ? "ಮುಂದಿನ ಯೋಜನೆ"

                    : "Next project"

            );

        });

    }


    /* ================= INITIAL PROJECT ================= */

    showFeaturedProject(0);

    nextButton.setAttribute(

        "aria-label",

        currentLanguage === "kn"

            ? "ಮುಂದಿನ ಯೋಜನೆ"

            : "Next project"

    );

})();


/* ================================================
   OUR PROCESS - SCROLL ANIMATION
================================================ */

(() => {

    const processSection =

        document.getElementById("ourProcess");


    if (!processSection) return;


    const processSteps =

        processSection.querySelectorAll(".process-step");


    const reduceMotion =

        window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        );


    /* Respect Reduced Motion Preference */

    if (

        reduceMotion.matches ||

        !("IntersectionObserver" in window)

    ) {

        return;

    }


    /* Individual Step Animation Delay */

    processSteps.forEach((step, index) => {

        step.style.setProperty(

            "--process-delay",

            `${index * 180}ms`

        );

    });


    /* Enable Scroll Animation */

    processSection.classList.add("process-ready");


    const processTimeline =

        processSection.querySelector(".process-timeline");


    /* Observe Section Visibility */

    const processObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    processSection.classList.add(

                        "process-visible"

                    );

                } else {

                    processSection.classList.remove(

                        "process-visible"

                    );

                }

            });

        },

        {

            threshold: 0.08

        }

    );


    processObserver.observe(processTimeline);

})();

/* ==========================================
   OUR GALLERY - 30 IMAGE SLIDER
========================================== */

(() => {

    const gallerySection =
        document.getElementById("ourGallery");

    if (!gallerySection) return;


    /* ================= IMAGE LIST ================= */

    const totalImages = 30;

    const galleryImages = Array.from(

        { length: totalImages },

        (_, index) =>
            `images/gallery/gallery${index + 1}.webp`

    );


    /* ================= GALLERY ELEMENTS ================= */

    const mainImage =
        document.getElementById("galleryMainImage");

    const rightImage =
        document.getElementById("galleryRightImage");

    const bottomImage =
        document.getElementById("galleryBottomImage");

    const currentCounter =
        document.getElementById("galleryCurrent");

    const totalCounter =
        document.getElementById("galleryTotal");

    const prevButton =
        document.getElementById("galleryPrev");

    const nextButton =
        document.getElementById("galleryNext");

    const pauseButton =
        document.getElementById("galleryPause");

    const exploreButton =
        document.getElementById("galleryExploreBtn");

    const galleryModal =
        document.getElementById("galleryModal");

    const galleryGrid =
        document.getElementById("galleryGrid");

    const closeGallery =
        document.getElementById("galleryClose");

    const lightbox =
        document.getElementById("galleryLightbox");

    const previewImage =
        document.getElementById("galleryPreviewImage");

    const previewCounter =
        document.getElementById("galleryPreviewCounter");

    const closeLightbox =
        document.getElementById("galleryLightboxClose");

    const previewPrev =
        document.getElementById("galleryLightboxPrev");

    const previewNext =
        document.getElementById("galleryLightboxNext");


    /* ================= INITIAL VALUES ================= */

    let currentIndex = 0;

    let previewIndex = 0;

    let galleryTimer;

    let galleryCreated = false;

    let galleryVisible = false;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let playing = !reduceMotion.matches;


    /* ================= HELPER FUNCTIONS ================= */

    function normalizeIndex(index) {

        return (

            (index % totalImages) + totalImages

        ) % totalImages;

    }


    function formatNumber(number) {

        return String(number).padStart(2, "0");

    }


    function getImageAlt(index) {

        return currentLanguage === "kn"

            ? `ವಸತಿ ನಿರ್ಮಾಣದ ಚಿತ್ರ ${index + 1}`

            : `Residential construction image ${index + 1}`;

    }


    /* ================= UPDATE IMAGE ================= */

    function updateImage(image, index) {

        const normalized = normalizeIndex(index);

        image.classList.remove("gallery-changing");

        image.src = galleryImages[normalized];

        image.alt = getImageAlt(normalized);

        void image.offsetWidth;

        if (!reduceMotion.matches) {

            image.classList.add("gallery-changing");

        }

    }


    /* ================= SHOW GALLERY IMAGES ================= */

    function showGallery(index) {

        currentIndex = normalizeIndex(index);


        updateImage(
            mainImage,
            currentIndex
        );


        updateImage(
            rightImage,
            currentIndex + 1
        );


        updateImage(
            bottomImage,
            currentIndex + 2
        );


        currentCounter.textContent =
            formatNumber(currentIndex + 1);


        totalCounter.textContent =
            formatNumber(totalImages);

    }


    /* ================= AUTOMATIC SLIDER ================= */

    function startGallerySlider() {

        clearInterval(galleryTimer);

        if (

            !playing ||

            !galleryVisible ||

            document.hidden ||

            galleryModal.open ||

            lightbox.open

        ) {

            return;

        }


        galleryTimer = setInterval(() => {

            showGallery(currentIndex + 1);

        }, 4000);

    }


    /* ================= PREVIOUS BUTTON ================= */

    prevButton.addEventListener("click", () => {

        showGallery(currentIndex - 1);

        startGallerySlider();

    });


    /* ================= NEXT BUTTON ================= */

    nextButton.addEventListener("click", () => {

        showGallery(currentIndex + 1);

        startGallerySlider();

    });


    /* ================= PAUSE / PLAY BUTTON ================= */

    function updatePauseButton() {

        pauseButton.querySelector("i").className =

            playing

                ? "fa-solid fa-pause"

                : "fa-solid fa-play";


        const label = currentLanguage === "kn"

            ? (

                playing

                    ? "ಸ್ಲೈಡ್‌ಗಳನ್ನು ವಿರಾಮಗೊಳಿಸಿ"

                    : "ಸ್ಲೈಡ್‌ಗಳನ್ನು ಮುಂದುವರಿಸಿ"

            )

            : (

                playing

                    ? "Pause slideshow"

                    : "Play slideshow"

            );


        pauseButton.setAttribute("aria-label", label);

        pauseButton.title = label;

    }


    pauseButton.addEventListener("click", () => {

        playing = !playing;

        updatePauseButton();

        startGallerySlider();

    });


    /* ================= CREATE ALL 30 IMAGES ================= */

    function createGalleryGrid() {

        if (galleryCreated) return;


        const fragment =
            document.createDocumentFragment();


        galleryImages.forEach((src, index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "gallery-grid-item";

            button.dataset.index = index;


            const image =
                document.createElement("img");

            image.src = src;

            image.alt = getImageAlt(index);

            image.loading = "lazy";

            image.decoding = "async";


            button.appendChild(image);


            button.addEventListener("click", () => {

                openImagePreview(index);

            });


            fragment.appendChild(button);

        });


        galleryGrid.appendChild(fragment);

        galleryCreated = true;

    }


    /* ================= OPEN FULL GALLERY ================= */

    exploreButton.addEventListener("click", () => {

        createGalleryGrid();

        galleryModal.showModal();

        document.body.classList.add(
            "gallery-modal-open"
        );

        startGallerySlider();

    });


    /* ================= CLOSE FULL GALLERY ================= */

    closeGallery.addEventListener("click", () => {

        galleryModal.close();

    });


    function syncGalleryState() {

        document.body.classList.toggle(

            "gallery-modal-open",

            galleryModal.open || lightbox.open

        );

        startGallerySlider();

    }


    galleryModal.addEventListener(
        "close",
        syncGalleryState
    );


    lightbox.addEventListener(
        "close",
        syncGalleryState
    );


    galleryModal.addEventListener("click", event => {

        if (event.target !== galleryModal) return;

        const rect = galleryModal.getBoundingClientRect();

        if (

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom

        ) {

            galleryModal.close();

        }

    });


    /* ================= FULL IMAGE PREVIEW ================= */

    function showPreview(index) {

        previewIndex = normalizeIndex(index);

        previewImage.src =
            galleryImages[previewIndex];

        previewImage.alt =
            getImageAlt(previewIndex);

        previewCounter.textContent =

            `${formatNumber(previewIndex + 1)} / ${formatNumber(totalImages)}`;

    }


    function openImagePreview(index) {

        showPreview(index);

        if (!lightbox.open) {

            lightbox.showModal();

        }

        document.body.classList.add(
            "gallery-modal-open"
        );

        startGallerySlider();

    }


    /* ================= COLLAGE IMAGE CLICK ================= */

    gallerySection.querySelectorAll(
        "[data-gallery-offset]"
    ).forEach(frame => {

        frame.addEventListener("click", () => {

            const offset =
                Number(frame.dataset.galleryOffset);

            openImagePreview(currentIndex + offset);

        });

    });


    /* ================= PREVIEW CONTROLS ================= */

    closeLightbox.addEventListener("click", () => {

        lightbox.close();

    });


    previewPrev.addEventListener("click", () => {

        showPreview(previewIndex - 1);

    });


    previewNext.addEventListener("click", () => {

        showPreview(previewIndex + 1);

    });


    /* ================= KEYBOARD CONTROLS ================= */

    lightbox.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showPreview(previewIndex - 1);

        }


        if (event.key === "ArrowRight") {

            event.preventDefault();

            showPreview(previewIndex + 1);

        }

    });


    /* ================= MOBILE SWIPE ================= */

    let touchStartX = 0;

    let touchStartY = 0;


    previewImage.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].clientX;

        touchStartY = event.changedTouches[0].clientY;

    }, { passive: true });


    previewImage.addEventListener("touchend", event => {

        const distanceX =

            event.changedTouches[0].clientX - touchStartX;

        const distanceY =

            event.changedTouches[0].clientY - touchStartY;


        if (

            Math.abs(distanceX) < 50 ||

            Math.abs(distanceX) < Math.abs(distanceY)

        ) return;


        if (distanceX < 0) {

            showPreview(previewIndex + 1);

        } else {

            showPreview(previewIndex - 1);

        }

    }, { passive: true });


    /* ================= LANGUAGE TRANSLATION ================= */

    function updateGalleryLanguage() {

        const kannada = currentLanguage === "kn";


        mainImage.alt =
            getImageAlt(currentIndex);

        rightImage.alt =
            getImageAlt(normalizeIndex(currentIndex + 1));

        bottomImage.alt =
            getImageAlt(normalizeIndex(currentIndex + 2));


        prevButton.setAttribute(

            "aria-label",

            kannada ? "ಹಿಂದಿನ ಚಿತ್ರ" : "Previous image"

        );


        nextButton.setAttribute(

            "aria-label",

            kannada ? "ಮುಂದಿನ ಚಿತ್ರ" : "Next image"

        );


        closeGallery.setAttribute(

            "aria-label",

            kannada ? "ಗ್ಯಾಲರಿ ಮುಚ್ಚಿ" : "Close gallery"

        );


        closeLightbox.setAttribute(

            "aria-label",

            kannada ? "ಚಿತ್ರ ಮುಚ್ಚಿ" : "Close image"

        );


        previewPrev.setAttribute(

            "aria-label",

            kannada ? "ಹಿಂದಿನ ಚಿತ್ರ" : "Previous image"

        );


        previewNext.setAttribute(

            "aria-label",

            kannada ? "ಮುಂದಿನ ಚಿತ್ರ" : "Next image"

        );


        lightbox.setAttribute(

            "aria-label",

            kannada ? "ಚಿತ್ರ ವೀಕ್ಷಣೆ" : "Gallery image preview"

        );


        gallerySection.querySelectorAll(
            "[data-gallery-offset]"
        ).forEach(frame => {

            frame.setAttribute(

                "aria-label",

                kannada ? "ಚಿತ್ರ ವೀಕ್ಷಿಸಿ" : "View gallery image"

            );

        });


        galleryGrid.querySelectorAll(
            ".gallery-grid-item"
        ).forEach(item => {

            item.querySelector("img").alt =

                getImageAlt(Number(item.dataset.index));

        });


        if (lightbox.open) {

            previewImage.alt = getImageAlt(previewIndex);

        }


        updatePauseButton();

    }


    if (languageBtn) {

        languageBtn.addEventListener(

            "click",

            updateGalleryLanguage

        );

    }


    /* ================= PERFORMANCE OPTIMIZATION ================= */

    if ("IntersectionObserver" in window) {

        const galleryObserver = new IntersectionObserver(

            entries => {

                galleryVisible = entries[0].isIntersecting;

                startGallerySlider();

            },

            { threshold: 0.1 }

        );


        galleryObserver.observe(gallerySection);

    } else {

        galleryVisible = true;

    }


    document.addEventListener(

        "visibilitychange",

        startGallerySlider

    );


    reduceMotion.addEventListener("change", event => {

        if (event.matches) {

            playing = false;

        }

        updatePauseButton();

        startGallerySlider();

    });


    /* ================= INITIALIZE GALLERY ================= */

    showGallery(0);

    updateGalleryLanguage();

    startGallerySlider();

})();

/* ================= OUR GALLERY END ================= */


/* ================================================
   CLIENT TESTIMONIALS SLIDER
================================================ */

(() => {

    const testimonialSection =
        document.getElementById("clientTestimonials");

    if (!testimonialSection) return;


    /* ================= TESTIMONIAL DATA ================= */

    const testimonials = [

        {
            image: "images/gallery/gallery1.webp",

            name: {
                en: "Homeowner 01",
                kn: "ಗ್ರಾಹಕರು 01"
            },

            location: {
                en: "Residential Project",
                kn: "ವಸತಿ ನಿರ್ಮಾಣ ಯೋಜನೆ"
            },

            review: {
                en: "Client feedback will be added soon.",
                kn: "ಗ್ರಾಹಕರ ಅನಿಸಿಕೆಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುವುದು."
            },

            rating: 0
        },

        {
            image: "images/gallery/gallery2.webp",

            name: {
                en: "Homeowner 02",
                kn: "ಗ್ರಾಹಕರು 02"
            },

            location: {
                en: "Residential Project",
                kn: "ವಸತಿ ನಿರ್ಮಾಣ ಯೋಜನೆ"
            },

            review: {
                en: "Client feedback will be added soon.",
                kn: "ಗ್ರಾಹಕರ ಅನಿಸಿಕೆಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುವುದು."
            },

            rating: 0
        },

        {
            image: "images/gallery/gallery3.webp",

            name: {
                en: "Homeowner 03",
                kn: "ಗ್ರಾಹಕರು 03"
            },

            location: {
                en: "Residential Project",
                kn: "ವಸತಿ ನಿರ್ಮಾಣ ಯೋಜನೆ"
            },

            review: {
                en: "Client feedback will be added soon.",
                kn: "ಗ್ರಾಹಕರ ಅನಿಸಿಕೆಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುವುದು."
            },

            rating: 0
        },

        {
            image: "images/gallery/gallery4.webp",

            name: {
                en: "Homeowner 04",
                kn: "ಗ್ರಾಹಕರು 04"
            },

            location: {
                en: "Residential Project",
                kn: "ವಸತಿ ನಿರ್ಮಾಣ ಯೋಜನೆ"
            },

            review: {
                en: "Client feedback will be added soon.",
                kn: "ಗ್ರಾಹಕರ ಅನಿಸಿಕೆಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುವುದು."
            },

            rating: 0
        },

        {
            image: "images/gallery/gallery5.webp",

            name: {
                en: "Homeowner 05",
                kn: "ಗ್ರಾಹಕರು 05"
            },

            location: {
                en: "Residential Project",
                kn: "ವಸತಿ ನಿರ್ಮಾಣ ಯೋಜನೆ"
            },

            review: {
                en: "Client feedback will be added soon.",
                kn: "ಗ್ರಾಹಕರ ಅನಿಸಿಕೆಯನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಸೇರಿಸಲಾಗುವುದು."
            },

            rating: 0
        }

    ];


    /* ================= SELECT ELEMENTS ================= */

    const houseImage =
        document.getElementById("testimonialHouse");

    const reviewBox =
        document.getElementById("testimonialReview");

    const reviewMessage =
        document.getElementById("testimonialMessage");

    const clientName =
        document.getElementById("testimonialName");

    const clientLocation =
        document.getElementById("testimonialLocation");

    const starContainer =
        document.getElementById("testimonialStars");

    const currentCounter =
        document.getElementById("testimonialCurrent");

    const totalCounter =
        document.getElementById("testimonialTotal");

    const progressBar =
        document.getElementById("testimonialProgress");

    const prevButton =
        document.getElementById("testimonialPrev");

    const nextButton =
        document.getElementById("testimonialNext");


    /* ================= INITIAL VALUES ================= */

    let currentTestimonial = 0;

    const totalTestimonials = testimonials.length;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ================= FORMAT NUMBER ================= */

    function formatNumber(number) {

        return String(number).padStart(2, "0");

    }


    /* ================= UPDATE STAR RATING ================= */

    function updateStars(rating) {

        starContainer.replaceChildren();

        starContainer.hidden = !rating;

        if (!rating) {

            starContainer.setAttribute(
                "aria-hidden",
                "true"
            );

            return;

        }

        starContainer.removeAttribute("aria-hidden");

        starContainer.setAttribute("role", "img");

        starContainer.setAttribute(
            "aria-label",
            currentLanguage === "kn"
                ? `${rating} / 5 ನಕ್ಷತ್ರಗಳು`
                : `${rating} out of 5 stars`
        );

        for (let i = 1; i <= 5; i++) {

            const star = document.createElement("i");

            star.className =
                i <= rating
                    ? "fa-solid fa-star"
                    : "fa-regular fa-star";

            star.setAttribute("aria-hidden", "true");

            starContainer.appendChild(star);

        }

    }


    /* ================= SHOW TESTIMONIAL ================= */

    function showTestimonial(index, animate = true) {

        currentTestimonial =

            (index + totalTestimonials)

            % totalTestimonials;


        const testimonial =
            testimonials[currentTestimonial];


        const lang =
            currentLanguage === "kn" ? "kn" : "en";


        /* Update House Image */

        if (houseImage.getAttribute("src") !== testimonial.image) {

            houseImage.src = testimonial.image;

        }

        houseImage.alt =
            lang === "kn"
                ? "ವಸತಿ ನಿರ್ಮಾಣದ ಚಿತ್ರ"
                : "Residential construction image";


        /* Update Review Text */

        reviewMessage.textContent = testimonial.rating

            ? `“${testimonial.review[lang]}”`

            : testimonial.review[lang];


        /* Update Client Details */

        clientName.textContent =
            testimonial.name[lang];

        clientLocation.textContent =
            testimonial.location[lang];


        /* Update Rating */

        updateStars(testimonial.rating);


        /* Update Number Counter */

        currentCounter.textContent =
            formatNumber(currentTestimonial + 1);

        totalCounter.textContent =
            formatNumber(totalTestimonials);


        /* Update Progress Line */

        progressBar.style.width =

            `${((currentTestimonial + 1) /
                totalTestimonials) * 100}%`;


        /* Update Arrow Labels */

        prevButton.setAttribute(
            "aria-label",
            lang === "kn"
                ? "ಹಿಂದಿನ ಅನಿಸಿಕೆ"
                : "Previous testimonial"
        );

        nextButton.setAttribute(
            "aria-label",
            lang === "kn"
                ? "ಮುಂದಿನ ಅನಿಸಿಕೆ"
                : "Next testimonial"
        );


        /* Smooth Fade Animation */

        if (animate && !reduceMotion.matches) {

            houseImage.classList.remove(
                "testimonial-changing"
            );

            reviewBox.classList.remove(
                "testimonial-changing"
            );

            void houseImage.offsetWidth;

            void reviewBox.offsetWidth;

            houseImage.classList.add(
                "testimonial-changing"
            );

            reviewBox.classList.add(
                "testimonial-changing"
            );

        }

    }


    /* ================= PREVIOUS BUTTON ================= */

    prevButton.addEventListener("click", () => {

        showTestimonial(currentTestimonial - 1);

    });


    /* ================= NEXT BUTTON ================= */

    nextButton.addEventListener("click", () => {

        showTestimonial(currentTestimonial + 1);

    });


    /* ================= LANGUAGE SWITCH ================= */

    if (languageBtn) {

        languageBtn.addEventListener("click", () => {

            showTestimonial(
                currentTestimonial,
                false
            );

        });

    }


    /* ================= MOBILE SWIPE SUPPORT ================= */

    let touchStartX = 0;

    let touchStartY = 0;


    testimonialSection.addEventListener(

        "touchstart",

        event => {

            touchStartX =
                event.changedTouches[0].screenX;

            touchStartY =
                event.changedTouches[0].screenY;

        },

        { passive: true }

    );


    testimonialSection.addEventListener(

        "touchend",

        event => {

            const differenceX =

                touchStartX -

                event.changedTouches[0].screenX;


            const differenceY =

                touchStartY -

                event.changedTouches[0].screenY;


            if (

                Math.abs(differenceX) < 60 ||

                Math.abs(differenceX) <= Math.abs(differenceY)

            ) {

                return;

            }


            if (differenceX > 0) {

                showTestimonial(currentTestimonial + 1);

            } else {

                showTestimonial(currentTestimonial - 1);

            }

        },

        { passive: true }

    );


    /* ================= INITIALIZE TESTIMONIAL ================= */

    showTestimonial(0, false);

})();

/* ================= CLIENT TESTIMONIALS END ================= */


/* ================================================
   CONTACT & PROJECT ENQUIRY FUNCTIONALITY
================================================ */

(() => {

    const contactSection =
        document.getElementById("contact");

    const enquiryForm =
        document.getElementById("projectEnquiryForm");

    if (!contactSection || !enquiryForm) return;


    /* ================= CONTACT ELEMENTS ================= */

    const phoneElement =
        document.getElementById("contactPhone");

    const emailElement =
        document.getElementById("contactEmail");

    const addressElement =
        document.getElementById("contactAddress");

    const whatsappButton =
        document.getElementById("contactWhatsapp");

    const formStatus =
        document.getElementById("contactFormStatus");

    const phoneInput =
        document.getElementById("enquiryPhone");


    /* ================= WHATSAPP NUMBER ================= */

    function getWhatsappNumber() {

        return String(
            company.whatsappNumber || ""
        ).replace(/\D/g, "");

    }


    function isWhatsappConfigured() {

        return /^[1-9]\d{7,14}$/.test(
            getWhatsappNumber()
        );

    }


    /* ================= STATUS MESSAGE ================= */

    let currentStatus = null;


    function showStatus(en, kn, error = false) {

        currentStatus = {

            en: en,

            kn: kn,

            error: error

        };

        formStatus.textContent =

            currentLanguage === "kn"

                ? kn

                : en;

        formStatus.classList.toggle(

            "is-error",

            error

        );

    }


    function showUnavailable() {

        showStatus(

            "WhatsApp contact details will be updated soon.",

            "ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ನವೀಕರಿಸಲಾಗುವುದು.",

            true

        );

    }


    /* ================= UPDATE CONTACT DETAILS ================= */

    function updateContactDetails() {

        const lang =

            currentLanguage === "kn"

                ? "kn"

                : "en";


        /* Phone Number */

        phoneElement.textContent =

            company.phone ||

            (
                lang === "kn"

                    ? "ದೂರವಾಣಿ ಸಂಖ್ಯೆ"

                    : "Phone number"
            );


        if (company.phone) {

            phoneElement.href =
                `tel:${company.phone.replace(/[^\d+]/g, "")}`;

            phoneElement.removeAttribute(
                "aria-disabled"
            );

        }


        /* Email Address */

        emailElement.textContent =

            company.email ||

            (
                lang === "kn"

                    ? "ಇಮೇಲ್ ವಿಳಾಸ"

                    : "Email address"
            );


        if (company.email) {

            emailElement.href =
                `mailto:${company.email}`;

            emailElement.removeAttribute(
                "aria-disabled"
            );

        }


        /* Office Address */

        addressElement.textContent =

            company.address[lang] ||

            company.address.en ||

            (
                lang === "kn"

                    ? "ಕಚೇರಿಯ ವಿಳಾಸ"

                    : "Office address"
            );


        /* Translate Input Placeholders */

        contactSection.querySelectorAll(

            "[data-placeholder-en][data-placeholder-kn]"

        ).forEach(element => {

            element.placeholder =

                lang === "kn"

                    ? element.dataset.placeholderKn

                    : element.dataset.placeholderEn;

        });


        /* Clear Previous Validation Error */

        phoneInput.setCustomValidity("");


        /* Translate Status Message */

        if (currentStatus) {

            formStatus.textContent =
                currentStatus[lang];

        }

    }


    /* ================= OPEN WHATSAPP ================= */

    function openWhatsapp(message) {

        if (!isWhatsappConfigured()) {

            showUnavailable();

            return false;

        }


        const number = getWhatsappNumber();


        const whatsappURL =

            `https://wa.me/${number}?text=${encodeURIComponent(message)}`;


        const link = document.createElement("a");

        link.href = whatsappURL;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        document.body.appendChild(link);

        link.click();

        link.remove();


        return true;

    }


    /* ================= DIRECT WHATSAPP BUTTON ================= */

    whatsappButton.addEventListener("click", () => {

        const message =

            currentLanguage === "kn"

                ? "ನಮಸ್ಕಾರ ಅಭಿವೃದ್ದಿ ಕನ್‌ಸ್ಟ್ರಕ್ಷನ್ಸ್, ನನ್ನ ಮನೆಯ ನಿರ್ಮಾಣದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಪಡೆಯಲು ಬಯಸುತ್ತೇನೆ."

                : "Hello Abhivruddhi Constructions, I would like to enquire about residential construction services.";


        if (openWhatsapp(message)) {

            showStatus(

                "Please continue in WhatsApp to send your message.",

                "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ."

            );

        }

    });


    /* ================= PHONE VALIDATION ================= */

    phoneInput.addEventListener("input", () => {

        phoneInput.setCustomValidity("");

    });


    /* ================= PROJECT ENQUIRY SUBMIT ================= */

    enquiryForm.addEventListener("submit", event => {

        event.preventDefault();


        /* Check Form Fields */

        if (!enquiryForm.reportValidity()) {

            return;

        }


        const formData = new FormData(enquiryForm);


        const name =

            String(formData.get("name") || "").trim();


        const phone =

            String(formData.get("phone") || "").trim();


        const location =

            String(formData.get("location") || "").trim();


        const constructionType =

            String(formData.get("type") || "");


        const budget =

            String(formData.get("budget") || "");


        const requirements =

            String(formData.get("requirements") || "").trim();


        /* Validate Mobile Number */

        const cleanPhone = phone.replace(/[\s()-]/g, "");


        if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleanPhone)) {

            phoneInput.setCustomValidity(

                currentLanguage === "kn"

                    ? "ಸರಿಯಾದ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ."

                    : "Please enter a valid Indian mobile number."

            );

            phoneInput.reportValidity();

            return;

        }


        /* Validate Required Text Fields */

        if (!name || !location || !constructionType) {

            showStatus(

                "Please complete all required fields.",

                "ದಯವಿಟ್ಟು ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",

                true

            );

            return;

        }


        /* ================= CREATE WHATSAPP MESSAGE ================= */

        const message = [

            "*NEW PROJECT ENQUIRY*",

            "*ABHIVRUDDHI CONSTRUCTIONS*",

            "",

            `*Full Name:* ${name}`,

            `*Mobile Number:* ${phone}`,

            `*Project Location:* ${location}`,

            `*Construction Type:* ${constructionType}`,

            `*Estimated Budget:* ${budget || "Not specified"}`,

            `*Project Requirements:* ${requirements || "Not specified"}`,

            "",

            "I would like to discuss my residential construction project.",

            "",

            "Enquiry from Abhivruddhi Constructions Website."

        ].join("\n");


        /* ================= OPEN WHATSAPP ================= */

        const opened = openWhatsapp(message);


        if (opened) {

            showStatus(

                "Your enquiry is ready. Please review and send the message in WhatsApp.",

                "ನಿಮ್ಮ ವಿಚಾರಣೆ ಸಿದ್ಧವಾಗಿದೆ. ದಯವಿಟ್ಟು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ಕಳುಹಿಸಿ."

            );

        }


        /* Keep Form Data Until Customer Sends Message */

    });


    /* ================= LANGUAGE SWITCH ================= */

    if (languageBtn) {

        languageBtn.addEventListener(

            "click",

            updateContactDetails

        );

    }


    /* ================= INITIALIZE CONTACT SECTION ================= */

    updateContactDetails();

})();


/* ================= CONTACT & PROJECT ENQUIRY END ================= */


/* ================================================
   OUR OFFICE LOCATION - GOOGLE MAPS
================================================ */

(() => {

    const locationSection =
        document.getElementById("ourLocation");

    if (!locationSection) return;


    /* ================= ELEMENTS ================= */

    const officeMap =
        document.getElementById("officeGoogleMap");

    const officeAddress =
        document.getElementById("locationOfficeAddress");

    const directionsButton =
        document.getElementById("locationDirections");

    const mapCity =
        document.getElementById("locationMapCity");

    const demoNote =
        document.getElementById("locationDemoNote");


    /* ================= LOCATION SETTINGS ================= */

    const location = company.location;

    const encodedLocation =
        encodeURIComponent(location.mapQuery);


    /* ================= LOAD GOOGLE MAP ================= */

    const mapURL =

        "https://maps.google.com/maps?q=" +

        encodedLocation +

        "&z=" +

        location.zoom +

        "&output=embed";


    if (officeMap.getAttribute("src") !== mapURL) {

        officeMap.src = mapURL;

    }


    /* ================= GET DIRECTIONS ================= */

    directionsButton.href =

        "https://www.google.com/maps/dir/?api=1" +

        "&destination=" +

        encodedLocation;


    /* ================= UPDATE LANGUAGE ================= */

    function updateLocationLanguage() {

        const isKannada =
            currentLanguage === "kn";


        /* Office Address */

        officeAddress.textContent =

            isKannada

                ? (
                    company.address.kn ||

                    company.address.en ||

                    "ಮೈಸೂರು, ಕರ್ನಾಟಕ, ಭಾರತ"
                )

                : (
                    company.address.en ||

                    "Mysuru, Karnataka, India"
                );


        /* Map Label */

        mapCity.textContent =

            isKannada

                ? location.cityKn

                : location.cityEn;


        /* Demo Location Note */

        demoNote.hidden = !location.isDemo;


        /* Map Accessibility */

        officeMap.title =

            isKannada

                ? "ಕಚೇರಿಯ ಸ್ಥಳದ ನಕ್ಷೆ"

                : "Office location map";

    }


    /* ================= LANGUAGE SWITCH ================= */

    if (languageBtn) {

        languageBtn.addEventListener(

            "click",

            updateLocationLanguage

        );

    }


    /* ================= INITIALIZE ================= */

    updateLocationLanguage();

})();

/* ================= OUR OFFICE LOCATION END ================= */


/* ================================================
   PREMIUM FOOTER FUNCTIONALITY
================================================ */

(() => {

    const footer =
        document.getElementById("homeFooter");

    if (!footer) return;


    /* ================= PHONE ================= */

    const footerPhoneLink =
        document.getElementById("footerPhoneLink");

    const footerPhoneText =
        document.getElementById("footerPhoneText");


    if (company.phone) {

        footerPhoneLink.href =
            "tel:" + company.phone;

        footerPhoneLink.removeAttribute(
            "aria-disabled"
        );

    }


    /* ================= EMAIL ================= */

    const footerEmailLink =
        document.getElementById("footerEmailLink");

    const footerEmailText =
        document.getElementById("footerEmailText");


    if (company.email) {

        footerEmailLink.href =
            "mailto:" + company.email;

        footerEmailLink.removeAttribute(
            "aria-disabled"
        );

    }


    /* ================= ADDRESS ================= */

    const footerAddressText =
        document.getElementById("footerAddressText");


    /* ================= SOCIAL MEDIA ================= */

    footer.querySelectorAll("[data-social]")
        .forEach(link => {

            const platform =
                link.dataset.social;

            const url =
                company.social[platform];

            if (!url) return;

            link.href = url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.removeAttribute(
                "aria-disabled"
            );

        });


    /* ================= LANGUAGE UPDATE ================= */

    function updateFooterLanguage() {

        const isKannada =
            currentLanguage === "kn";


        /* Phone Number */

        footerPhoneText.textContent =

            company.phone ||

            (
                isKannada

                    ? "ದೂರವಾಣಿ ಸಂಖ್ಯೆ"

                    : "Phone number"
            );


        /* Email Address */

        footerEmailText.textContent =

            company.email ||

            (
                isKannada

                    ? "ಇಮೇಲ್ ವಿಳಾಸ"

                    : "Email address"
            );


        /* Office Address */

        footerAddressText.textContent =

            isKannada

                ? (
                    company.address.kn ||

                    company.address.en ||

                    "ಕಚೇರಿ ವಿಳಾಸ"
                )

                : (
                    company.address.en ||

                    "Office address"
                );

    }


    /* ================= LANGUAGE SWITCH ================= */

    if (languageBtn) {

        languageBtn.addEventListener(

            "click",

            updateFooterLanguage

        );

    }


    /* ================= INITIALIZE FOOTER ================= */

    updateFooterLanguage();

})();


/* ================= PREMIUM FOOTER END ================= */