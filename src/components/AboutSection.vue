<script setup>
import { ref } from 'vue'

const skills = [
  {
    category: 'Web Development',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'PHP',
      'Laravel',
      'Vue.js',
      'Inertia.js',
      'WordPress',
      'SQL',
    ],
  },
  { category: 'UI Frameworks', items: ['Bootstrap', 'TailwindCSS', 'Vuetify'] },
  { category: 'Other Languages', items: ['C++', 'Java'] },
  { category: 'DevOps', items: ['Docker', 'AWS EC2', 'AWS ECS'] },
  { category: 'Project Management', items: ['ClickUp', 'Git', 'GitHub'] },
]

const activeTab = ref('about')
</script>

<template>
  <div id="about" class="py-16">
    <!-- Hero Section -->
    <section class="mb-12">
      <div class="bg-white rounded-lg shadow-md p-8 md:p-12">
        <div class="flex flex-col md:flex-row items-center">
          <div class="md:w-1/3 mb-8 md:mb-0">
            <div
              class="w-48 h-48 mx-auto rounded-full overflow-hidden shadow-md border-4 border-white"
            >
              <!-- Placeholder for profile image -->
              <div
                class="w-full h-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold"
              >
                L
              </div>
            </div>
          </div>
          <div class="md:w-2/3 md:pl-8">
            <h1 class="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Nik Muhammad Lutfi Bin Mat Zin
            </h1>
            <h2 class="text-xl md:text-2xl text-blue-600 font-semibold mb-4">Backend Developer</h2>
            <p class="mb-6 text-lg text-gray-600">
              Driven and committed Backend Developer with a strong passion for learning and
              exploring new technologies. Enthusiastic about building reliable, high-performing
              systems and solving real-world challenges through smart backend solutions.
            </p>
            <div class="flex flex-wrap gap-3">
              <a
                href="mailto:lutfimatzin51@gmail.com"
                class="inline-flex items-center px-4 py-2 border border-gray-200 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5 mr-2 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Email
              </a>
              <a
                href="tel:+60148172027"
                class="inline-flex items-center px-4 py-2 border border-gray-200 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5 mr-2 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Phone
              </a>
              <a
                href="#contact"
                class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Content -->
    <div class="bg-white rounded-lg shadow-md p-8">
      <h2 class="text-2xl font-bold mb-6 text-gray-800">Skills</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="(skill, index) in skills"
          :key="index"
          class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm"
        >
          <h3 class="text-xl font-semibold mb-4 text-blue-600">{{ skill.category }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(item, i) in skill.items"
              :key="i"
              class="inline-block px-3 py-1 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-700"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>

      <div class="mt-8">
        <h2 class="text-2xl font-bold mb-6 text-gray-800">Languages</h2>
        <div class="flex flex-col md:flex-row gap-4">
          <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm flex-1">
            <h3 class="text-xl font-semibold mb-2 text-gray-800">Bahasa Melayu</h3>
            <p class="text-gray-600">Native</p>
          </div>
          <div class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm flex-1">
            <h3 class="text-xl font-semibold mb-2 text-gray-800">English</h3>
            <p class="text-gray-600">Proficient</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
