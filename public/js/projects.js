fetch("/api/projects")
  .then((res) => res.json())
  .then((data) => {
    const container = document.getElementById("projectsContainer");
    if (!container) return;

    if (!data.data || data.data.length === 0) {
      container.innerHTML = `<div class="col-12 text-center py-5 text-muted">
        <i class="bi bi-inbox" style="font-size:3rem;display:block;margin-bottom:1rem;opacity:0.3"></i>
        Belum ada project.
      </div>`;
      return;
    }

    container.innerHTML = data.data
      .map(
        (p) => `
      <div class="col-md-6 col-lg-4">
        <div class="project-card">
          <div class="project-thumb">
            ${
              p.image
                ? `<img src="${p.image}" alt="${p.title}" />`
                : `<div class="project-thumb-placeholder"><i class="bi bi-layout-text-window-reverse"></i></div>`
            }
            <div class="project-overlay">
              ${p.github_link ? `<a href="${p.github_link}" target="_blank" class="overlay-btn"><i class="bi bi-github"></i></a>` : ""}
              ${p.demo_link ? `<a href="${p.demo_link}" target="_blank" class="overlay-btn"><i class="bi bi-box-arrow-up-right"></i></a>` : ""}
            </div>
          </div>
          <div class="project-body">
            <h5 class="project-title">${p.title}</h5>
            <p class="project-desc">${p.description}</p>
            <div class="project-footer">
              ${p.github_link ? `<a href="${p.github_link}" target="_blank" class="project-link"><i class="bi bi-github me-1"></i>GitHub</a>` : ""}
              ${p.demo_link ? `<a href="${p.demo_link}" target="_blank" class="project-link project-link-primary"><i class="bi bi-play-circle me-1"></i>Live Demo</a>` : ""}
            </div>
          </div>
        </div>
      </div>
    `,
      )
      .join("");
  })
  .catch((err) => console.error("Gagal load projects:", err));
