<template>
  <main class="project-page">

    <header class="works-header">
      <p class="eyebrow">MY CREATIVE PROJECTS</p>
      <h1>Selected Works</h1>
      <p class="description">
        Explore my work across different creative fields.
      </p>
    </header>

    <section class="categories">

      <RouterLink to="/works/video" class="category">
        <span class="category-number">01</span>
        <h2>Video</h2>
        <span class="arrow">↗</span>
      </RouterLink>

      <RouterLink to="/works/photography" class="category">
        <span class="category-number">02</span>
        <h2>Photography</h2>
        <span class="arrow">↗</span>
      </RouterLink>

      <RouterLink to="/works/visual-art" class="category">
        <span class="category-number">03</span>
        <h2>Visual Art</h2>
        <span class="arrow">↗</span>
      </RouterLink>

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





.categories {
  display: flex;
  flex-direction: column;
  margin-top: 80px;
}

.category {
  display: grid;
  grid-template-columns: 80px 1fr 40px;
  align-items: center;
  padding: 35px 0;
  border-top: 1px solid #d8d5cf;
  text-decoration: none;
  color: inherit;
  transition: padding 0.3s ease;
}

.category:last-child {
  border-bottom: 1px solid #d8d5cf;
}

.category:hover {
  padding-left: 15px;
}

.category-number {
  font-size: 11px;
  color: #888;
}

.category h2 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 400;
  font-size: 48px;
  margin: 0;
}

.arrow {
  font-size: 20px;
  color: #888;
  text-align: right;
}

@media (max-width: 700px) {
  .category {
    grid-template-columns: 45px 1fr 30px;
    padding: 25px 0;
  }

  .category h2 {
    font-size: 36px;
  }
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