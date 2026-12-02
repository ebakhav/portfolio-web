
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
        Video project
      </h1>

      <p class="text-[15px] text-[#777]">
        A collection of my Video projects.
      </p>
    </header>

    <section class="flex flex-col gap-[60px] md:gap-[100px]">

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[1.2fr_0.8fr] md:gap-[60px]">
        <iframe
  src="https://www.youtube.com/embed/IMgc26ikKbM"
  title="Video project 1"
  class="aspect-[4/3] w-full"
  allowfullscreen
></iframe>

        <div class="max-w-[400px]">
          <p class="text-[10px] tracking-[2px] text-[#888]">01 — VIDEO</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">Reflection - Neighborhood</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">1 A music video created as a final project, inspired by the song “Reflection” by The Neighbourhood.</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[0.8fr_1.2fr] md:gap-[60px]">
        <video
  controls
  preload="metadata"
  class="aspect-[4/3] w-full bg-[#e9e6e0] object-cover md:order-2"
>
  <source src="/videos/video2.MOV" type="video/quicktime" />
           </video>

        <div class="max-w-[400px] md:order-1">
          <p class="text-[10px] tracking-[2px] text-[#888]">02 — VIDEO </p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">Obstacles.</h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">A short comedic video created in a humorous, lighthearted style</p>
        </div>
      </article>

      <article class="grid grid-cols-1 items-center gap-[25px] md:grid-cols-[1.2fr_0.8fr] md:gap-[60px]">
        <iframe
  src="https://www.youtube.com/embed/Zry74VG-Chw"
  title="Video project 3"
  class="aspect-[4/3] w-full"
  allowfullscreen
></iframe>

        <div class="max-w-[400px]">
          <p class="text-[10px] tracking-[2px] text-[#888]">03 — VIDEO</p>
          <h2 class="editorial-title my-5 text-[36px] font-normal">You are not alone </h2>
          <p class="text-[14px] leading-[1.8] text-[#777]">A short film exploring the meaning of life through cooking as a metaphor.</p>
        </div>
      </article>

    

    </section>
  </main>
</template>
