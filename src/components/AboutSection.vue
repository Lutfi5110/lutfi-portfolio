<script setup>
defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section id="about" class="wrap about">
    <div class="box">
      <h2>About</h2>
      <p v-for="p in profile.about" :key="p">{{ p }}</p>
      <p class="small"><strong>Languages:</strong> {{ profile.languages }}</p>
    </div>
    <div class="box">
      <h2>Education</h2>
      <div v-for="e in profile.education" :key="e.title" class="edu">
        <span class="t">{{ e.title }}</span><span class="w">{{ e.where }}</span>
      </div>
      <div class="edu split">
        <span class="t">Internships</span><span class="w">{{ profile.internships }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 16px; padding-bottom: clamp(56px, 7vw, 96px); }
.box { background: var(--panel); border-radius: var(--radius); padding: clamp(24px, 3vw, 40px); display: flex; flex-direction: column; gap: 14px; }
h2 { font-size: 32px; line-height: 1.1; font-weight: 800; }
p { color: var(--body); }
.small { font-size: 15px; color: var(--muted); }
.edu { display: flex; flex-direction: column; gap: 2px; }
.split { border-top: 1px solid #dbe2ea; padding-top: 14px; }
.t { font-weight: 700; color: var(--heading); }
.w { font-size: 15px; color: var(--muted); }
</style>
