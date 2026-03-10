import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { User } from "../classes/User";
import type {
  loginForm,
  loginFormError,
  signinForm,
  signinFormError,
} from "../types/Types";
import { useRouter } from "vue-router";

export const useAuthStore = defineStore("auth", () => {
  const router = useRouter();

  const users = ref<User[]>([]);
  const currentUser = ref<User | null>(null);

  const loginFormData = ref<loginForm>({ email: "", password: "" });
  const loginErrors = ref<loginFormError>({});

  const signinFormData = ref<signinForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const signinFormError = ref<signinFormError>({});

  function saveUserToStorage(user: User) {
    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      todos: user.todos,
      todoIdCounter: user.todoIdCounter,
    };
    localStorage.setItem("currentUser", JSON.stringify(userData));
  }

  function removeUserFromStorage() {
    localStorage.removeItem("currentUser");
  }

  function loadUserFromStorage() {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      const data = JSON.parse(storedUser);
      const user = new User(data.id, data.name, data.email, data.password);
      user.todos = data.todos ?? [];
      user.todoIdCounter = data.todoIdCounter ?? 1; // restore counter
      currentUser.value = user;
    }
  }

  watch(
    currentUser,
    (newUser) => {
      if (newUser) {
        saveUserToStorage(newUser);
      }
    },
    { deep: true }, // important
  );
  // validation methods
  function validateLoginForm(form: loginForm): boolean {
    const errors: loginFormError = {};
    if (!form.email) errors.email = "Email is required";
    if (!form.password) errors.password = "Password is required";
    loginErrors.value = errors;
    return Object.keys(errors).length === 0;
  }

  function validateSignupForm(form: signinForm): boolean {
    const errors: signinFormError = {};
    if (!form.name) errors.name = "Name is required";
    if (!form.email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = "Invalid email";
    if (!form.password) errors.password = "Password is required";
    else if (form.password.length < 6)
      errors.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword && form.confirmPassword)
      errors.confirmPassword = "Passwords must match";
    if (!form.confirmPassword)
      errors.confirmPassword = "Confirmation Password is required";
    signinFormError.value = errors;
    return Object.keys(errors).length === 0;
  }

  // reset forms
  const resetLoginForm = () => {
    loginFormData.value = { email: "", password: "" };
    loginErrors.value = {};
  };
  const resetSigninForm = () => {
    signinFormData.value = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
    signinFormError.value = {};
  };

  // handle login in store
  const handleLogin = () => {
    if (!validateLoginForm(loginFormData.value)) return;

    const user = users.value.find(
      (u) =>
        u.email === loginFormData.value.email &&
        u.password === loginFormData.value.password,
    );
    if (!user) {
      loginErrors.value.message = "Invalid email or password";
      return;
    }
    const foundUser = new User(user.id, user.name, user.email, user.password);
    foundUser.todos = user.todos ?? [];
    currentUser.value = user;
    saveUserToStorage(foundUser);
    resetLoginForm();
    router.push({ name: "Todos" });
  };

  // handle signup in store
  const handleSignup = () => {
    if (!validateSignupForm(signinFormData.value)) return;

    if (users.value.find((u) => u.email === signinFormData.value.email)) {
      signinFormError.value.email = "User already exists";
      return;
    }

    const newUser = new User(
      users.value.length + 1,
      signinFormData.value.name,
      signinFormData.value.email,
      signinFormData.value.password,
    );
    users.value.push(newUser);
    currentUser.value = newUser;
    saveUserToStorage(newUser);
    resetSigninForm();
    router.push({ name: "Todos" });
  };

  const logout = () => {
    currentUser.value = null;
    removeUserFromStorage();
    resetSigninForm();
    router.push({ name: "Login" });
  };

  return {
    users,
    currentUser,
    loginFormData,
    loginErrors,
    signinFormData,
    signinFormError,
    resetLoginForm,
    resetSigninForm,
    handleLogin,
    handleSignup,
    logout,
    loadUserFromStorage,
    saveUserToStorage,
  };
});
