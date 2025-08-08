
// components/bugs/BugForm.vue
<template>
  <v-form @submit.prevent="handleSubmit">
    <v-text-field v-model="form.title" label="Title" required class="mb-3" />
    <v-textarea v-model="form.description" label="Description" required class="mb-3" />
    <v-select v-model="form.status" :items="statuses" label="Status" required class="mb-3" />
    <v-select v-model="form.priority" :items="priorities" label="Priority" required class="mb-3" />
    <v-text-field
  v-model="form.dueDate"
  label="Due Date"
  type="date"
  required
  class="mb-3"
/>

    <v-btn type="submit" color="primary" block>{{ isEdit ? 'Update' : 'Create' }} Bug</v-btn>
  </v-form>
</template>

<script setup>
const props = defineProps({ bug: Object })
const emit = defineEmits(['saved'])

const form = reactive({
  title: props.bug?.title || '',
  description: props.bug?.description || '',
  status: props.bug?.status || 'OPEN',
  priority: props.bug?.priority || 'MEDIUM',
  dueDate: props.bug?.dueDate
    ? new Date(props.bug.dueDate).toISOString().split('T')[0]
    : ''
})


const statuses = ['OPEN', 'IN_PROGRESS', 'CLOSED']
const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

const isEdit = computed(() => !!props.bug?.id)

const handleSubmit = async () => {
  const url = isEdit.value ? `/api/bugs/${props.bug.id}` : '/api/bugs'
  const method = isEdit.value ? 'PUT' : 'POST'

  const { error } = await useFetch(url, {
    method,
    body: form,
    credentials: 'include',
  })

  if (!error.value) emit('saved')
}
</script>
