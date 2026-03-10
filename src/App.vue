<template>
  <!-- <Signup v-if="page === 'signup'" @goLogin="page = 'login'" />

  <Login v-else-if="page === 'login'" @goSignup="page = 'signup'" />

  <Todo v-else /> -->
  <router-view />
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useAuthStore } from "./stores/authStore";

import Signup from "./components/SignUp.vue";
import Login from "./components/Login.vue";
import Todo from "./components/TodoPage.vue";

const page = ref<"login" | "signup" | "todo">("login");

const auth = useAuthStore();

// Automatically switch page when login/logout happens
watch(
  () => auth.currentUser,
  (user) => {
    if (user) {
      page.value = "todo";
    } else {
      page.value = "login";
    }
  },
);
</script>
<style>
html,
body {
  height: 100%;
  overflow: hidden;
}
</style>
