<script setup>
import Navbar from '@/components/fun/Navbar.vue';
import HeroBanner from '@/components/fun/HeroBanner.vue';
import ServiceSection from '@/components/fun/ServiceSection.vue';
import SocialIcons from '@/components/fun/SocialIcons.vue';
import NewsSection from '@/components/fun/NewsSection.vue';
import AffiliateBanner from '@/components/fun/AffiliateBanner.vue';
import FutureVision from '@/components/fun/FutureVision.vue';

definePageMeta({
    layout: 'blank'
})

</script>

<template>
    <v-app>
        <Navbar />
        <HeroBanner />
        <ServiceSection />
        <SocialIcons />
        <NewsSection/>
        <AffiliateBanner />
        <FutureVision />
    </v-app>
</template>