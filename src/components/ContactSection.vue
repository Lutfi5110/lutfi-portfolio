<script setup>
defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section id="contact" class="contact">
    <div class="inner">
      <h2>Let's work together.</h2>
      <a :href="`mailto:${profile.contact.email}`" class="email">{{ profile.contact.email }}</a>
      <div class="actions">
        <a v-if="profile.contact.linkedin" :href="profile.contact.linkedin" class="btn btn-light" target="_blank" rel="noopener">LinkedIn</a>
        <a v-if="profile.contact.github" :href="profile.contact.github" class="btn btn-light" target="_blank" rel="noopener">GitHub</a>
        <a v-if="profile.cv" :href="profile.cv" class="btn btn-outline-light" download>Download CV</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { background: var(--heading); color: #fff; padding: clamp(56px, 7vw, 88px) max(5vw, 16px); text-align: center; }
.inner { max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 18px; }
h2 { color: #fff; font-size: clamp(32px, 4vw, 44px); line-height: 1.1; font-weight: 800; }
.email { font-size: 18px; color: var(--accent-soft); }
.email:hover { color: #fff; }
.actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
</style>
