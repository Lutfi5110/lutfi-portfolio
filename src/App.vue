<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <NavBar />
    <main class="container mx-auto px-4 py-8 max-w-7xl">
      <router-view />
    </main>
    <footer class="bg-white border-t border-gray-200 py-8 mt-16">
      <div class="container mx-auto px-4 max-w-7xl">
        <div class="text-center text-gray-500 text-sm">
          <p>{{ new Date().getFullYear() }} Lutfi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
</style>
