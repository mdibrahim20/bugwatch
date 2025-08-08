<template>
  <v-data-table
    :items="bugs"
    :headers="headers"
    item-value="id"
    class="elevation-2"
    dense
    :loading="loading"
  >
    <template #loading>
      <v-skeleton-loader type="table-row@5" />
    </template>

    <template #item.status="{ item }">
      <v-chip :color="statusColor(item.status)" small>{{ item.status }}</v-chip>
    </template>

    <template #item.priority="{ item }">
      <v-chip :color="priorityColor(item.priority)" small>{{ item.priority }}</v-chip>
    </template>

    <template #item.createdAt="{ item }">
      {{ formatDate(item.createdAt) }}
    </template>

    <template #item.actions="{ item }">
      <v-btn icon @click="$emit('edit', item)">
        <v-icon>mdi-pencil</v-icon>
      </v-btn>
      <v-btn icon @click="$emit('delete', item)">
        <v-icon>mdi-delete</v-icon>
      </v-btn>
    </template>
  </v-data-table>
</template>

<script setup>
const props = defineProps({
  bugs: Array,
  loading: Boolean
})
const emit = defineEmits(['edit', 'delete'])

const headers = [
  { title: 'Title', key: 'title' },
  { title: 'Priority', key: 'priority' },
  { title: 'Status', key: 'status' },
  { title: 'Created', key: 'createdAt' },
  { title: 'Actions', key: 'actions', sortable: false },
]

function statusColor(status) {
  return status === 'OPEN' ? 'red'
    : status === 'IN_PROGRESS' ? 'orange'
    : status === 'CLOSED' ? 'green'
    : 'grey'
}

function priorityColor(priority) {
  return priority === 'CRITICAL' ? 'red'
    : priority === 'HIGH' ? 'orange'
    : priority === 'MEDIUM' ? 'blue'
    : 'grey'
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}
</script>
