"use strict";

// ---- Hlavicka: kompaktni + svetla po scrollu --------------------------------

const header = document.querySelector("[data-header]");

function updateHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// ---- Plynule kotvy (respektuje prefers-reduced-motion) ----------------------

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  });
});

// ---- Formular zajmu o pilot ---------------------------------------------------
// Staticky web bez backendu: formular sestavi predvyplneny e-mail (mailto) přes JS —
// na rozdil od <form action="mailto:"> to funguje spolehlive ve vsech prohlizecich.
// Az bude backend/formularova sluzba, staci vymenit submitLead().

const form = document.getElementById("pilot-form");
const statusBox = form?.querySelector(".form-status");
const CONTACT = "pilot@spojka.cz";

function setStatus(message, isError) {
  if (!statusBox) return;
  statusBox.textContent = message;
  statusBox.classList.toggle("is-error", Boolean(isError));
}

function markValidity(input, isValid) {
  input.setAttribute("aria-invalid", isValid ? "false" : "true");
  input.closest("label")?.classList.toggle("field-error", !isValid);
}

function submitLead(data) {
  const subject = `Zájem o pilot SPOJKA — ${data.firma}`;
  const body = [
    `Firma: ${data.firma}`,
    `E-mail: ${data.email}`,
    `Počet vozidel: ${data.vozidel}`,
    "",
    "Odesláno z pilotní stránky SPOJKA.",
  ].join("\n");
  window.location.href =
    `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  // Honeypot: skryte pole vyplnuji jen boti — tise "uspejeme" a nic neposilame.
  if (form.elements.web.value) {
    setStatus("Děkujeme, ozveme se.");
    return;
  }

  const firma = form.elements.firma;
  const email = form.elements.email;
  const firmaOk = firma.value.trim().length >= 2;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());

  markValidity(firma, firmaOk);
  markValidity(email, emailOk);

  if (!firmaOk || !emailOk) {
    setStatus(!firmaOk ? "Doplňte prosím název firmy." : "Zkontrolujte prosím formát e-mailu.", true);
    (!firmaOk ? firma : email).focus();
    return;
  }

  submitLead({
    firma: firma.value.trim(),
    email: email.value.trim(),
    vozidel: form.elements.vozidel.value,
  });
  setStatus(`Otevírám váš e-mailový klient… Pokud se nic nestalo, napište přímo na ${CONTACT}.`);
});
