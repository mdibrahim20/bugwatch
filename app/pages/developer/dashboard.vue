<script setup>
definePageMeta({
  middleware: ['auth'],
});

</script>

<template>
    <h1>Developer Dashboard</h1>
    <logout />
</template>