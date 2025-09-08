<script setup>
import { ref } from 'vue'

const experiences = [
  {
    title: 'Junior Backend Developer',
    company: 'LCPay Sdn. Bhd.',
    location: 'Shah Alam, Selangor',
    period: 'March 2024 – Present',
    responsibilities: [
      'Wrote clean, maintainable backend code using the Laravel framework',
      'Developed and maintained RESTful APIs',
      'Designed, managed, and optimized MySQL databases',
      'Integrated third-party APIs into existing systems',
      'Collaborated with senior developers and the team lead',
      'Participated in code reviews and followed best practices',
      'Contributed to CI/CD processes',
    ],
  },
  {
    title: 'Trainer (Internship)',
    company: 'Aimsity Sdn. Bhd.',
    location: 'Georgetown, Pulau Pinang',
    period: 'April 2023 – June 2023',
    responsibilities: [
      'Conducted Scratch and GDevelop classes',
      'Monitored and assessed student progress',
      'Produced instructional videos and manuals',
      'Organized and facilitated workshops',
      'Led Scratch and GDevelop competitions',
    ],
  },
  {
    title: 'Technician (Internship)',
    company: 'MS Computer',
    location: 'Machang, Kelantan',
    period: 'August 2020 – October 2020',
    responsibilities: [
      'Installed and configured operating systems, software applications, and hardware components',
      'Diagnosed and repaired printer issues',
      'Provided customers with clear guidance on routine printer maintenance',
      'Handled IT helpdesk support via phone, email, and in-person',
    ],
  },
]

const education = [
  {
    degree: 'Bachelor of Computer Science (Hons)',
    institution: 'Universiti Teknologi MARA',
    location: 'Kuala Terengganu, Terengganu',
    period: 'March 2021 – July 2023',
    details: 'CGPA: 3.48',
  },
  {
    degree: 'Diploma in Computer Science',
    institution: 'Universiti Teknologi MARA',
    location: 'Machang, Kelantan',
    period: 'June 2018 – February 2021',
    details: 'CGPA: 3.52, MUET: Band 3',
  },
]

const activeTab = ref('experience')

function setActiveTab(tab) {
  activeTab.value = tab
}
</script>

<template>
  <div id="experience" class="py-16">
    <div class="bg-white rounded-lg shadow-md p-8">
      <h2 class="text-3xl font-bold mb-6 text-gray-800">Experience & Education</h2>

      <!-- Tabs Navigation -->
      <div class="mb-6 border-b border-gray-200">
        <div class="flex space-x-8">
          <button
            @click="setActiveTab('experience')"
            class="py-4 px-1 font-medium text-sm border-b-2 transition-colors duration-200 focus:outline-none"
            :class="
              activeTab === 'experience'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            "
          >
            Work Experience
          </button>
          <button
            @click="setActiveTab('education')"
            class="py-4 px-1 font-medium text-sm border-b-2 transition-colors duration-200 focus:outline-none"
            :class="
              activeTab === 'education'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            "
          >
            Education
          </button>
        </div>
      </div>

      <!-- Experience Tab -->
      <div v-if="activeTab === 'experience'">
        <div class="space-y-6">
          <div
            v-for="(exp, index) in experiences"
            :key="index"
            class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm"
          >
            <div class="mb-4">
              <h3 class="text-xl font-semibold text-gray-800">{{ exp.title }}</h3>
              <div class="flex flex-col md:flex-row md:justify-between mt-1">
                <p class="text-blue-600 font-medium">{{ exp.company }}, {{ exp.location }}</p>
                <p class="text-sm text-gray-500 mt-1 md:mt-0">{{ exp.period }}</p>
              </div>
            </div>
            <ul class="list-disc pl-5 space-y-1 text-gray-600">
              <li v-for="(resp, i) in exp.responsibilities" :key="i">
                {{ resp }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Education Tab -->
      <div v-if="activeTab === 'education'">
        <div class="space-y-6">
          <div
            v-for="(edu, index) in education"
            :key="index"
            class="bg-white rounded-lg border border-gray-200 p-6 shadow-sm"
          >
            <div class="mb-2">
              <h3 class="text-xl font-semibold text-gray-800">{{ edu.degree }}</h3>
              <div class="flex flex-col md:flex-row md:justify-between mt-1">
                <p class="text-blue-600 font-medium">{{ edu.institution }}, {{ edu.location }}</p>
                <p class="text-sm text-gray-500 mt-1 md:mt-0">{{ edu.period }}</p>
              </div>
            </div>
            <p class="text-gray-600">{{ edu.details }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
