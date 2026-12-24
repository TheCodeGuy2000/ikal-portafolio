//Obtener proyectos con Fetch API
const featuredContainer = d.getElementById("projects-featured");
const projectsContainer = d.getElementById("projects-grid");
const projectsStatus = d.getElementById("projects-status");

//Cargar proyectos
async function loadProjects() {
  try {
    projectsStatus.textContent = "Cargando proyectos...";
    const response = await fetch("data/projects.json");

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const projects = await response.json();

    console.log(projects);
    renderProjects(projects);

    projectsStatus.textContent = "";
  } catch (error) {
    console.error("Error al cargar los proyectos:", error);

    projectsStatus.textContent = "No fue posible cargar los proyectos.";
  }
}

function createProjectCard(project) {
  return `
    <article class="card project-card reveal
      ${project.featured ? "project-card--featured" : ""}">

      <div class="project-image">
        <img
          src="${project.image}"
          alt="${project.imageAlt}"
          loading="lazy"
        />
      </div>

      <div class="project-content">

        <span class="project-category">
          ${project.category}
        </span>

        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <ul class="project-technologies">

          ${project.technologies.map((technology) => `<li>${technology}</li>`).join("")}

        </ul>

        ${
          project.comingSoon
            ? `<span class="project-coming-soon project-link">Próximamente</span>`
            : `<a
                href="project.html?id=${encodeURIComponent(project.id)}"
                class="project-link"
              >
                Ver Proyecto →
              </a>`
        }

      </div>

    </article>
  `;
}

function renderProjects(projects) {
  const featuredProjects = projects.filter((project) => project.featured);

  const regularProjects = projects.filter((project) => !project.featured);

  featuredContainer.innerHTML = featuredProjects.map(createProjectCard).join("");

  projectsContainer.innerHTML = regularProjects.map(createProjectCard).join("");

  featuredContainer.hidden = featuredProjects.length === 0;

  refreshReveal();
}

loadProjects();
