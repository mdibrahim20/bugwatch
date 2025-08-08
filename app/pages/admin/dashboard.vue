<script setup>
import BugTable from '@/components/bugs/BugTable.vue'
import BugDialog from '@/components/bugs/BugDialog.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'

const bugs = ref([])
const loading = ref(true)
const showDialog = ref(false)
const selectedBug = ref(null)
const showConfirm = ref(false)

onMounted(fetchBugs)


async function fetchBugs() {
  loading.value = true
  bugs.value = await $fetch('/api/bugs')
  loading.value = false
}

function editBug(bug) {
  selectedBug.value = bug
  showDialog.value = true
}

function deleteBug(bug) {
  selectedBug.value = bug
  showConfirm.value = true
}

async function confirmDelete() {
  await useFetch(`/api/bugs/${selectedBug.value.id}`, {
    method: 'DELETE',
    credentials: 'include'
  })
  await fetchBugs()
}
</script>

<template>
  <v-container>
    <BugTable :bugs="bugs" :loading="loading" @edit="editBug" @delete="deleteBug" />
    <v-btn color="primary" class="mb-4" @click="showDialog = true">
      <v-icon left>mdi-plus</v-icon> Add Bug
    </v-btn>


    <BugDialog v-model="showDialog" :bug="selectedBug" @saved="fetchBugs" />

    <ConfirmDialog v-model="showConfirm" @confirm="confirmDelete" />
  </v-container>
</template>
