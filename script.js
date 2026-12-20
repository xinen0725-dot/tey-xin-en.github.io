
document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#navigation");

    if (toggle && nav) {

        toggle.addEventListener("click", function () {
            const isOpen = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    const themeToggle = document.getElementById("themeToggle");

    function updateThemeButton() {
        if (!themeToggle) return;

        const isDark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDark ? "☀" : "☾";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const newTheme = document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

            localStorage.setItem("portfolio-theme", newTheme);

            updateThemeButton();
        });
    }


    const typingText = document.getElementById("typingText");

    if (typingText) {

        const roles = [
            "Digital Business Student",
            "Aspiring Digital Marketer",
            "Web Development Enthusiast",
            "Data Analytics Learner"
        ];

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                typingText.textContent =
                    currentRole.substring(0, characterIndex + 1);

                characterIndex++;

                if (characterIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1500);
                    return;
                }

            } else {

                typingText.textContent =
                    currentRole.substring(0, characterIndex - 1);

                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(typeEffect, deleting ? 45 : 90);
        }

        typeEffect();
    }


    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }

    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const imageModal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");

    const closeModal = document.querySelector(".close-modal");
    const previousButton = document.querySelector(".gallery-prev");
    const nextButton = document.querySelector(".gallery-next");

    let currentImageIndex = 0;

    function showGalleryImage(index) {

        if (!galleryItems.length) return;

        currentImageIndex =
            (index + galleryItems.length) % galleryItems.length;

        const selectedImage =
            galleryItems[currentImageIndex].querySelector("img");

        if (!selectedImage) return;

        modalImage.src = selectedImage.src;
        modalImage.alt = selectedImage.alt;

        if (modalCaption) {
            modalCaption.textContent =
                selectedImage.alt || "Project screenshot";
        }
    }

    function openGallery(index) {

        if (!imageModal || !modalImage) return;

        showGalleryImage(index);

        imageModal.classList.add("open");
        imageModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("gallery-open");

        if (closeModal) {
            closeModal.focus();
        }
    }

    function closeGallery() {

        if (!imageModal) return;

        imageModal.classList.remove("open");
        imageModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("gallery-open");

        if (modalImage) {
            modalImage.src = "";
        }
    }

    function showPreviousImage() {
        showGalleryImage(currentImageIndex - 1);
    }

    function showNextImage() {
        showGalleryImage(currentImageIndex + 1);
    }

    galleryItems.forEach(function (item, index) {

        item.addEventListener("click", function () {
            openGallery(index);
        });

    });

    if (closeModal) {
        closeModal.addEventListener("click", closeGallery);
    }

    if (previousButton) {
        previousButton.addEventListener("click", showPreviousImage);
    }

    if (nextButton) {
        nextButton.addEventListener("click", showNextImage);
    }

    if (imageModal) {

        imageModal.addEventListener("click", function (event) {

            if (event.target === imageModal) {
                closeGallery();
            }

        });

    }

    const hfLaunch = document.querySelector(".healthfitness-launch");
    const hfModal = document.querySelector("#healthfitnessModal");
    const hfClose = document.querySelector(".hf-close");

    function closeHealthFitnessPreview() {

        if (!hfModal) return;

        hfModal.classList.remove("open");
        hfModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("preview-open");

        if (hfLaunch) {
            hfLaunch.focus();
        }
    }

    if (hfLaunch && hfModal && hfClose) {

        hfLaunch.addEventListener("click", function () {

            hfModal.classList.add("open");
            hfModal.setAttribute("aria-hidden", "false");

            document.body.classList.add("preview-open");

            hfClose.focus();
        });

        hfClose.addEventListener(
            "click",
            closeHealthFitnessPreview
        );

        hfModal.addEventListener("click", function (event) {

            if (event.target === hfModal) {
                closeHealthFitnessPreview();
            }

        });
    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (imageModal && imageModal.classList.contains("open")) {
                closeGallery();
            }

            if (hfModal && hfModal.classList.contains("open")) {
                closeHealthFitnessPreview();
            }
        }

        if (imageModal && imageModal.classList.contains("open")) {

            if (event.key === "ArrowLeft") {
                showPreviousImage();
            }

            if (event.key === "ArrowRight") {
                showNextImage();
            }
        }

    });

});



.experience-card .section-heading {
    text-align: left;
    margin-bottom: 30px;
}

.experience-card .section-heading p:last-child {
    max-width: 700px;
}


.experience-section {
    padding: 90px 0;
}

.experience-card {
    max-width: 950px;
    margin: 35px auto 0;
    padding: 35px;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 22px;
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.05);
}

.experience-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    flex-wrap: wrap;
}

.experience-tag {
    color: var(--teal);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.experience-header h3 {
    margin: 10px 0 5px;
    font-size: 25px;
}

.experience-header h4,
.experience-details h4 {
    color: var(--teal);
}

.experience-period {
    color: var(--muted);
    font-size: 13px;
}

.experience-intro {
    color: var(--muted);
    line-height: 1.8;
    margin: 22px 0;
}

.experience-details {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
}

.experience-details h4 {
    margin-bottom: 10px;
}

.experience-details ul {
    padding-left: 20px;
    color: var(--muted);
    line-height: 1.9;
}

.experience-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 25px;
}

.experience-skills span {
    padding: 8px 13px;
    border-radius: 20px;
    background: var(--soft);
    color: var(--teal);
    font-size: 12px;
    font-weight: 600;
}

@media (max-width: 650px) {
    .experience-card {
        padding: 23px;
    }

    .experience-details {
        grid-template-columns: 1fr;
    }

    .experience-header h3 {
        font-size: 21px;
    }
}

