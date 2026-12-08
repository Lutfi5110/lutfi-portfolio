<script setup>
defineProps({ jobs: { type: Array, required: true } })
</script>

<template>
  <section id="experience" class="band section">
    <div class="wrap">
      <div class="section-head">
        <h2>Experience</h2>
        <p>Where I've worked and what I did. The products belong to their companies, and the code is private.</p>
      </div>
      <div class="list">
        <article v-for="j in jobs" :key="j.dates + j.role" class="job">
          <div class="meta">
            <span class="dates">{{ j.dates }}</span>
            <h3>{{ j.role }}</h3>
            <span class="company">{{ j.company }}</span>
            <span class="team">{{ j.team }}</span>
          </div>
          <div class="detail">
            <ul><li v-for="p in j.points" :key="p">{{ p }}</li></ul>
            <div class="tags"><span v-for="s in j.stack" :key="s" class="tag">{{ s }}</span></div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.band { background: var(--band); border-block: 1px solid var(--line); }
.list { display: flex; flex-direction: column; gap: 16px; }
.job { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 28px; display: flex; flex-wrap: wrap; gap: 24px 48px; }
.meta { flex: 1 1 260px; display: flex; flex-direction: column; gap: 4px; }
.dates, .team { font-size: 13px; color: var(--faint); }
.team { font-size: 14px; }
h3 { font-size: 22px; line-height: 1.2; font-weight: 700; }
.company { font-size: 15px; font-weight: 600; color: var(--accent); }
.detail { flex: 2 1 420px; display: flex; flex-direction: column; gap: 14px; }
ul { padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 15px; color: var(--body); }
</style>
