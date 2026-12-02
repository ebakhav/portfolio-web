
<template>
  <main class="visual-art-page">
  <RouterLink to="/works" class="back-link">
  ← Back to Projects
</RouterLink>
  

    <header class="projects-header">
      <p class="eyebrow">MY CREATIVE PROJECTS</p>
      <h1>Visual Art</h1>
      <p class="description">
        A collection of my visual art projects.
      </p>
    </header>

    <section class="projects-list">

      <!-- Project 01 -->
      <article class="project-item">
        <img src="/visual-art/img7.jpg" alt="Visual art project 1" class="project-image" />
        

        <div class="project-info">
        
          <p class="project-number">01 — VISUAL ART</p>
          <h2>Rome </h2>
          <p>
           A series of oil paintings of Rome, capturing the city by day and by night, inspired by its architecture, atmosphere, and unique beauty.
          </p>
        </div>
      </article>

      <!-- Project 02 -->
      <article class="project-item reverse">
        <img src="/visual-art/img6.jpg" alt="Visual art project 2" class="project-image" />

        <div class="project-info">
          <p class="project-number">02 — VISUAL ART</p>
          <h2>Pomegranate</h2>
          <p>
            An acrylic painting of a pomegranate, focusing on fine details, texture, and realistic representation.
          </p>
        </div>
      </article>

      <!-- Project 03 -->
      <article class="project-item">
        <img src="/visual-art/img3.jpg" alt="Visual art project 3" class="project-image" />

        <div class="project-info">
          <p class="project-number">03 — VISUAL ART</p>
          <h2>Sculpture</h2>
          <p>
            A charcoal drawing of a sculpture, focusing on light, shadow, texture, and form.
          </p>
        </div>
      </article>

      <!-- Project 04 -->
      <article class="project-item reverse">
        <img src="/visual-art/img4.jpg" alt="Visual art project 4" class="project-image" />

        <div class="project-info">
          <p class="project-number">04 — VISUAL ART</p>
          <h2>The Great Sphinx of Giza</h2>
          <p>
            An encaustic painting of the Great Sphinx of Giza, created using a wax-based technique developed in the laboratory. The surface was finished with sand to enhance texture and evoke the atmosphere of the Egyptian landscape.
          </p>
        </div>
      </article>
<!-- Project 05 -->
      <article class="project-item">
        <img src="/visual-art/img5.jpg" alt="Visual art project 3" class="project-image" />

        <div class="project-info">
          <p class="project-number">03 — VISUAL ART</p>
          <h2>Ice </h2>
          <p>
            An encaustic painting depicting cracks in ice. By experimenting with the texture and transparency of the wax, I aimed to recreate the delicate layers, fractures, and translucent quality of ice.
          </p>
        </div>
      </article>
      

    </section>

  </main>
</template>

<style scoped>
.back-link {
  display: inline-block;
  text-decoration: none;
  color: #777;
  font-size: 12px;
  letter-spacing: 1px;
  margin-bottom: 45px;
  transition: color 0.3s ease;
}

.back-link:hover {
  color: #222;
}
.visual-art-page {
  padding: 35px 12% 60px;
  min-height: 100vh;
}

.works-header {
  margin-bottom: 80px;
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
  gap: 60px;
}

.project-image {
  width: 100%;
  height: auto;
  display: block;
}

.project-info {
  max-width: 400px;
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
  margin: 20px 0;
}

.project-info p:last-child {
  font-size: 14px;
  line-height: 1.8;
  color: #777;
}

.project-item.reverse {
  grid-template-columns: 0.8fr 1.2fr;
}

.project-item.reverse .project-image {
  order: 2;
}

.project-item.reverse .project-info {
  order: 1;
}

@media (max-width: 700px) {
  .visual-art-page {
    padding: 60px 8%;
  }

  h1 {
    font-size: 56px;
  }

  .project-item,
  .project-item.reverse {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .project-item.reverse .project-image,
  .project-item.reverse .project-info {
    order: initial;
  }

  .projects-list {
    gap: 60px;
  }
}
</style>
