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
  } catch (error) {
    console.error(error);
  }
}

// Hero Section Rendering
function setupHeroSection(hero) {
  const dots = document.querySelector("#hero-dots");
  const dotTemplate = document.querySelector("#dot-template");
  const dotButton = dotTemplate.content.firstElementChild;

  const image = document.querySelector("#hero-image");
  const title = document.querySelector("#hero-title");
  const subtitle = document.querySelector("#hero-subtitle");

  subtitle.textContent = hero.subtitle;

  for (const slide of hero.slides) {
    const dot = dotButton.cloneNode(true);

    dot.addEventListener("click", () => {
      setActiveButton(dots, dot);

      image.src = slide.image;
      image.alt = slide.alt;
      title.textContent = slide.title;
    });

    dots.append(dot);
  }

  // By default, select the first dot
  const firstDot = dots.firstElementChild;
  firstDot.click();
}

// /* -- Reusable Utility Functions --- *\
function setActiveButton(group, selectedButton) {
  for (const button of group.children) {
    button.classList.toggle("active", button === selectedButton);
  }
}

// \* -- Reusable Utility Functions --- *\

// Boostrapper
loadPage();
