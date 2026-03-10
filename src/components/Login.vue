<template>
  <MDBContainer>
    <MDBRow class="justify-content-center align-items-center vh-100"
      ><MDBCol col="4">
        <MDBCard class="shadow">
          <MDBCardHeader class="border-0">
            <h2 class="mb-4">Login</h2>
          </MDBCardHeader>
          <MDBCardBody>
            <div class="mb-3">
              <MDBInput
                label="Email"
                v-model="auth.loginFormData.email"
                type="email"
              />
              <div class="text-danger small mt-1 error-space">
                {{ auth.loginErrors?.email || "" }}
              </div>
            </div>

            <div class="mb-3">
              <MDBInput
                label="Password"
                v-model="auth.loginFormData.password"
                type="password"
              />
              <div class="text-danger small mt-1 error-space">
                {{ auth.loginErrors?.password || "" }}
              </div>
            </div>
          </MDBCardBody>

          <MDBCardFooter class="border-0">
            <div class="text-danger small text-center">
              {{ auth.loginErrors?.message || "" }}
            </div>
            <MDBBtn class="w-100" color="primary" @click="auth.handleLogin">
              Login
            </MDBBtn>

            <p class="mt-3 text-center">
              Don't have an account?
              <router-link :to="{ name: 'SignUp' }" class="auth-link">
                Signup
              </router-link>
            </p>
          </MDBCardFooter>
        </MDBCard>
      </MDBCol>
    </MDBRow>
  </MDBContainer>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useAuthStore } from "../stores/authStore";
import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardFooter,
  MDBCardHeader,
  MDBCol,
  MDBContainer,
  MDBInput,
  MDBRow,
} from "mdb-vue-ui-kit";
import { useRouter } from "vue-router";

const router = useRouter();

const auth = useAuthStore();

// const handleLogin = () => {
//   const isValid = auth.validateLoginForm(auth.loginFormData);
//   if (!isValid) return;

//   auth.login(auth.loginFormData.email, auth.loginFormData.password);

//   if (auth.currentUser) {
//     auth.resetLoginForm();
//     router.push("/todos"); // navigate to todo page
//   }
// };

// const goSignup = () => {
//   router.push({ name: "SignUp" });
// };

onMounted(() => {
  auth.resetLoginForm();
});
</script>

<style scoped>
.error-space {
  min-height: 18px; /* adjust if needed */
}
</style>
