import { createRouter, createWebHistory } from "vue-router";
import App from "../App.vue";
import List from "../components/List.vue";
import ShowDetails from "../components/ShowDetails.vue";

const baseUrl = import.meta.env.VITE_BASE_URL
console.log(baseUrl)

// ルーティングテーブル
const routes = [
  {
    path: "/",
    name: "Home",
    component: App,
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
