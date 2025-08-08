<template>
  <v-dialog v-model="visible" max-width="600">
    <v-card>
      <v-card-title>{{ form.id ? 'Edit Bug' : 'New Bug' }}</v-card-title>
      <v-card-text>
        <v-form ref="formRef" @submit.prevent="save">
          <v-text-field v-model="form.title" label="Title" required />
          <v-textarea v-model="form.description" label="Description" />

          <v-select v-model="form.priority" :items="['CRITICAL', 'HIGH', 'MEDIUM']" label="Priority" required />
          <v-select v-model="form.status" :items="['OPEN', 'IN_PROGRESS', 'CLOSED']" label="Status" required />

          <v-text-field
            v-model="form.dueDate"
            label="Due Date"
            type="date"
          />
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn text @click="cancel">Cancel</v-btn>
        <v-btn color="primary" @click="save">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  bug: Object,
})
const emit = defineEmits(['update:modelValue', 'saved'])

const visible = ref(false)
const formRef = ref(null)
const form = ref({})

watch(() => props.modelValue, (v) => {
  visible.value = v
  form.value = props.bug ? { ...props.bug } : {
    title: '',
    description: '',
    priority: 'MEDIUM',
    status: 'OPEN',
    dueDate: ''
  }
})

watch(visible, (val) => {
  emit('update:modelValue', val)
})

async function save() {
  const method = form.value.id ? 'PUT' : 'POST'
  const url = form.value.id ? `/api/bugs/${form.value.id}` : '/api/bugs'

  const { error } = await useFetch(url, {
    method,
    body: form.value,
    credentials: 'include'
  })

  if (!error.value) {
    emit('saved')
    visible.value = false
  } else {
    alert('❌ Failed to save bug')
  }
}

function cancel() {
  visible.value = false
}
</script>
