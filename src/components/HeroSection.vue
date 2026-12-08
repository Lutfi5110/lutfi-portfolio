<script setup>
defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section id="top" class="hero wrap">
    <div class="photo">
      <img v-if="profile.photo" :src="profile.photo" :alt="`Photo of ${profile.name}`" />
      <span v-else>Your photo</span>
    </div>
    <span v-if="profile.openToWork" class="badge"><span class="dot"></span>Open to new roles · {{ profile.location }}</span>
    <h1>{{ profile.name }}</h1>
    <p class="tagline">
      {{ profile.title }} building <span>hospital integrations</span> and <span>payment systems</span>.
    </p>
    <p class="summary">{{ profile.summary }}</p>
    <div class="actions">
      <a href="#experience" class="btn btn-primary">View experience</a>
      <a v-if="profile.cv" :href="profile.cv" class="btn btn-ghost" download>Download CV</a>
      <a v-else href="#contact" class="btn btn-ghost">Get in touch</a>
    </div>
  </section>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; align-items: center; gap: 22px; text-align: center; padding-top: clamp(56px, 8vw, 104px); padding-bottom: clamp(40px, 5vw, 64px); max-width: 900px; }
.photo { width: 128px; height: 128px; border-radius: 50%; overflow: hidden; background: var(--line); border: 4px solid #fff; box-shadow: 0 0 0 2px var(--border); display: flex; align-items: center; justify-content: center; font-size: 13px; color: var(--faint); }
.photo img { width: 100%; height: 100%; object-fit: cover; }
.badge { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: #047857; background: #e7f7ef; border-radius: 999px; padding: 6px 14px; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: #10b981; animation: pulse 1.6s ease-in-out infinite; }
h1 { font-size: clamp(40px, 6vw, 64px); line-height: 1.05; font-weight: 800; color: var(--text); text-wrap: balance; }
.tagline { font-size: clamp(20px, 2.4vw, 26px); line-height: 1.35; font-weight: 600; color: var(--heading); text-wrap: balance; }
.tagline span { color: var(--accent); }
.summary { font-size: 18px; color: var(--muted); max-width: 640px; }
.actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
</style>
