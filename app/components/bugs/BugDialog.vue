<script setup>
const props = defineProps({
  modelValue: Boolean,
  bug: Object,
})
const emit = defineEmits(['update:modelValue', 'saved'])

const visible = ref(false)
const formRef = ref(null)

const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
const statuses = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']

const form = ref({
  title: '',
  description: '',
  priority: 'MEDIUM',
  status: 'OPEN',
  dueDate: ''
})

const isEdit = computed(() => !!props.bug?.id)

watch(() => props.modelValue, (v) => {
  visible.value = v
  if (props.bug) {
    form.value = {
      title: props.bug.title,
      description: props.bug.description,
      priority: props.bug.priority,
      status: props.bug.status,
      dueDate: props.bug.dueDate?.split('T')[0] || ''
    }
  } else {
    form.value = {
      title: '',
      description: '',
      priority: 'MEDIUM',
      status: 'OPEN',
      dueDate: ''
    }
  }
})

watch(visible, (v) => emit('update:modelValue', v))

async function save() {
  const method = isEdit.value ? 'PUT' : 'POST'
  const url = isEdit.value ? `/api/bugs/${props.bug.id}` : '/api/bugs'

  const { error } = await useFetch(url, {
    method,
    body: form.value,
    credentials: 'include'
  })

  if (!error.value) {
    emit('saved')
    visible.value = false
  } else {
    alert('Failed to save bug')
  }
}

function cancel() {
  visible.value = false
}
</script>

<template>
  <v-dialog v-model="visible" max-width="600">
    <v-card>
      <v-card-title>{{ isEdit ? 'Edit Bug' : 'New Bug' }}</v-card-title>

      <v-card-text>
        <v-form ref="formRef" @submit.prevent="save">
          <v-text-field v-model="form.title" label="Title" required class="mb-3" />
          <v-textarea v-model="form.description" label="Description" class="mb-3" />
          <v-select v-model="form.priority" :items="priorities" label="Priority" required class="mb-3" />
          <v-select v-model="form.status" :items="statuses" label="Status" required class="mb-3" />
          <v-text-field v-model="form.dueDate" label="Due Date" type="date" class="mb-3" />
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


