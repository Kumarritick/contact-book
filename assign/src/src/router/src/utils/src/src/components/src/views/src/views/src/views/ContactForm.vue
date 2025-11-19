<template>
  <section>
    <h2>{{ mode === 'create' ? 'New Contact' : 'Edit Contact' }}</h2>

    <form @submit.prevent="submit">
      <label>First name
        <input v-model="form.firstName" required />
      </label>
      <label>Last name
        <input v-model="form.lastName" required />
      </label>
      <label>Email
        <input v-model="form.email" type="email" required />
      </label>
      <label>Phone
        <input v-model="form.phone" />
      </label>
      <label>Notes
        <textarea v-model="form.notes"></textarea>
      </label>

      <div class="buttons">
        <button type="submit" class="btn">{{ submitLabel }}</button>
        <router-link :to="cancelTo">Cancel</router-link>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { loadContacts, saveContacts, generateId } from '../utils/storage'

const props = defineProps({ mode: String, id: String })
const router = useRouter()
const form = ref({ firstName: '', lastName: '', email: '', phone: '', notes: '' })

onMounted(() => {
  if (props.mode === 'edit' && props.id) {
    const found = loadContacts().find(c => c.id === props.id)
    if (found) Object.assign(form.value, found)
  }
})

const submitLabel = props.mode === 'create' ? 'Create' : 'Save'
const cancelTo = props.mode === 'create' ? '/' : `/contacts/${props.id}`

function submit() {
  const list = loadContacts()
  if (props.mode === 'create') {
    const id = generateId()
    list.push({ id, ...form.value })
    saveContacts(list)
    router.push(`/contacts/${id}`)
  } else {
    const index = list.findIndex(c => c.id === props.id)
    if (index !== -1) {
      list[index] = { id: props.id, ...form.value }
      saveContacts(list)
      router.push(`/contacts/${props.id}`)
    }
  }
}
</script>

<style scoped>
form { display: flex; flex-direction: column; gap: 10px; max-width: 560px }
label { display: flex; flex-direction: column; font-size: 14px }
input, textarea { padding: 8px; border-radius: 6px; border: 1px solid #ddd }
.buttons { margin-top: 12px; display: flex; gap: 12px; align-items: center }
.btn { padding: 8px 12px; border-radius: 6px }
</style>
