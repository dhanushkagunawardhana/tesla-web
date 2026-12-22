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
    setupSpecsSection(data.models);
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

  setupTabs(features, tabs, showCoreFeaturesPanelData);
}

function showCoreFeaturesPanelData(feature) {
  const description = document.querySelector("#feature-description");

  description.textContent = feature.description;
  setImageAndTitle("feature", feature);
}

// Specs Section Rendering
function setupSpecsSection(models) {
  const tabs = document.querySelector("#model-tabs");

  setupTabs(models, tabs, showModelSpecs);
}

function showModelSpecs(model) {
  const stats = document.querySelector("#model-stats");
  const statTemplate = document.querySelector("#stat-template");

  setImageAndTitle("model", model);

  stats.replaceChildren();

  for (const stat of model.stats) {
    const pair = statTemplate.content.cloneNode(true);
    const value = pair.querySelector("strong");
    const label = pair.querySelector("span");

    value.textContent = stat.value;
    label.textContent = stat.label;

    stats.append(pair);
  }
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

function setupTabs(items, tabs, callback) {
  const tabTemplate = document.querySelector("#tab-template");
  const tabButton = tabTemplate.content.firstElementChild;

  for (const item of items) {
    const tab = tabButton.cloneNode(true);

    tab.textContent = item.tab;

    tab.addEventListener("click", () => {
      setActiveButton(tabs, tab);

      // Generic callback function
      callback(item);
    });

    tabs.append(tab);
  }

  // By default, select the first dot
  const firstTab = tabs.firstElementChild;
  firstTab.click();
}
// \* -- Reusable Utility Functions --- *\

// Boostrapper
loadPage();
