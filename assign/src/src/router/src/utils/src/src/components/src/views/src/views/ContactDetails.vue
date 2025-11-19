<template>
  <section v-if="contact">
    <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
    <p><strong>Email:</strong> {{ contact.email }}</p>
    <p v-if="contact.phone"><strong>Phone:</strong> {{ contact.phone }}</p>
    <p v-if="contact.notes"><strong>Notes:</strong> {{ contact.notes }}</p>

    <div class="actions">
      <router-link :to="`/contacts/${contact.id}/edit`" class="btn">Edit</router-link>
      <button class="btn danger" @click="remove">Delete</button>
      <router-link to="/">Back</router-link>
    </div>
  </section>

  <div v-else>
    <p>Contact not found.</p>
    <router-link to="/">Back to list</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loadContacts, saveContacts } from '../utils/storage'

const route = useRoute()
const router = useRouter()
const contact = ref(null)

onMounted(() => {
  const list = loadContacts()
  contact.value = list.find(c => c.id === route.params.id)
})

function remove() {
  if (!confirm('Delete this contact?')) return
  const list = loadContacts().filter(c => c.id !== route.params.id)
  saveContacts(list)
  router.push('/')
}
</script>

<style scoped>
.actions { margin-top: 18px; display: flex; gap: 12px; align-items: center }
.btn { padding: 8px 12px; border-radius: 6px; text-decoration: none; border: none }
.btn.danger { background: #e53e3e; color: white }
.btn:not(.danger) { background: #edf2f7 }
</style>
