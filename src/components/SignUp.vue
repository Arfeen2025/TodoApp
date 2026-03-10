<template>
  <MDBContainer>
    <MDBRow class="justify-content-center align-items-center vh-100">
      <MDBCol col="4">
        <MDBCard class="shadow">
          <MDBCardHeader class="border-0">
            <h2 class="mb-4">Signup</h2>
          </MDBCardHeader>
          <MDBCardBody>
            <div class="mb-3">
              <MDBInput
                label="Name"
                v-model="auth.signinFormData.name"
                type="text"
                placeholder="Enter Name"
              />
              <div class="text-danger small mt-1 error-space">
                {{ auth.signinFormError?.name || "" }}
              </div>
            </div>

            <div class="mb-3">
              <MDBInput
                label="Email"
                v-model="auth.signinFormData.email"
                type="email"
                placeholder="Enter Email"
              />
              <div class="text-danger small mt-1 error-space">
                {{ auth.signinFormError?.email || "" }}
              </div>
            </div>

            <div class="mb-3">
              <MDBInput
                label="Password"
                v-model="auth.signinFormData.password"
                type="password"
                placeholder="Enter Password"
              />
              <div class="text-danger small mt-1 error-space">
                {{ auth.signinFormError?.password || "" }}
              </div>
            </div>

            <div class="mb-3">
              <MDBInput
                label="Confirm Password"
                v-model="auth.signinFormData.confirmPassword"
                type="password"
                placeholder="Confirm Password"
              />
              <div class="text-danger small mt-1 error-space">
                {{ auth.signinFormError?.confirmPassword || "" }}
              </div>
            </div>
          </MDBCardBody>

          <MDBCardFooter class="border-0">
            <MDBBtn class="w-100" color="primary" @click="auth.handleSignup">
              Signup
            </MDBBtn>

            <p class="mt-3 text-center">
              Already have an account?
              <router-link :to="{ name: 'Login' }" class="auth-link">
                Login
              </router-link>
            </p>
          </MDBCardFooter>
        </MDBCard>
      </MDBCol>
    </MDBRow>
  </MDBContainer>
</template>

<script setup lang="ts">
import { onUnmounted } from "vue";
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

const goLogin = () => {
  router.push({ name: "Login" });
};

onUnmounted(() => {
  auth.resetSigninForm();
});
</script>
<style scoped>
.error-space {
  min-height: 18px;
}
</style>
