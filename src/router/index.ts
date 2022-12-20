import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import List from "../views/List.vue";
import ShowDetails from "../views/ShowDetails.vue";

const baseUrl = import.meta.env.VITE_BASE_URL
console.log(baseUrl)

// ルーティングテーブル
const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/about",
    name: "About",
    component: () => import('../views/About.vue'),
  },
  {
    path: "/list",
    name: "List",
    component: List,
  },
  {
    path: "/details",
    name: "Details",
    component: ShowDetails,
  },
];

// ルーター
const router = createRouter({
  history: createWebHistory(baseUrl),
  routes,
});

export default router;
