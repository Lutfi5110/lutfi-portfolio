<script setup>
defineProps({ projects: { type: Array, required: true } })
</script>

<template>
  <section id="projects" class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Projects</h2>
        <p>Systems I built or worked on, and my part in each.</p>
      </div>
      <div class="grid">
        <article v-for="p in projects" :key="p.name" class="card">
          <div class="top"><h3>{{ p.name }}</h3><span class="when">{{ p.when }}</span></div>
          <p>{{ p.what }}</p>
          <p><strong>My part:</strong> {{ p.part }}</p>
          <div class="tags"><span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span></div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 16px; }
.card { border: 1px solid var(--line); border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 12px; transition: border-color 0.15s, transform 0.15s; }
.card:hover { border-color: var(--accent); transform: translateY(-2px); }
.top { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 12px; }
h3 { font-size: 20px; line-height: 1.25; font-weight: 700; }
.when { font-size: 13px; color: var(--faint); white-space: nowrap; }
p { font-size: 15px; color: var(--body); }
strong { color: var(--accent); }
.tags { margin-top: auto; padding-top: 4px; }
.tag { background: var(--panel); color: var(--body); }
</style>
