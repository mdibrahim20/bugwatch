<script setup>
definePageMeta({
  middleware: ['role-redirect'],
  layout: 'blank',
});

import { ref } from "vue";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const role = ref("");

const roles = ["admin", "developer", "tester"];

const user = useState('user', () => ({
  id: '',
  name: '',
  email: '',
  role: '',
}));

const router = useRouter();

const valid = ref(false);
const emailRules = [
  (v) => !!v || "Email is required",
  (v) => /.+@.+\..+/.test(v) || "E-mail must be valid",
];
const roleRules = [
  (v) => !!v || "Role is required",
]

const passwordRules = [
  (v) => !!v || "Password is required",
  (v) => v.length >= 3 || "Min 3 characters",
];

async function handleLogin() {
try {
  const data = await $fetch('/api/auth/login', {
    method: 'POST',
    body: {
      email: email.value,
      password: password.value,
      role: role.value,
    }
  })

  user.value = data.user
  router.push(`/${user.value.role}/dashboard`)
} catch (error) {
  console.error(error)
  alert('Login failed: ' + (error.data?.message || error.message))
}

}


function loginWithGoogle() {
  alert("🔐 Google login not implemented.");
}

function loginWithGitHub() {
  alert("🔐 GitHub login not implemented.");
}
</script>

<template>
  <v-container fluid class="d-flex align-center justify-center fill-height bg-grey-lighten-4">
    <v-card max-width="480" elevation="12" class="pa-6 rounded-lg">
      <v-card-title class="text-center text-h5 font-weight-bold mb-4">
        🔐 Login
      </v-card-title>

      <v-card-text>
        <v-btn
          block
          color="blue lighten-4"
          class="mb-3 text-blue-darken-3"
          @click="loginWithGoogle"
          prepend-icon="mdi-google"
        >
          Login with Google
        </v-btn>

        <v-btn
          block
          color="grey lighten-4"
          class="mb-4 text-grey-darken-3"
          @click="loginWithGitHub"
          prepend-icon="mdi-github"
        >
          Login with GitHub
        </v-btn>

        <div class="text-center my-4 text-subtitle-2 text-grey-darken-1">
          — Or login with Email —
        </div>

        <v-form v-model="valid" @submit.prevent="handleLogin">
          <v-text-field
            v-model="email"
            label="Email"
            type="email"
            prepend-inner-icon="mdi-email-outline"
            variant="outlined"
            density="comfortable"
            class="mb-4"
            :rules="emailRules"
            aria-label="Email"
            required
          />

          <v-text-field
            v-model="password"
            label="Password"
            type="password"
            prepend-inner-icon="mdi-lock-outline"
            variant="outlined"
            density="comfortable"
            class="mb-4"
            :rules="passwordRules"
            aria-label="Password"
            required
          />

          <v-select
            v-model="role"
            :items="roles"
            label="Select Role"
            variant="outlined"
            density="comfortable"
            prepend-inner-icon="mdi-account-badge"
            class="mb-4"
            aria-label="Select Role"
            hide-details
          />

          <v-btn
            type="submit"
            block
            color="indigo-darken-2"
            dark
            :disabled="!valid"
          >
            <v-icon left>mdi-login</v-icon>
            Login
          </v-btn>
        </v-form>

        <div class="text-caption text-center mt-6 text-grey-darken-1">
          By continuing, you agree to our
          <a href="#" class="text-decoration-underline">Terms</a> and
          <a href="#" class="text-decoration-underline">Privacy Policy</a>.
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>
