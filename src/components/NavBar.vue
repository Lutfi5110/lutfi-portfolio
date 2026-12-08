<script setup>
defineProps({ profile: { type: Object, required: true } })
const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
]
</script>

<template>
  <header class="nav-bar">
    <nav class="wrap nav">
      <a href="#top" class="logo">{{ profile.shortName }}<span>.</span></a>
      <div class="links">
        <a v-for="l in links" :key="l.href" :href="l.href" class="link">{{ l.label }}</a>
        <a href="#contact" class="contact">Contact</a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav-bar { position: sticky; top: 0; z-index: 10; background: rgba(255,255,255,0.92); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
.nav { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding-block: 14px; }
.logo { font-weight: 800; font-size: 22px; color: var(--heading); text-decoration: none; }
.logo span { color: var(--accent); }
.links { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; font-size: 15px; }
.link { padding: 10px 14px; color: var(--muted); text-decoration: none; }
.link:hover { color: var(--accent); }
.contact { padding: 10px 18px; background: var(--heading); color: #fff; text-decoration: none; font-weight: 600; border-radius: 8px; }
.contact:hover { background: var(--accent); color: #fff; }
@media (max-width: 600px) { .link { display: none; } }
</style>
