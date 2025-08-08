<template>
  <v-container class="py-16">
    <!-- Section Header -->
    <div class="text-center mb-10">
      <h2 class="text-h5 font-weight-bold mb-2">サービス</h2>
      <div class="text-caption mb-4">SERVICE</div>
      <p class="text-body-1">
        Web3専門の半導体メーカーとして、<br />
        あらゆるモノにブロックチェーンを導入し、日本製品を再び世界の舞台に！
      </p>
    </div>

    <!-- Grid of Services -->
    <v-row dense>
      <v-col
        v-for="(service, index) in services"
        :key="index"
        cols="12"
        md="6"
      >
        <v-card flat class="service-card bg-none">
          <v-img :src="service.image" height="320" width="564">
            <div class="overlay-title">{{ service.title }}</div>
          </v-img>
          <v-card-text>{{ service.description }}</v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const services = [
  {
    title: 'Web3Maker®',
    image: '/coin.jpg',
    description: 'しるし製マイニングマシン「Web3Maker®」は、超省エネ＆極小です。経費で見えるのに、このリターンは革命的です…'
  },
  {
    title: 'Web3 Maker®アフィリエイト',
    image: '/coin.jpg',
    description: 'Web3 Maker®の販売・拡販によって、アフィリエイト報酬が得られる強力なプログラムを提供します。'
  },
  {
    title: 'NFT対応チップ',
    image: '/coin.jpg',
    description: 'NFTデバイスとの統合が容易な次世代Web3対応チップを提供。あらゆるIoT製品に応用可能です。'
  },
  {
    title: 'Web3クラウド基盤',
    image: '/coin.jpg',
    description: '国内外で信頼される、分散型クラウドインフラをサポート。高速・低コストのソリューションを展開。'
  },
  {
    title: '教育＆サポート',
    image: '/coin.jpg',
    description: 'Web3技術導入のための人材教育や技術サポートを幅広く提供。中小企業の導入も支援します。'
  },
  {
    title: '教育＆サポート',
    image: '/coin.jpg',
    description: 'Web3技術導入のための人材教育や技術サポートを幅広く提供。中小企業の導入も支援します。'
  },
]
</script>

<style scoped>
.service-card {
  border-radius: 10px;
  overflow: hidden;
}
.bg-none{
    background: none !important;
}

.overlay-title {
  position: absolute;
  bottom: 12px;
  left: 16px;
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.6);
}
</style>
