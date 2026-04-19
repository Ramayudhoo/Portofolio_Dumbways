fetch("/api/experiences")
  .then((res) => res.json())
  .then((data) => {
    const container = document.getElementById("experienceContainer");
    if (!container) return;

    if (!data.data || data.data.length === 0) {
      container.innerHTML = `<div class="text-center py-5 text-muted">
        <i class="bi bi-inbox" style="font-size:3rem;display:block;margin-bottom:1rem;opacity:0.3"></i>
        Belum ada experience.
      </div>`;
      return;
    }

    container.innerHTML = data.data
      .map(
        (e) => `
      <div class="exp-card">
        <div class="exp-dot"></div>
        <div class="exp-body">
          <div class="exp-header">
            <div>
              <h5 class="exp-title">${e.title}</h5>
              <span class="exp-company"><i class="bi bi-building me-1"></i>${e.company}</span>
            </div>
            <span class="exp-duration"><i class="bi bi-calendar3 me-1"></i>${e.duration}</span>
          </div>
          <p class="exp-desc">${e.description}</p>
        </div>
      </div>
    `,
      )
      .join("");
  })
  .catch((err) => console.error("Gagal load experiences:", err));
