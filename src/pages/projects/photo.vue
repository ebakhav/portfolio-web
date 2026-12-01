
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
        Photos
      </h1>

      <p class="text-[15px] text-[#777]">
        A collection of my Photography projects.
      </p>
    </header>

    <section class="flex flex-col gap-[60px] md:gap-[100px]">

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[1.2fr_0.8fr] md:gap-[60px]">
        <div class="aspect-[4/3] w-full bg-[#e9e6e0]"></div>

        <div class="max-w-[400px]">
          <p class="text-[10px] tracking-[2px] text-[#888]">01 — PHOTOGRAPHY</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">карина</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">1 инфо</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[0.8fr_1.2fr] md:gap-[60px]">
        <div class="aspect-[4/3] w-full bg-[#e9e6e0] md:order-2"></div>

        <div class="max-w-[400px] md:order-1">
          <p class="text-[10px] tracking-[2px] text-[#888]">02 — PHOTOGRAPHY</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">картина</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">2 инфо</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[1.2fr_0.8fr] md:gap-[60px]">
        <div class="aspect-[4/3] w-full bg-[#e9e6e0]"></div>

        <div class="max-w-[400px]">
          <p class="text-[10px] tracking-[2px] text-[#888]">03 — PHOTOGRAPHY</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">картина</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">3 инфо</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[0.8fr_1.2fr] md:gap-[60px]">
        <div class="aspect-[4/3] w-full bg-[#e9e6e0] md:order-2"></div>

        <div class="max-w-[400px] md:order-1">
          <p class="text-[10px] tracking-[2px] text-[#888]">04 — PHOTOGRAPHY</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">картина</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">4 инфо</p>
        </div>
      </article>

    </section>
  </main>
</template>
