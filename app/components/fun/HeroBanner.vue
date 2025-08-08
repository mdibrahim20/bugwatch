<template>
  <v-container fluid class="pa-0 banner">
    <v-row class="fill-height" no-gutters>

      <!-- Left: Text + Product -->


      <!-- Right: Presenter and Badge -->
      <v-col cols="12" class="position-relative d-flex justify-center align-center">
        <v-img
          src="/20250625-corporatetop-jp-pc.png"
          width="350"
          class="presenter-img"
          alt="Presenter"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.banner {
  background: url('/public/20250625-corporatetop-jp-pc.png') center center no-repeat;
  background-size: cover;
  min-height: 600px;
  position: relative;
}

.presenter-img {
  z-index: 1;
}

.name-tag {
  position: absolute;
  bottom: 80px;
  right: 70px;
  background: white;
  padding: 8px 20px;
  font-weight: bold;
  font-size: 1.1rem;
  border-radius: 6px;
  border-left: 5px solid #1a237e;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 2;
}

.badge {
  position: absolute;
  top: 20px;
  right: 50px;
  z-index: 2;
}
</style>
