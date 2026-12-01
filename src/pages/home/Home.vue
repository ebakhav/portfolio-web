<template>
  <main class="min-h-screen flex flex-col px-[4%] py-6">

  <section class="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-[600px]">

    <div class="relative flex items-center justify-center text-center">
      <div class="flex w-full flex-col items-center px-[30px] text-center">
        <h1 class="editorial-title m-0 text-[clamp(48px,7vw,100px)] font-normal">
         Elvira Bakhavdunova
       </h1>

        <p class="mt-4 w-[320px] text-[16px]">
          I'm Multimedia artist based in Valencia, Spain, currently studying in UPV, fine arts faculty
        </p>

        <div class="mt-[25px] flex max-w-[500px] flex-wrap justify-center gap-2">
          <span>Multimedia Artist</span>
          <span>Photographer</span>
          <span>Visual Artist</span>
          <span>Director of Photography</span>
          <span class="border border-[#e7e7e5] bg-[#f1f1ef] px-3 py-[9px] text-[10px] text-[#777]"></span>
        </div>
      </div>
    </div>

    <div class="h-[500px] md:h-auto">
      <img src="/portrait.jpg" alt="Elvira" class="block h-full w-full object-cover" />
    </div>

  </section>
</main>
</template>


<style scoped>






@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .hero-left {
    min-height: 350px;
  }

  .hero-right {
    height: 500px;
  }
}

</style>

