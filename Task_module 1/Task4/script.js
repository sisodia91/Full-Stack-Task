"use strict";

/* ================= DOM ELEMENTS ================= */

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

const registerButtons =
    document.querySelectorAll(".register-btn");

const registrationDialog =
    document.getElementById("registration-dialog");

const closeDialogButton =
    document.getElementById("close-dialog");

const registrationForm =
    document.getElementById("registration-form");

const successMessage =
    document.getElementById("success-message");


/* ================= MOBILE NAVIGATION ================= */

function setMenuState(isOpen) {

    navLinks.classList.toggle("open", isOpen);

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );
}

menuToggle.addEventListener("click", () => {

    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    setMenuState(!isOpen);

});


/* Close mobile menu when a link is clicked */

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        setMenuState(false);

    });

});


/* Close mobile menu when clicking outside */

document.addEventListener("click", (event) => {

    const clickedInsideMenu =
        navLinks.contains(event.target);

    const clickedMenuButton =
        menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        setMenuState(false);

    }

});


/* Close mobile menu using Escape key */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
    ) {

        setMenuState(false);

        menuToggle.focus();

    }

});


/* Reset menu when returning to desktop */

const desktopMediaQuery =
    window.matchMedia("(min-width: 1024px)");

desktopMediaQuery.addEventListener("change", (event) => {

    if (event.matches) {

        setMenuState(false);

    }

});


/* ================= REGISTRATION POPUP ================= */

let lastRegisterButton = null;

registerButtons.forEach((button) => {

    button.addEventListener("click", () => {

        lastRegisterButton = button;

        setMenuState(false);

        registrationForm.reset();

        registrationForm.hidden = false;

        successMessage.hidden = true;

        successMessage.textContent = "";

        registrationDialog.showModal();

        document.getElementById("name").focus();

    });

});


/* Close popup */

closeDialogButton.addEventListener("click", () => {

    registrationDialog.close();

});


/* Restore keyboard focus after closing popup */

registrationDialog.addEventListener("close", () => {

    if (
        lastRegisterButton &&
        lastRegisterButton.getClientRects().length
    ) {

        lastRegisterButton.focus();

    } else {

        menuToggle.focus();

    }

});


/* Close popup when clicking the backdrop */

registrationDialog.addEventListener("click", (event) => {

    if (event.target !== registrationDialog) {

        return;

    }

    const rect =
        registrationDialog.getBoundingClientRect();

    const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (clickedOutside) {

        registrationDialog.close();

    }

});


/* ================= FORM SUBMISSION ================= */

registrationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const nameInput = document.getElementById("name");

    const name = nameInput.value.trim();

    if (!name) {

        nameInput.setCustomValidity(
            "Please enter your full name."
        );

        nameInput.reportValidity();

        return;

    }

    nameInput.setCustomValidity("");

    if (!registrationForm.checkValidity()) {

        registrationForm.reportValidity();

        return;

    }

    registrationForm.hidden = true;

    successMessage.hidden = false;

    successMessage.textContent =
        `✔ Thank you, ${name}! Your demo registration ` +
        `has been completed successfully. ` +
        `No information has been sent to a server.`;

    successMessage.setAttribute("tabindex", "-1");

    successMessage.focus();

    registrationForm.reset();

});


/* Clear custom validation while typing */

document.getElementById("name")
    .addEventListener("input", (event) => {

        event.target.setCustomValidity("");

    });