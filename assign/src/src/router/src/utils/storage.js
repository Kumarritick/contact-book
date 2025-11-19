const KEY = 'contact_book_contacts_v1'

export function loadContacts() {
  const raw = localStorage.getItem(KEY)
  try {
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('Failed to parse contacts', e)
    return []
  }
}

export function saveContacts(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}
