<template>
  <v-container class="py-12">
    <!-- First row: 5 icons -->
    <v-row
      justify="space-evenly"
      align="center"
      class="text-center mx-auto"
      style="max-width: 850px;"
    >
      <v-col
        v-for="(icon, i) in socialIcons.slice(0, 5)"
        :key="'row1-' + i"
        cols="auto"
      >
        <v-img
          :src="icon.src"
          :alt="icon.alt"
          width="60"
          height="60"
          class="mx-auto"
          :style="{ borderRadius: '12px', cursor: 'pointer' }"
          @click="navigate(icon.link)"
        />
      </v-col>
    </v-row>

    <!-- Second row: 3 icons -->
    <v-row
      justify="space-evenly"
      align="center"
      class="text-center mt-4 mx-auto"
      style="max-width: 500px;"
    >
      <v-col
        v-for="(icon, i) in socialIcons.slice(5)"
        :key="'row2-' + i"
        cols="auto"
      >
        <v-img
          :src="icon.src"
          :alt="icon.alt"
          width="60"
          height="60"
          class="mx-auto"
          :style="{ borderRadius: '12px', cursor: 'pointer' }"
          @click="navigate(icon.link)"
        />
      </v-col>
    </v-row>
  </v-container>
</template>


<script setup>
const socialIcons = [
  { src: '/icons/x.jpg', alt: 'X', link: 'https://twitter.com' },
  { src: '/icons/facebook.jpg', alt: 'Facebook', link: 'https://facebook.com' },
  { src: '/icons/instagram.jpg', alt: 'Instagram', link: 'https://instagram.com' },
  { src: '/icons/youtube.jpg', alt: 'YouTube', link: 'https://youtube.com' },
  { src: '/icons/line.jpg', alt: 'LINE', link: 'https://line.me' },
  { src: '/icons/prtimes.png', alt: 'Pixiv', link: 'https://www.pixiv.net' },
  { src: '/icons/discord.png', alt: 'Discord', link: 'https://discord.com' },
  { src: '/icons/atpress.png', alt: 'Email', link: 'mailto:info@example.com' }
]

function navigate(url) {
  window.open(url, '_blank')
}
</script>

<style scoped>
.v-img:hover {
  transform: scale(1.1);
  transition: 0.3s;
}
.width-80{
    width:80%;
}
.width-40{
    width:80%;
    /* margin: 40px auto; */
}
</style>
