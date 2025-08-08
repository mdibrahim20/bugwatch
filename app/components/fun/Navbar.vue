<template>
  <v-app-bar app flat color="white">
    <v-app-bar-nav-icon v-if="mobile" @click="drawer = !drawer" />

    <!-- Logo -->
    <v-img
      src="/logo.png"
      alt="Logo"
      width="40"
      height="40"
      class="mr-2"
    />

    <!-- Desktop Navigation -->
    <v-spacer />
    <div v-if="!mobile" class="d-flex align-center">
      <v-btn text class="text-black font-weight-bold" to="/services">事業内容</v-btn>
      <v-btn text class="text-black font-weight-bold" to="/contact">お問い合わせ</v-btn>
      <v-btn text class="text-black font-weight-bold" to="/web3-login">Web3 Maker ログイン</v-btn>
      <v-btn text class="text-black font-weight-bold" to="/recruit">採用情報</v-btn>
      <v-btn text class="text-black font-weight-bold" to="/en">English</v-btn>
    </div>

    <!-- Search Icon -->
    <v-btn icon>
      <v-icon>mdi-magnify</v-icon>
    </v-btn>

    <!-- Mobile Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      location="left"
      temporary
      app
    >
      <v-list nav>
        <v-list-item to="/services" title="事業内容" />
        <v-list-item to="/contact" title="お問い合わせ" />
        <v-list-item to="/web3-login" title="Web3 Maker ログイン" />
        <v-list-item to="/recruit" title="採用情報" />
        <v-list-item to="/en" title="English" />
      </v-list>
    </v-navigation-drawer>
  </v-app-bar>
</template>

<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'

const drawer = ref(false)
const { mobile } = useDisplay()
</script>

<style scoped>
.v-btn {
  text-transform: none;
  font-size: 0.95rem;
}
</style>
