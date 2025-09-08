<script setup>
import { ref, computed } from 'vue'

// Sample portfolio projects - you can replace these with your actual projects
const projects = [
  {
    id: 1,
    title: 'LCPay Payment Gateway',
    category: 'Web Development',
    technologies: ['Laravel', 'MySQL', 'RESTful API', 'Vue.js'],
    description:
      'Developed backend services for a payment gateway system, implementing secure transaction processing and integration with multiple payment providers.',
    image: 'payment-gateway.jpg',
    link: '#',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    technologies: ['Laravel', 'Inertia.js', 'MySQL', 'TailwindCSS'],
    description:
      'Built a full-featured e-commerce platform with product management, shopping cart, and checkout functionality.',
    image: 'ecommerce.jpg',
    link: '#',
  },
  {
    id: 3,
    title: 'Educational Game Platform',
    category: 'Game Development',
    technologies: ['GDevelop', 'JavaScript'],
    description:
      'Created interactive educational games for children to learn programming concepts through play.',
    image: 'educational-game.jpg',
    link: '#',
  },
  {
    id: 4,
    title: 'Inventory Management System',
    category: 'Web Application',
    technologies: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    description:
      'Developed an inventory management system for tracking products, orders, and stock levels.',
    image: 'inventory.jpg',
    link: '#',
  },
  {
    id: 5,
    title: 'Personal Blog',
    category: 'Web Development',
    technologies: ['WordPress', 'PHP', 'MySQL', 'Custom Theme'],
    description:
      'Designed and developed a personal blog with custom WordPress theme and functionality.',
    image: 'blog.jpg',
    link: '#',
  },
  {
    id: 6,
    title: 'Task Management App',
    category: 'Web Application',
    technologies: ['Vue.js', 'Firebase', 'TailwindCSS'],
    description:
      'Built a task management application with real-time updates and user authentication.',
    image: 'task-app.jpg',
    link: '#',
  },
]

const categories = ['All', 'Web Development', 'Web Application', 'Game Development']
const activeCategory = ref('All')

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') {
    return projects
  }
  return projects.filter((project) => project.category === activeCategory.value)
})

function setCategory(category) {
  activeCategory.value = category
}
</script>

<template>
  <div id="portfolio" class="py-16">
    <!-- Header Section -->
    <section class="mb-12">
      <div class="bg-white rounded-lg shadow-md p-8">
        <h1 class="text-3xl font-bold mb-4 text-gray-800">My Portfolio</h1>
        <p class="text-lg text-gray-600 mb-8">
          Here are some of the projects I've worked on. Each project represents my skills and
          experience in different areas of development.
        </p>

        <!-- Category Filter -->
        <div class="mb-4">
          <div class="flex flex-wrap gap-3 justify-start">
            <button
              v-for="category in categories"
              :key="category"
              @click="setCategory(category)"
              class="px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none"
              :class="
                activeCategory === category
                  ? 'bg-blue-50 text-blue-600 border border-blue-200'
                  : 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100'
              "
            >
              {{ category }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="project in filteredProjects"
        :key="project.id"
        class="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300"
      >
        <!-- Project Image -->
        <div class="h-48 bg-gray-100 flex items-center justify-center">
          <!-- Placeholder for project image -->
          <div class="text-gray-500 text-xl font-semibold">
            {{ project.title }}
          </div>
        </div>

        <!-- Project Details -->
        <div class="p-6">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-xl font-bold text-gray-800">{{ project.title }}</h3>
            <span class="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-600 rounded-full">{{
              project.category
            }}</span>
          </div>

          <p class="text-gray-600 mb-4 text-sm">{{ project.description }}</p>

          <!-- Technologies -->
          <div class="mb-6">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(tech, index) in project.technologies"
                :key="index"
                class="inline-block px-2 py-1 bg-gray-50 border border-gray-200 rounded-md text-xs text-gray-700"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Project Link -->
          <a
            :href="project.link"
            class="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          >
            View Project
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <!-- No Projects Message -->
    <div
      v-if="filteredProjects.length === 0"
      class="bg-white rounded-lg shadow-md p-8 text-center mt-8"
    >
      <p class="text-lg text-gray-600">No projects found in this category.</p>
    </div>
  </div>
</template>
