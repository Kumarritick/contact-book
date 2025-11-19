<template>
  <div class="app">
    <HeaderBar />
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import HeaderBar from './components/HeaderBar.vue'
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: 24px auto;
  padding: 0 16px;
}
.app {
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}
</style>
