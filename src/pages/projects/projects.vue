<template>
  <main class="project-page">

    <header class="works-header">
      <p class="eyebrow">MY CREATIVE PROJECTS</p>
      <h1>Selected Works</h1>
      <p class="description">
        A collection of my visual and creative projects.
      </p>
    </header>

    <section class="projects-list">

  <div class="project-item">
    <div class="project-placeholder"></div>
    <div class="project-info">
      <p class="project-number">01 / 04</p>
      <h2>Project 01</h2>
      <p>Photography · 2026</p>
    </div>
  </div>

  <div class="project-item reverse">
    <div class="project-placeholder"></div>
    <div class="project-info">
      <p class="project-number">02 / 04</p>
      <h2>Project 02</h2>
      <p>Visual Art · 2026</p>
    </div>
  </div>

  <div class="project-item">
    <div class="project-placeholder"></div>
    <div class="project-info">
      <p class="project-number">03 / 04</p>
      <h2>Project 03</h2>
      <p>Multimedia · 2026</p>
    </div>
  </div>

  <div class="project-item reverse">
    <div class="project-placeholder"></div>
    <div class="project-info">
      <p class="project-number">04 / 04</p>
      <h2>Project 04</h2>
      <p>Creative Direction · 2026</p>
    </div>
  </div>

</section>
  </main>
</template>

<style scoped>
.project-page {
  padding: 80px 12%;
  min-height: 100vh;
}

.works-header {
  margin-bottom: 65px;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 3px;
  color: #888;
}

h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 76px;
  font-weight: 400;
  margin: 20px 0;
}

.description {
  font-size: 15px;
  color: #777;
}

.projects-list {
  display: flex;
  flex-direction: column;
  gap: 100px;
}

.project-item {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: 8%;
}

.project-placeholder {
  width: 100%;
  aspect-ratio: 4 / 3;
  background-color: #e9e6e0;
}

.project-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.project-number {
  font-size: 10px;
  letter-spacing: 2px;
  color: #888;
}

.project-info h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 400;
  margin: 10px 0;
}

.project-info p:last-child {
  font-size: 12px;
  color: #888;
}

.project-item.reverse {
  grid-template-columns: 0.8fr 1.2fr;
}

.project-item.reverse .project-placeholder {
  order: 2;
}

.project-item.reverse .project-info {
  order: 1;
}

@media (max-width: 700px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }

  .project-page {
    padding: 60px 8%;
  }

  h1 {
    font-size: 56px;
  }
}
</style>