<script setup>
import { RouterView } from 'vue-router'
import TheHeader from '@/components/TheHeader.vue'
import TheFooter from '@/components/TheFooter.vue'
</script>

<template>
  <div class="app-root">
    <TheHeader />
    <main class="app-main">
      <RouterView />
    </main>
    <TheFooter />
  </div>
</template>

<style>
html,
body,
#app {
  min-height: 100vh;
  margin: 0;
}

body {
  background-color: #f8f7f3;
}

.app-root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-main {
  flex: 1;
}
</style>