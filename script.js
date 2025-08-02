// please Wait for the entire HTML document to be loaded before running the script
document.addEventListener("DOMContentLoaded", function () {
  // --- Loader Animation ---
  // This function handles the entire loading screen sequence.

  function setupLoader() {
    const loaderWrapper = document.querySelector(".loader-wrapper");
    const percentageElement = document.getElementById("loader-percentage");
    const finalMessage = document.getElementById("loader-final-message");
    const loaderMain = document.getElementById("loader-main");

    let currentPercent = 0;
    const totalDuration = 2500; //this is for percentage counter timing
    const intervalTime = totalDuration / 100;

    // This  updates the percentage counter
    let counterInterval = setInterval(() => {
      if (currentPercent < 100) {
        currentPercent++;
        percentageElement.textContent = `[${currentPercent}%]`;
      } else {
        // When it hits 100%, stop the counter and show the final message
        clearInterval(counterInterval);
        loaderMain.style.display = "none";
        finalMessage.style.display = "block";
      }
    }, intervalTime);

    // After everything is done, fade out the loader screen
    window.addEventListener("load", () => {
      setTimeout(() => {
        loaderWrapper.classList.add("loader-hidden");
      }, totalDuration + 1000);
    });
  }

  // --- Hero Section Typing Effect ---
  // This function creates the typing animation in the hero section.

  function setupHeroTyping() {
    const heroTitleElement = document.getElementById("hero-title");
    const textToType = "Capture. Create. Inspire.";
    let charIndex = 0;

    function type() {
      if (heroTitleElement && charIndex < textToType.length) {
        heroTitleElement.innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(type, 150);
      }
    }

    setTimeout(type, 3500);
  }

  // --- Hero Section Hover Effect ---
  // Shows a subtitle when hovering over the main title.
  function setupHeroHover() {
    const heroTitle = document.getElementById("hero-title");
    const heroSubtitle = document.getElementById("hero-hover-text");

    if (heroTitle && heroSubtitle) {
      heroTitle.addEventListener("mouseenter", () => {
        heroSubtitle.classList.add("visible");
      });
      heroTitle.addEventListener("mouseleave", () => {
        heroSubtitle.classList.remove("visible");
      });
    }
  }

  // --- "About Me" Photo Follow Effect ---
  // This makes the circular photo appear and follow the cursor on hover.

  function setupAboutMeEffect() {
    const aboutMeMember = document.querySelector(".about-me-member");
    const photoContainer = document.querySelector(".about-me-photo-container");

    if (aboutMeMember && photoContainer) {
      aboutMeMember.addEventListener("mouseenter", () => {
        photoContainer.style.opacity = "1";
        photoContainer.style.transform = "scale(1)";
      });

      // Hide the photo when the mouse leaves
      aboutMeMember.addEventListener("mouseleave", () => {
        photoContainer.style.opacity = "0";
        photoContainer.style.transform = "scale(0.5)";
      });

      // Update the photo's position to follow the cursor
      document.addEventListener("mousemove", (e) => {
        photoContainer.style.left = `${e.clientX + 15}px`;
        photoContainer.style.top = `${e.clientY + 15}px`;
      });
    }
  }

  // --- Background Spotlight Effect ---
  // This updates the CSS variables to move the background spotlight.

  function setupSpotlightEffect() {
    document.addEventListener("mousemove", (e) => {
      document.body.style.setProperty("--mouse-x", e.clientX + "px");
      document.body.style.setProperty("--mouse-y", e.clientY + "px");
    });
  }

  // --- Initialize all functions ---
  setupLoader();
  setupHeroTyping();
  setupHeroHover();
  setupAboutMeEffect();
  setupSpotlightEffect();
});
