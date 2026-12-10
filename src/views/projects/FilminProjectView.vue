<template>
  <section class="view-section project-page">
    <div class="back-arrow" @click="router.push('/projects')" title="Back to Projects">
      <svg class="svg-arrow" width="3rem" height="3rem" viewBox="0 0 48 48" fill="none">
        <path d="M30 36L18 24L30 12" stroke="#FF8C00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <div class="header-block">
      <h1>Filmin — Staging Validation &amp; API/Data QA</h1>
      <p class="subtitle">Streaming Platform Reliability · Cypress · PostgreSQL · Web, API &amp; TV Emulation (Sep 2020 – Feb 2022)</p>
    </div>

    <div class="diagram-card">
      <svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Filmin Staging Content Validation and Data Workflow">
        <rect width="820" height="250" fill="#121a21" rx="12" />
        <text x="26" y="34" fill="#2fb8c8" font-size="14" font-weight="700" font-family="monospace">PRODUCTION STREAMING PLATFORM QUALITY WORKFLOW</text>

        <rect x="26" y="60" width="236" height="78" rx="10" fill="#1b2833" stroke="#2fb8c8" stroke-width="1.8" />
        <text x="144" y="88" fill="#fff" font-size="13.5" font-weight="700" text-anchor="middle">Cypress Staging Checks</text>
        <text x="144" y="110" fill="#9fb6c4" font-size="11" text-anchor="middle">Verify newly added media renders</text>
        <text x="144" y="126" fill="#9fb6c4" font-size="11" text-anchor="middle">Detect missing/lost video entries</text>

        <rect x="292" y="60" width="236" height="78" rx="10" fill="#1b2833" stroke="#ff9800" stroke-width="1.8" />
        <text x="410" y="88" fill="#ff9800" font-size="13.5" font-weight="700" text-anchor="middle">Web · API · TV Testing</text>
        <text x="410" y="110" fill="#d6dfe6" font-size="11" text-anchor="middle">Login &amp; catalogue validation</text>
        <text x="410" y="126" fill="#d6dfe6" font-size="11" text-anchor="middle">Browser-emulated TV clients</text>

        <rect x="558" y="60" width="236" height="78" rx="10" fill="#1b2833" stroke="#2fb8c8" stroke-width="1.8" />
        <text x="676" y="88" fill="#fff" font-size="13.5" font-weight="700" text-anchor="middle">PostgreSQL &amp; Escalations</text>
        <text x="676" y="110" fill="#9fb6c4" font-size="11" text-anchor="middle">SQL inspection in QA workflows</text>
        <text x="676" y="126" fill="#9fb6c4" font-size="11" text-anchor="middle">AutoHotkey for escalated issues</text>

        <rect x="26" y="162" width="768" height="64" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5" />
        <text x="44" y="188" fill="#6ce0ee" font-size="12.5" font-weight="700" font-family="monospace">Transferable Backend &amp; Reliability Experience</text>
        <text x="44" y="210" fill="#c2ccd4" font-size="11.5">Hands-on exposure to production web APIs, relational data inspection in PostgreSQL, and cross-team engineering triage.</text>
      </svg>
    </div>

    <div class="cards-grid">
      <article class="detail-card">
        <h3>Automated Staging Content Validation (Cypress)</h3>
        <p>Built Cypress checks in staging to confirm newly ingested media rendered properly and to catch missing video content before reaching end users.</p>
      </article>
      <article class="detail-card">
        <h3>Web, API &amp; Emulated TV Functionality</h3>
        <p>Tested core streaming platform functionality across website, API endpoints (including login and catalogue flows), and smart-TV applications via browser emulation.</p>
      </article>
      <article class="detail-card">
        <h3>PostgreSQL &amp; Technical Escalations</h3>
        <p>Used PostgreSQL in day-to-day QA investigations and applied AutoHotkey utilities when troubleshooting technical issues escalated between developers and support.</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style scoped>
.project-page {
  position: relative;
  max-width: 1040px;
  margin: 0 auto;
}
.back-arrow {
  position: absolute;
  top: 0.4rem;
  left: 0.6rem;
  cursor: pointer;
  transition: transform 0.2s;
}
.back-arrow:hover {
  transform: scale(1.1);
}
.header-block {
  text-align: center;
  padding: 0 3rem;
  margin-bottom: 1.6rem;
}
.header-block h1 {
  color: #fff;
  margin: 0 0 0.4rem 0;
  font-size: clamp(1.9rem, 3.8vw, 2.5rem);
}
.subtitle {
  color: #b0b8c1;
  margin: 0;
}
.diagram-card {
  margin-bottom: 2rem;
}
.diagram-card svg {
  width: 100%;
  border-radius: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.3);
}
.cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.4rem;
}
@media (min-width: 760px) {
  .cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
.detail-card {
  background: #1a2128;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.9rem;
  padding: 1.25rem;
}
.detail-card h3 {
  color: rgba(255, 140, 0, 0.95);
  margin: 0 0 0.5rem 0;
  font-size: 1.08rem;
}
.detail-card p {
  color: #cbd5df;
  line-height: 1.56;
  margin: 0;
  font-size: 0.94rem;
}
</style>
