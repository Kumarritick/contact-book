<template>
  <header class="header">
    <div class="wrap">
      <h1 class="title">Contact Book</h1>
      <nav>
        <router-link to="/">All</router-link>
        <router-link to="/contacts/new">New Contact</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(90deg, #2b6cb0, #2c7a7b);
  color: white;
  padding: 14px 0;
}
.wrap {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
}
.title {
  margin: 0;
  font-size: 20px;
}
nav a {
  color: rgba(255, 255, 255, 0.95);
  margin-left: 12px;
  text-decoration: none;
}
</style>
