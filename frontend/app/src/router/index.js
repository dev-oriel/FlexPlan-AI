import { createRouter, createWebHistory } from "vue-router";
import { HomeView } from "@/views";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return new Promise((resolve) => {
        // The timeout gives Vue time to render the component 
        // and the browser time to stop its native jump.
        setTimeout(() => {
          resolve({
            el: to.hash,
            behavior: 'smooth',
            top: 80, // This is your manual offset
          })
        }, 100) // 100ms is usually enough
      })
    }
    return { top: 0 }
  },
})

export default router;