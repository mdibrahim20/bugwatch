<template>
  <v-icon small @click="$emit('edit', bug)">mdi-pencil</v-icon>
  <v-icon small @click="$emit('delete', bug)">mdi-delete</v-icon>
</template>

<script setup>
defineProps({ bug: Object })
defineEmits(['edit', 'delete'])
</script>
