// Fetching the data to the web page
async function loadPage() {
  try {
    const response = await fetch("./assets/data.json");

    if (!response.ok) {
      throw new Error("Cloud not load data.json");
    }

    // Parsing JSON
    const data = await response.json();

    setupHeroSection(data.hero);
    setupCoreFeaturesSection(data.features);
  } catch (error) {
    console.error(error);
  }
}

// Hero Section Rendering
function setupHeroSection(hero) {
  const dots = document.querySelector("#hero-dots");
  const dotTemplate = document.querySelector("#dot-template");
  const dotButton = dotTemplate.content.firstElementChild;

  const subtitle = document.querySelector("#hero-subtitle");
  subtitle.textContent = hero.subtitle;

  for (const slide of hero.slides) {
    const dot = dotButton.cloneNode(true);

    dot.addEventListener("click", () => {
      setActiveButton(dots, dot);
      setImageAndTitle("hero", slide);
    });

    dots.append(dot);
  }

  // By default, select the first dot
  const firstDot = dots.firstElementChild;
  firstDot.click();
}

// Core Features Rendering
function setupCoreFeaturesSection(features) {
  const tabs = document.querySelector("#feature-tabs");
  const tabTemplate = document.querySelector("#tab-template");
  const tabButton = tabTemplate.content.firstElementChild;

  const description = document.querySelector("#feature-description");

  for (const feature of features) {
    const tab = tabButton.cloneNode(true);

    tab.textContent = feature.tab;

    tab.addEventListener("click", () => {
      setActiveButton(tabs, tab);
      setImageAndTitle("feature", feature);
      description.textContent = feature.description;
    });

    tabs.append(tab);
  }

  // By default, select the first dot
  const firstDot = tabs.firstElementChild;
  firstDot.click();
}

// /* -- Reusable Utility Functions --- *\
function setActiveButton(group, selectedButton) {
  for (const button of group.children) {
    button.classList.toggle("active", button === selectedButton);
  }
}

function setImageAndTitle(prefix, item) {
  const image = document.querySelector(`#${prefix}-image`);
  const title = document.querySelector(`#${prefix}-title`);

  image.src = item.image;
  image.alt = item.alt;
  title.textContent = item.title;
}
// \* -- Reusable Utility Functions --- *\

// Boostrapper
loadPage();
