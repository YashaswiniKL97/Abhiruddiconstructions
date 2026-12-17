const company = {
    phone: "",
    email: "",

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
        en: "OFFICES.",
        kn: "ಕಚೇರಿಗಳನ್ನು"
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