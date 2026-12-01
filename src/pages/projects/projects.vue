 <script setup lang="ts">
 const categories = [
  { number: "01", title: "Video", path: "/works/video" },
  { number: "02", title: "Photography", path: "/works/photography" },
  { number: "03", title: "Visual Art", path: "/works/visual-art" }
];
</script>
<template>
  <main class="min-h-screen px-[8%] py-[20px] md:px-[12%] md:py-[20px]">

    <header class="mb:py-[15px]">
      <p class="text-[11px] tracking-[3px] text-[#888]">
  MY CREATIVE PROJECTS
</p>
      <h1 class="editorial-title my-5 text-[56px] font-normal md:text-[76px]">
  Selected Works
      </h1>
      <p class="text-[15px] text-[#777]">
        Explore my work across different creative fields.
      </p>
    </header>

<section class="categories">

  <RouterLink
    v-for="category in categories"
    :key="category.path"
    :to="category.path"
    class="category grid grid-cols-[45px_minmax(0,1fr)_30px] items-center border-t border-[#d8d5cf] py-[25px] text-inherit no-underline transition-all duration-300 hover:pl-[15px] last:border-b md:grid-cols-[80px_minmax(0,1fr)_40px] md:py-[35px]"
  >
    <span class="text-[11px] text-[#888]">
      {{ category.number }}
    </span>

    <h2 class="editorial-title m-0 text-[36px] font-normal md:text-[48px]">
       {{ category.title }}</h2>

    <span class="text-right text-[20px] text-[#888]">↗</span>
  </RouterLink>

</section>

  </main>
</template>

<style scoped>
 .editorial-title {
  font-family: 'Cormorant Garamond', serif;
}

</style>
