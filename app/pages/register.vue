<script setup>
definePageMeta({
  middleware: ['role-redirect'],
  layout: 'blank',
});

import { ref, nextTick } from 'vue';
import { useRouter } from 'vue-router';

const username = ref("");
const email = ref("");
const password = ref("");
const role = ref("");
const submit = ref(false);

const roles = ["admin", "developer", "tester"];

const { user, login } = useAuth();

const router = useRouter();

const { data, error } = await useFetch('/api/auth/login', {
  method: 'POST',
  body: {
    email: email.value,
    password: password.value,
    role: role.value,
  },
  credentials: 'include' // ✅ crucial: this tells browser to store HttpOnly cookie
})

if (error.value) {
  alert(error.value?.message || 'Login failed');
  // return;
}

// 🔁 fetch user info from /api/me
const { data: meData, error: meError } = await useFetch('/api/me', {
  credentials: 'include'
})

if (meError.value || !meData.value?.user) {
  alert('Failed to fetch user after login')
  // return
}

user.value = meData.value.user

router.push(`/${user.value.role}/dashboard`)

</script>

<template>
  <v-container fluid class="d-flex justify-center align-center fill-height bg-grey-lighten-4">
    <v-card elevation="10" max-width="600" class="pa-8">
      <v-card-title class="text-h5 font-weight-bold text-center">Sign Up</v-card-title>

      <v-card-text>
        <!-- Social Login -->
        <v-row dense class="mb-5">
          <v-col cols="12" sm="6">
            <v-btn block color="blue lighten-4" class="text-blue-darken-3" prepend-icon="mdi-google">
              Sign Up with Google
            </v-btn>
          </v-col>
          <v-col cols="12" sm="6">
            <v-btn block color="grey lighten-4" class="text-black" prepend-icon="mdi-github">
              Sign Up with GitHub
            </v-btn>
          </v-col>
        </v-row>

        <div class="text-center text-subtitle-2 text-grey-darken-1 my-4">
          — Or sign up with Email —
        </div>

        <!-- Signup Form -->
        <v-form @submit.prevent="handleRegister">
          <v-text-field v-model="username" label="Username" prepend-inner-icon="mdi-account" variant="outlined"
            class="mb-4" required />

          <v-text-field v-model="email" label="Email" type="email" prepend-inner-icon="mdi-email" variant="outlined"
            class="mb-4" required />

          <v-text-field v-model="password" label="Password" type="password" prepend-inner-icon="mdi-lock"
            variant="outlined" class="mb-4" required />

          <v-select v-model="role" :items="roles" label="Select Role" prepend-inner-icon="mdi-account-badge"
            variant="outlined" class="mb-4" required />

          <v-btn type="submit" block color="indigo-darken-2" dark prepend-icon="mdi-account-plus" class="mb-4">
            Sign Up
          </v-btn>
        </v-form>

        <!-- Terms -->
        <div class="text-caption text-center mt-6 text-grey-darken-1">
          I agree to abide by
          <a href="#" class="text-decoration-underline">Terms of Service</a>
          and
          <a href="#" class="text-decoration-underline">Privacy Policy</a>.
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>
