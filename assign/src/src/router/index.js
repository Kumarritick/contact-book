import { createRouter, createWebHistory } from 'vue-router'
import ContactList from '../views/ContactList.vue'
import ContactDetails from '../views/ContactDetails.vue'
import ContactForm from '../views/ContactForm.vue'

const routes = [
  { path: '/', name: 'Home', component: ContactList },
  { path: '/contacts/new', name: 'NewContact', component: ContactForm, props: { mode: 'create' } },
  { path: '/contacts/:id', name: 'Details', component: ContactDetails, props: true },
  { path: '/contacts/:id/edit', name: 'EditContact', component: ContactForm, props: route => ({ mode: 'edit', id: route.params.id }) }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
