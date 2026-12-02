
<template>
  <main class="min-h-screen px-[8%] py-[35px] md:px-[12%] md:pb-[60px]">

    <RouterLink
      to="/works"
      class="mb-[45px] inline-block text-[12px] tracking-[1px] text-[#777] no-underline transition-colors duration-300 hover:text-[#222]"
    >
      ← Back to Projects
    </RouterLink>

    <header class="mb-[60px] md:mb-[80px]">
      <p class="text-[11px] tracking-[3px] text-[#888]">
        MY CREATIVE PROJECTS
      </p>

      <h1 class="editorial-title my-5 text-[56px] font-normal md:text-[76px]">
        Digital Projects
      </h1>

      <p class="text-[15px] text-[#777]">
        A collection of my Digital works.
      </p>
    </header>

    <section class="flex flex-col gap-[60px] md:gap-[100px]">

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[1.2fr_0.8fr] md:gap-[60px]">
        <img src="/photo/art1.png" alt="Photography project 1" class="aspect-[4/3] w-full object-cover" />

        <div class="max-w-[400px]">
          <p class="text-[10px] tracking-[2px] text-[#888]">01 — DIGITAL ART</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">Chess</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">The defeat of the White pieces, told from Black's perspective in a chess game. </p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[0.8fr_1.2fr] md:gap-[60px]">
        <img src="/photo/art2.png" alt="Photography project 2" class="aspect-[4/3] w-full object-cover md:order-2" />

        <div class="max-w-[400px] md:order-1">
          <p class="text-[10px] tracking-[2px] text-[#888]">02 — DIGITAL ART</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">Martini glass</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">A Martini glass illuminated by three different light sources, exploring light, reflections, and shadows.</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[1.2fr_0.8fr] md:gap-[60px]">
        <img src="/photo/art3.png" alt="Photography project 3" class="aspect-[4/3] w-full object-cover" />

        <div class="max-w-[400px]">
          <p class="text-[10px] tracking-[2px] text-[#888]">03 — DIGITAL ART</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">B skin </h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">A conceptual perfume bottle with an unconventional shape, designed under the name “B Skin” and featuring a handcrafted ceramic cap.</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[0.8fr_1.2fr] md:gap-[60px]">
        <img src="/photo/art5.png" alt="Photography project 4" class="aspect-[4/3] w-full object-cover md:order-2" />

        <div class="max-w-[400px] md:order-1">
          <p class="text-[10px] tracking-[2px] text-[#888]">04 — DIGITAL ART</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">B skin</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]"> A conceptual perfume bottle with an unconventional shape, designed under the name “B Skin” and featuring a handcrafted ceramic cap.</p>
        </div>
      </article>

    </section>
  </main>
</template>
