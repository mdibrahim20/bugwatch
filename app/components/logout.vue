<script setup>
import { useAuth } from '@/composables/useAuth'

const { logout } = useAuth()

function handleLogout() {
  logout() // calls your API and redirects to /login
}
</script>

<template>
  <v-btn @click.prevent="handleLogout" color="red-darken-2" dark>
    <v-icon start>mdi-logout</v-icon>
    Logout
  </v-btn>
</template>
