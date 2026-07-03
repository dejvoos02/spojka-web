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
// Rezimy odeslani:
//  1) data-endpoint na <form> je vyplneny (Formspree/Web3Forms URL) → POST JSON,
//  2) endpoint prazdny nebo POST selze → fallback: predvyplneny e-mail (mailto).
// Zadna data se neukladaji na tomto webu ani na Vercelu.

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

function submitViaMailto(data) {
  const subject = `Zájem o zkušební provoz SPOJKA — ${data.firma}`;
  const body = [
    `Firma: ${data.firma}`,
    `E-mail: ${data.email}`,
    `Obor: ${data.obor}`,
    "",
    "Mám zájem o 14denní zkušební provoz zdarma.",
    "Odesláno z webu SPOJKA.",
  ].join("\n");
  window.location.href =
    `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setStatus(`Otevírám váš e-mailový klient… Pokud se nic nestalo, napište přímo na ${CONTACT}.`);
}

async function submitLead(data, button) {
  const endpoint = form.dataset.endpoint?.trim();
  if (!endpoint) {
    submitViaMailto(data);
    return;
  }

  button.disabled = true;
  setStatus("Odesílám…");
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        firma: data.firma,
        email: data.email,
        obor: data.obor,
        subject: `Zájem o zkušební provoz SPOJKA — ${data.firma}`,
      }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    form.reset();
    setStatus("Díky! Ozveme se zpravidla do dvou pracovních dnů.");
  } catch {
    // Sluzba nedostupna → degradace na mailto, zadny lead se nesmi ztratit.
    submitViaMailto(data);
  } finally {
    button.disabled = false;
  }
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

  submitLead(
    {
      firma: firma.value.trim(),
      email: email.value.trim(),
      obor: form.elements.obor.value,
    },
    form.querySelector("button[type=submit]")
  );
});
