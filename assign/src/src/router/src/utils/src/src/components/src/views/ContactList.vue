<template>
  <section>
    <div class="controls">
      <input v-model="query" placeholder="Search by first or last name" />
    </div>

    <ul class="list">
      <li v-for="contact in filteredSorted" :key="contact.id">
        <router-link :to="`/contacts/${contact.id}`">
          {{ contact.lastName }}, {{ contact.firstName }}
        </router-link>
        <small class="email">{{ contact.email }}</small>
      </li>
    </ul>

    <div v-if="filteredSorted.length === 0" class="empty">No contacts found.</div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { loadContacts } from '../utils/storage'

const query = ref('')
const contacts = ref([])

onMounted(() => {
  contacts.value = loadContacts()
})

const filteredSorted = computed(() => {
  const q = query.value.trim().toLowerCase()
  const filtered = contacts.value.filter(c => {
    if (!q) return true
    return (c.firstName || '').toLowerCase().includes(q) ||
           (c.lastName || '').toLowerCase().includes(q)
  })
  return filtered.slice().sort((a, b) => {
    return (a.lastName || '').localeCompare(b.lastName || '')
  })
})
</script>

<style scoped>
.controls { margin-bottom: 12px }
input { width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #ddd }
.list { list-style: none; padding: 0; margin: 0 }
.list li { padding: 10px 12px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between }
.email { color: #718096; font-size: 12px }
.empty { color: #718096; padding: 12px }
</style>
