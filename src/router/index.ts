import { createRouter, createWebHistory } from "vue-router";
import Login from "../components/Login.vue";
import SignUp from "../components/SignUp.vue";
import NewTodo from "../components/TodoPage.vue";
import { useAuthStore } from "../stores/authStore";

const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/signup",
    name: "SignUp",
    component: SignUp,
  },
  {
    path: "/todos",
    name: "Todos",
    component: NewTodo,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Route guard for authentication
router.beforeEach((to) => {
  const auth = useAuthStore();
  const isLoggedIn = !!auth.currentUser; // only exists in memory

  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: "Login" }; // protect /todos
  }

  if ((to.name === "Login" || to.name === "SignUp") && isLoggedIn) {
    return { name: "Todos" }; // prevent visiting login/signup manually
  }
});

export default router;
