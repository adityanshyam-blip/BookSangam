const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const form = document.querySelector("#bookingForm");
const heroInner = document.querySelector(".hero-inner");
if (form && heroInner) heroInner.appendChild(form);
const status = document.querySelector("#form-status");
const year = document.querySelector("#year");
const dateInput = document.querySelector("#booking-date");

if (year) year.textContent = String(new Date().getFullYear());

if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav?.classList.toggle("is-open", !isOpen);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim().replace(/\s+/g, " ");
  const guests = Number(data.get("guests"));
  const date = String(data.get("date") || "");
  const time = String(data.get("time") || "");

  if (name.length < 2 || name.length > 60 || !Number.isInteger(guests) || guests < 1 || guests > 10) {
    if (status) status.textContent = "Please check your name and guest count (1–10).";
    return;
  }

  const message = [
    "Hello BookSangam,",
    "",
    "I'd like to plan a booking.",
    "Experience: " + String(data.get("experience")),
    "Date: " + date,
    "Preferred time: " + time,
    "Guests: " + guests,
    "Name: " + name
  ].join("\n");

  const whatsappUrl = "https://wa.me/919555430092?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (status) status.textContent = "Your request is ready. Review it and press Send in WhatsApp.";
});
