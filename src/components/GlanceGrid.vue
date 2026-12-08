<script setup>
defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section class="wrap glance" aria-label="At a glance">
    <div class="tile tile-accent">
      <span class="label">Now</span>
      <div><div class="big">{{ profile.glance.now.role }}</div><div class="sub">{{ profile.glance.now.where }}</div></div>
    </div>
    <div class="tile tile-soft">
      <span class="label">Developing since</span>
      <span class="year">{{ profile.glance.since }}</span>
    </div>
    <div class="tile tile-dark">
      <span class="label">Payments</span>
      <div><div class="big">{{ profile.glance.payments.title }}</div><div class="sub">{{ profile.glance.payments.detail }}</div></div>
    </div>
    <div class="row">
      <div class="code" aria-label="Profile summary as code">
        <div class="code-bar"><i></i><i></i><i></i><span>lutfi.ts</span></div>
<pre><span class="k">const</span> lutfi = {
  role: <span class="s">"{{ profile.title }}"</span>,
  now: <span class="s">"Curamed Technologies"</span>,
  before: <span class="s">"Les' Copaque Production"</span>,
  stack: [<span class="s">"Spring Boot"</span>, <span class="s">"Laravel"</span>, <span class="s">"Vue"</span>],
  speaks: [<span class="s">"Malay"</span>, <span class="s">"English"</span>],
  openToWork: <span class="b">{{ profile.openToWork }}</span>,
};</pre>
      </div>
      <div class="tile tile-soft stack">
        <span class="label">Stack</span>
        <div class="chips"><span v-for="s in profile.stack" :key="s">{{ s }}</span></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.glance { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 16px; padding-bottom: clamp(56px, 7vw, 96px); }
.tile { border-radius: var(--radius); padding: 24px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; min-height: 160px; }
.tile-accent { background: var(--accent); color: #fff; }
.tile-accent .label, .tile-accent .sub { color: var(--accent-soft); }
.tile-soft { background: var(--panel); }
.tile-dark { background: var(--text); color: #fff; }
.tile-dark .label { color: #94a3b8; }
.tile-dark .sub { color: #cbd5e1; }
.label { font-size: 13px; color: var(--faint); }
.big { font-size: 22px; font-weight: 700; }
.sub { font-size: 14px; }
.year { font-size: 48px; font-weight: 800; line-height: 1; }
.row { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 16px; }
.code { flex: 1 1 420px; background: var(--code-bg); border-radius: var(--radius); overflow: hidden; }
.code-bar { display: flex; align-items: center; gap: 8px; padding: 12px 18px; border-bottom: 1px solid #222838; }
.code-bar i { width: 10px; height: 10px; border-radius: 50%; background: #3a4152; }
.code-bar span { margin-left: 8px; font: 13px var(--mono); color: #8892a8; }
pre { margin: 0; padding: 20px 24px; font: 14px/1.75 var(--mono); color: #e7eaf0; overflow-x: auto; }
.k { color: #c792ea; } .s { color: #a5e3a0; } .b { color: #7fb5ff; }
.stack { flex: 1 1 420px; justify-content: center; gap: 14px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips span { font-size: 14px; font-weight: 500; padding: 7px 12px; background: #fff; border-radius: 8px; }
</style>
