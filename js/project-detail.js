const d = document;

const detailContainer = d.getElementById("project-detail");
const projectStatus = d.getElementById("project-status");

const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

async function loadProject() {
  try {
    if (!projectId) {
      throw new Error("No se indicó un proyecto.");
    }

    const response = await fetch("data/project-details.json");

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const projects = await response.json();

    const project = projects.find((item) => item.id === projectId);

    if (!project) {
      throw new Error("Proyecto no encontrado.");
    }

    d.title = `${project.title} | IkalSoft`;

    renderProject(project);
    
    initGallery(project.details?.gallery);

    projectStatus.textContent = "";
  } catch (error) {
    console.error("Error al cargar el proyecto:", error);

    projectStatus.textContent = "No fue posible cargar el proyecto solicitado.";
  }
}

function renderProject(project) {
  const details = project.details;

  detailContainer.innerHTML = `

    <div class="detail-header">

      <span class="section-badge">
        Portafolio / ${project.category}
      </span>

      <h1>${project.title}</h1>

      <p>${project.description}</p>

      <ul class="project-technologies">
        ${project.technologies.map((tech) => `<li>${tech}</li>`).join("")}
      </ul>

    </div>

    <figure class="detail-cover">

      <img
        src="${project.image}"
        alt="${project.imageAlt}"
      />

    </figure>

    ${details ? renderProjectDetails(details) : ""}

    <a href="index.html#proyectos" class="back-link">
      ← Volver a proyectos
    </a>

  `;
}

function renderProjectDetails(details) {
  return `

    <div class="detail-meta">

      <article class="detail-meta-card">
        <span>Tipo de proyecto</span>
        <h3>${details.type}</h3>
      </article>

      <article class="detail-meta-card">
        <span>Mi rol</span>
        <h3>${details.role}</h3>
      </article>

      <article class="detail-meta-card">
        <span>Año</span>
        <h3>${details.year}</h3>
      </article>

    </div>

    <div class="detail-overview">

      <article class="detail-block">
        <span class="section-badge">01 / Contexto</span>
        <h2>La problemática.</h2>
        <p>${details.problem}</p>
      </article>

      <article class="detail-block">
        <span class="section-badge">02 / Propuesta</span>
        <h2>La solución.</h2>
        <p>${details.solution}</p>
      </article>

    </div>

    <section class="detail-architecture">

      <span class="section-badge">03 / Ingeniería</span>

      <h2>Arquitectura tecnológica.</h2>

      <div class="architecture-grid">

        ${details.architecture
          .map(
            (item) => `

          <article class="architecture-card">

            <span>${item.layer}</span>

            <h3>${item.technology}</h3>

            <p>${item.description}</p>

          </article>

        `,
          )
          .join("")}

      </div>

    </section>

    <section class="detail-features">

      <div class="section-header">

        <span class="section-badge">
          04 / Funcionalidades
        </span>

        <h2>
          De la idea a
          <span>la realidad.</span>
        </h2>

      </div>

      <div class="features-grid">

        ${details.features
          .map(
            (feature) => `

          <article class="card feature-card">

            <h3>${feature.title}</h3>

            <p>${feature.description}</p>

          </article>

        `,
          )
          .join("")}

      </div>

    </section>
    ${renderGallery(details.gallery)}

  `;
}

loadProject();
