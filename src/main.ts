import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import "mdb-vue-ui-kit/css/mdb.min.css";
import router from "./router";
import { useAuthStore } from "./stores/authStore";

const app = createApp(App);

// Register Pinia
app.use(createPinia());
app.use(router);
const auth = useAuthStore();
auth.loadUserFromStorage();
app.mount("#app");
