<template>
  <v-dialog v-model="visible" max-width="400">
    <v-card>
      <v-card-title class="text-h6">Confirm Delete</v-card-title>
      <v-card-text>Are you sure you want to delete this bug?</v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="visible = false">Cancel</v-btn>
        <v-btn color="red" @click="confirm">Delete</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
const props = defineProps({ modelValue: Boolean })
const emit = defineEmits(['update:modelValue', 'confirm'])

const visible = ref(props.modelValue)

watch(() => props.modelValue, (v) => visible.value = v)
watch(visible, (v) => emit('update:modelValue', v))

function confirm() {
  emit('confirm')
  visible.value = false
}
</script>
