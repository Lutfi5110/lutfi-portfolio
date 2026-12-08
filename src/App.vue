<script setup>
import { profile } from './data/profile.js'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import GlanceGrid from './components/GlanceGrid.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <NavBar :profile="profile" />
  <main>
    <HeroSection :profile="profile" />
    <GlanceGrid :profile="profile" />
    <ExperienceSection :jobs="profile.jobs" />
    <ProjectsSection :projects="profile.projects" />
    <SkillsSection :skills="profile.skills" />
    <AboutSection :profile="profile" />
    <ContactSection :profile="profile" />
  </main>
  <footer class="footer wrap">
    <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
    <span>{{ profile.location }}</span>
  </footer>
</template>
