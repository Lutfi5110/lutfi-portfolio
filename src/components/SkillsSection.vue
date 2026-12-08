<script setup>
defineProps({ skills: { type: Array, required: true } })
</script>

<template>
  <section id="skills" class="section">
    <div class="wrap">
      <div class="section-head"><h2>Skills</h2></div>
      <div class="grid">
        <div v-for="g in skills" :key="g.group" class="item">
          <span class="group">{{ g.group }}</span>
          <span class="items">{{ g.items }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding-top: 0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 16px; }
.item { border: 1px solid var(--line); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; gap: 6px; }
.group { font-weight: 700; color: var(--heading); }
.items { font-size: 15px; color: var(--muted); }
</style>
