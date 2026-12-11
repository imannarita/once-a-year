const hamburger = document.querySelector(".hamburger");
const navbar = document.querySelector("#navbar");

// Apertura e chiusura del menu

function toggleMenu() {
    const isOpen = hamburger.classList.toggle("active");

    navbar.classList.toggle("active", isOpen);

    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Chiudi menu" : "Apri menu"
    );
}

hamburger.addEventListener("click", toggleMenu);

// Chiusura del menu quando si seleziona un link

navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        if (hamburger.classList.contains("active")) {
            toggleMenu();
        }
    });
});

// Chiusura con il tasto Escape

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        hamburger.classList.contains("active")
    ) {
        toggleMenu();
        hamburger.focus();
    }
});

// Chiude il menu se si ritorna alla versione desktop.

const mobileViewport = window.matchMedia("(max-width: 760px)");

mobileViewport.addEventListener("change", event => {
    if (!event.matches && hamburger.classList.contains("active")) {
        toggleMenu();
    }
});

/* =================================
   HERO CAROUSEL
================================= */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dot");
const prevButton = document.querySelector(".hero-arrow.prev");
const nextButton = document.querySelector(".hero-arrow.next");
const pauseButton = document.querySelector(".hero-pause");

if (slides.length > 0 && slides.length === dots.length && prevButton && nextButton && pauseButton) {
    let currentSlide = 0;
    let carouselInterval = null;
    let isPaused = false;

    /* Mostra immagine */

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
            dot.removeAttribute("aria-current");
        });

        slides[currentSlide].classList.add("active");

        dots[currentSlide].classList.add("active");
        dots[currentSlide].setAttribute("aria-current", "true");
    }

    /* Immagine successiva */

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    /* Immagine precedente */

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    /* Riproduzione automatica */

    function startCarousel() {

        clearInterval(carouselInterval);

        if (!isPaused && !document.hidden) {
            carouselInterval = setInterval(nextSlide, 6000);
        }
    }

    /* Navigazione con le frecce */

    nextButton.addEventListener("click", () => {
        nextSlide();
        startCarousel();
    });

    prevButton.addEventListener("click", () => {
        prevSlide();
        startCarousel();
    });

    /* Navigazione con gli indicatori */

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {
            showSlide(index);
            startCarousel();
        });

    });

    /* Pausa e riproduzione */

    function updatePauseButton() {

        const icon = pauseButton.querySelector("i");

        if (isPaused) {
            icon.className = "bi bi-play-fill";
        } else {
            icon.className = "bi bi-pause-fill";
        }

        pauseButton.setAttribute(
            "aria-label",
            isPaused
                ? "Avvia il carosello"
                : "Metti in pausa il carosello"
        );
    }

    pauseButton.addEventListener("click", () => {

        isPaused = !isPaused;

        updatePauseButton();
        startCarousel();

    });

    /* Preferenze di accessibilità */

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        isPaused = true;
    }

    // Evita di cambiare fotografia quando la scheda non è visibile.

    document.addEventListener("visibilitychange", startCarousel);

    /* Avvio del carosello */

    updatePauseButton();
    startCarousel();
}

/* CHRISTMAS COUNTDOWN */

if (document.getElementById("days") && document.getElementById("hours") &&
    document.getElementById("minutes") && document.getElementById("seconds")) {
    function updateCountdown() {

        const now = new Date();

        let christmas = new Date(now.getFullYear(), 11, 25);

        // Dopo il 25 dicembre, passa al Natale successivo

        if (now >= new Date(now.getFullYear(), 11, 26)) {
            christmas = new Date(now.getFullYear() + 1, 11, 25);
        }

        const distance = Math.max(0, christmas - now);

        const days = Math.floor(distance / 86400000);

        const hours = Math.floor(
            (distance % 86400000) / 3600000
        );

        const minutes = Math.floor(
            (distance % 3600000) / 60000
        );

        const seconds = Math.floor(
            (distance % 60000) / 1000
        );

        document.getElementById("days").textContent =
            String(days).padStart(2, "0");

        document.getElementById("hours").textContent =
            String(hours).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(seconds).padStart(2, "0");
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);
}

/* CHRISTMAS MARQUEE */

const marquee = document.querySelector(".marquee");
const marqueeToggle = document.querySelector(".marquee-toggle");

if (marquee && marqueeToggle) {
    marqueeToggle.addEventListener("click", () => {
        const paused = marquee.classList.toggle("is-paused");
        const icon = marqueeToggle.querySelector("i");

        if (paused) {
            icon.className = "bi bi-play-fill";
        } else {
            icon.className = "bi bi-pause-fill";
        }
        marqueeToggle.setAttribute(
            "aria-label",
            paused ? "Avvia la fascia animata" : "Metti in pausa la fascia animata"
        );
    });
}
