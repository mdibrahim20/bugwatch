<template>
  <v-container class="py-16">
    <!-- Section Heading -->
    <div class="text-center mb-8">
      <h2 class="text-h5 font-weight-bold mb-1">ニュース</h2>
      <div class="text-caption">NEWS</div>
    </div>

    <!-- News List -->
    <v-card flat style="width:80%; background-color: white;" class="mx-auto">
      <v-divider v-if="index > 0" :key="'divider-' + index" v-for="(_, index) in newsItems.length - 1" />
      <div
        v-for="(item, index) in newsItems"
        :key="'news-' + index"
        class="d-flex align-center py-4 px-4 border"
      >
        <!-- Date -->
        <div class="text-caption font-weight-medium mr-4" style="min-width: 100px;">
          {{ item.date }}
        </div>

        <!-- Tag Badge -->
        <v-chip
          color="#c6cb00"
          text-color="white"
          class="me-4"
          style="font-weight: bold;"
          label
        >
          {{ item.category }}
        </v-chip>

        <!-- Title -->
        <div class="text-body-1 news-title" @click="navigate(item.link)">
          {{ item.title }}
        </div>
      </div>
    </v-card>
  </v-container>
</template>

<script setup>
const newsItems = [
  {
    date: '2025.08.04',
    category: 'その他',
    title: 'ライセンス残日数表示に関する不具合のお知らせとお詫び',
    link: '/news/license-error'
  },
  {
    date: '2025.08.01',
    category: 'その他',
    title: '本社移転のお知らせ',
    link: '/news/head-office-move'
  },
  {
    date: '2025.06.24',
    category: 'サービス・製品',
    title: 'Web3 Maker®5.0販売開始のお知らせ',
    link: '/news/web3maker-release'
  }
]

function navigate(link) {
  // Use Vue Router or window.open as needed
  window.open(link, '_self')
}
</script>

<style scoped>
.border {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.news-title {
  cursor: pointer;
  transition: color 0.3s;
}

.news-title:hover {
  color: #1976d2;
}
</style>
