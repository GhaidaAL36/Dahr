let currentLang = "en";
let currentEra = null;

const contentContainer = document.querySelector(".content-container");
loadCardsContent(currentLang);

document.getElementById("change-language").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.getElementById("change-language").textContent =
    currentLang.toUpperCase();

  if (currentLang === "ar") {
    document.body.classList.add("rtl");
  } else {
    document.body.classList.remove("rtl");
  }

  loadCardsContent(currentLang);

  if (currentEra) {
    loadContent(currentEra, currentLang);
  }
  loadSiteDescription(currentLang);
});

document.addEventListener("DOMContentLoaded", () => {
  loadCardsContent(currentLang);
  loadSiteDescription(currentLang);
});

async function loadSiteDescription(lang = "en") {
  try {
    const response = await fetch(`content_${lang}.json`);
    if (!response.ok) throw new Error("Failed to load JSON");
    const data = await response.json();
    const desc = data.description || "";
    document.getElementById("site-description").textContent = desc;
  } catch (error) {
    console.error(error);
  }
}

async function loadCardsContent(lang = "en") {
  try {
    const response = await fetch(`cardsContent_${lang}.json`);
    if (!response.ok) throw new Error("Failed to load cards content");
    const cardsData = await response.json();

    const cardsContainer = document.querySelector(".cards");
    cardsContainer.innerHTML = "";

    for (const era in cardsData) {
      const card = document.createElement("div");
      card.classList.add("era-card");
      card.dataset.selection = era;

      card.innerHTML = `
        <img class="era-img" src="assets/${cardsData[era].image}.png" alt="${cardsData[era].title}" />
        <h3>${cardsData[era].title}</h3>
        <p>${cardsData[era].desc}</p>
      `;

      cardsContainer.appendChild(card);
    }

    attachEraCardListeners();
  } catch (error) {
    console.error(error);
  }
}

function attachEraCardListeners() {
  const allEras = document.querySelectorAll(".era-card");
  allEras.forEach((card) => {
    card.addEventListener("click", () => {
      currentEra = card.dataset.selection;
      loadContent(currentEra, currentLang);
    });
  });
}

async function loadContent(era, lang = "en") {
  try {
    const response = await fetch(`content_${lang}.json`);
    if (!response.ok) throw new Error("Failed to load JSON");
    const allContent = await response.json();
    const data = allContent[era];
    if (!data)
      throw new Error(`Content for era "${era}" not found in ${lang} file`);
    fillContent(data);
    changeTheme(era);
  } catch (error) {
    console.error(error);
  }
}

function fillContent(data) {
  contentContainer.querySelector(".title h4").textContent =
    data.titleSection.subtitle;
  contentContainer.querySelector(".title h1").textContent =
    data.titleSection.title;

  const heroImg = contentContainer.querySelector(".hero-section img");
  heroImg.src = data.heroSection.image;
  heroImg.alt = data.heroSection.imageAlt;
  contentContainer.querySelector(".hero-section h1").textContent =
    data.heroSection.heading;
  contentContainer.querySelector(".hero-section h3").textContent =
    data.heroSection.description;

  const cards = contentContainer.querySelectorAll(".content-cards .card");
  data.cards.forEach((cardData, index) => {
    if (cards[index]) {
      const card = cards[index];
      const img = card.querySelector("img");
      img.src = cardData.image;
      img.alt = cardData.imageAlt;
      card.querySelector("h1").textContent = cardData.title;
      card.querySelector("h3").textContent = cardData.description;
    }
  });

  const event = contentContainer.querySelector(".event-container .event");
  const eventImg = event.querySelector("img");
  eventImg.src = data.event.image;
  eventImg.alt = data.event.imageAlt;
  event.querySelector(".info h1").textContent = data.event.title;
  event.querySelector(".info h5").textContent = data.event.description;

  contentContainer.classList.add("show");
}

function changeTheme(era) {
  document.body.classList.remove(
    "Cambrian-theme",
    "Devonian-theme",
    "Permian-theme",
    "Triassic-theme",
    "Jurassic-theme",
    "Cretaceous-theme"
  );
  document.body.classList.add(`${era}-theme`);
  contentContainer.classList.add("show");
}

document.querySelector(".logo").addEventListener("click", () => {
  document.body.classList.remove(
    "Cambrian-theme",
    "Devonian-theme",
    "Permian-theme",
    "Triassic-theme",
    "Jurassic-theme",
    "Cretaceous-theme"
  );
  contentContainer.classList.remove("show");
});
