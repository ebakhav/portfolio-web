import { createRouter, createWebHashHistory } from "vue-router";

import Home from "@/pages/home/Home.vue";
import About from "@/pages/about/about.vue";
import Contact from "@/pages/contact/contact.vue";

import MainLayout from "@/layouts/MainLayout.vue";
import ProjectsLayout from "@/layouts/ProjectsLayout.vue";

import Works from "@/pages/projects/projects.vue";
import VisualArt from "@/pages/projects/visual-art.vue";
import Video from "@/pages/projects/video.vue";
import Photo from "@/pages/projects/photo.vue";

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: "/",
      component: MainLayout,
      children: [
        {
          path: "",
          name: "home",
          component: Home
        },
        {
          path: "about",
          name: "about",
          component: About
        },
        {
          path: "contact",
          name: "contact",
          component: Contact
        },
        {
          path: "works",
          component: ProjectsLayout,
          children: [
            {
              path: "",
              name: "works",
              component: Works
            },
            {
              path: "visual-art",
              name: "visual-art",
              component: VisualArt
            },
            {
              path: "video",
              name: "video",
              component: Video
            },
            {
              path: "photography",
              name: "photography",
              component: Photo
            }
          ]
        }
      ]
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/"
    }
  ]
});