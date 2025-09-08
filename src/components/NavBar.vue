<script setup>
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const navItems = [
  { name: 'About', path: '#about' },
  { name: 'Experience', path: '#experience' },
  { name: 'Portfolio', path: '#portfolio' },
  { name: 'Contact', path: '#contact' },
]

const isActive = (path) => {
  if (!path.startsWith('#')) return false
  const currentHash = window.location.hash || '#about'
  return currentHash === path
}

const scrollToSection = (path) => {
  isMobileMenuOpen.value = false

  if (!path.startsWith('#')) return

  const targetId = path.substring(1)
  const targetElement = document.getElementById(targetId)

  if (targetElement) {
    targetElement.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <nav class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <a href="#about" class="text-xl font-bold text-blue-600">Lutfi</a>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex space-x-1">
          <a
            v-for="item in navItems"
            :key="item.name"
            :href="item.path"
            @click.prevent="scrollToSection(item.path)"
            class="px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200"
            :class="
              isActive(item.path)
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
            "
          >
            {{ item.name }}
          </a>
        </div>

        <!-- Contact Button (Desktop) -->
        <div class="hidden md:block">
          <a
            href="#contact"
            @click.prevent="scrollToSection('#contact')"
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Get in Touch
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button
            @click="toggleMobileMenu"
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                v-if="!isMobileMenuOpen"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isMobileMenuOpen" class="md:hidden py-3 border-t border-gray-100">
        <div class="flex flex-col space-y-2 px-2">
          <a
            v-for="item in navItems"
            :key="item.name"
            :href="item.path"
            @click.prevent="scrollToSection(item.path)"
            class="px-3 py-2 rounded-md text-base font-medium"
            :class="
              isActive(item.path)
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
            "
          >
            {{ item.name }}
          </a>

          <!-- Contact Button (Mobile) -->
          <a
            href="#contact"
            @click.prevent="scrollToSection('#contact')"
            class="mt-3 block px-3 py-2 rounded-md text-base font-medium text-center text-white bg-blue-600 hover:bg-blue-700"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>
