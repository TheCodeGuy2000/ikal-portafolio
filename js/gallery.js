function renderGallery(gallery) {
  if (!gallery || gallery.length === 0) {
    return "";
  }

  return `
    <section class="detail-gallery">

      <div class="section-header">

        <span class="section-badge">
          05 / Galería del proyecto
        </span>

        <h2>
          Una mirada al
          <span>resultado.</span>
        </h2>

        <p>
          Explora las interfaces y funcionalidades
          que dan vida al sistema.
        </p>

      </div>

      <div class="gallery-viewport">

        <div class="gallery-track">

          ${gallery
            .map(
              (item) => `
            <figure class="gallery-slide">
              <img
                src="${item.image}"
                alt="${item.alt}"
                loading="lazy"
              />
            </figure>
          `,
            )
            .join("")}

        </div>

            <button
            type="button"
            id="gallery-prev"
            class="gallery-button gallery-prev"
            aria-label="Imagen anterior"
          >
            ←
          </button>

          <button
            type="button"
            id="gallery-next"
            class="gallery-button gallery-next"
            aria-label="Imagen siguiente"
          >
            →
          </button>

      </div>

      <div class="gallery-toolbar">

        <div class="gallery-info" aria-live="polite">
          <h3 id="gallery-title"></h3>
          <p id="gallery-description"></p>
        </div>

        <div class="gallery-controls">

          <span id="gallery-counter"></span>

        </div>

      </div>

      <div class="gallery-thumbnails">

        ${gallery
          .map(
            (item, index) => `
          <button
            type="button"
            class="gallery-thumbnail"
            data-index="${index}"
            aria-label="Mostrar ${item.title}"
            aria-pressed="false"
          >
            <img
              src="${item.image}"
              alt=""
              loading="lazy"
            />
          </button>
        `,
          )
          .join("")}

      </div>

    </section>
  `;
}

// Inicializar el dinamismo del carrusell
function initGallery(gallery) {
  if (!gallery || gallery.length === 0) {
    return;
  }

  const track = document.querySelector(".gallery-track");

  const prevButton = document.getElementById("gallery-prev");
  const nextButton = document.getElementById("gallery-next");

  const title = document.getElementById("gallery-title");
  const description = document.getElementById("gallery-description");
  const counter = document.getElementById("gallery-counter");

  const thumbnails = document.querySelectorAll(".gallery-thumbnail");
  const slides = document.querySelectorAll(".gallery-slide");

  let currentIndex = 0;

  // Actualizar la interfaz
  function updateGallery() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    title.textContent = gallery[currentIndex].title;
    description.textContent = gallery[currentIndex].description;

    counter.textContent = `${currentIndex + 1} / ${gallery.length}`;

    thumbnails.forEach((thumbnail, index) => {
      const isActive = index === currentIndex;

      thumbnail.classList.toggle("is-active", isActive);

      thumbnail.setAttribute("aria-pressed", String(isActive));
    });

    slides.forEach((slide, index) => {
      slide.setAttribute("aria-hidden", String(index !== currentIndex));
    });
  }

  //Eventos de navegación
  prevButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;

    updateGallery();
  });

  nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % gallery.length;

    updateGallery();
  });

  //Eventos de miniaturas
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      currentIndex = Number(thumbnail.dataset.index);

      updateGallery();
    });
  });

  prevButton.disabled = gallery.length <= 1;
  nextButton.disabled = gallery.length <= 1;

  //Inicializar la interfaz
  updateGallery();
}
