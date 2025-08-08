
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const drawer = ref(true)
const router = useRouter()
const { user, logout } = useAuth()

const navItems = computed(() => {
  if (!user.value) return []

  switch (user.value.role) {
    case 'admin':
      return [
        { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/admin/dashboard' },
        { title: 'Manage Users', icon: 'mdi-account-group', to: '/admin/users' },
      ]
    case 'developer':
      return [
        { title: 'Dashboard', icon: 'mdi-bug', to: '/developer/dashboard' },
        { title: 'My Bugs', icon: 'mdi-bug-check-outline', to: '/developer/assigned' },
      ]
    case 'tester':
      return [
        { title: 'Dashboard', icon: 'mdi-bug', to: '/tester/dashboard' },
        { title: 'Report Bug', icon: 'mdi-plus-box', to: '/tester/create' },
      ]
    default:
      return []
  }
})
</script>

<template>
  <v-app>
    <!-- Top App Bar -->
    <v-app-bar color="indigo-darken-4" dark flat app>
      <v-app-bar-title class="font-weight-bold">🐞 BugWatch</v-app-bar-title>

      <v-spacer />

      <div v-if="user">
        <v-btn variant="text" icon>
          <v-icon>mdi-account</v-icon>
        </v-btn>
        <span class="mr-4">{{ user.email }}</span>
        <v-btn @click="logout" variant="outlined" color="red">Logout</v-btn>
      </div>
    </v-app-bar>

    <!-- Navigation Drawer / Sidebar -->
    <v-navigation-drawer app v-model="drawer" permanent>
      <v-list dense nav>
        <v-list-item-title class="text-h6 mb-2 text-grey-darken-2">Menu</v-list-item-title>

        <v-divider class="mb-2" />

        <v-list-item
          v-for="item in navItems"
          :key="item.title"
          :to="item.to"
          router
          link
          active-class="text-primary"
        >
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Page Content -->
    <v-main class="bg-grey-lighten-4">
      <v-container fluid class="pa-6">
        <slot />
      </v-container>
    </v-main>

    <!-- Footer -->
    <v-footer app color="indigo-darken-4" class="white--text text-center pa-4">
      <v-spacer />
      <div>© {{ new Date().getFullYear() }} BugWatch</div>
      <v-spacer />
    </v-footer>
  </v-app>
</template>


<style scoped>
.v-list-item--active {
  background-color: #e8eaf6 !important;
}
</style>
