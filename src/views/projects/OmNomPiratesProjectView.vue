<template>
  <section class="view-section project-page">
    <div class="back-arrow" @click="router.push('/projects')" title="Back to Projects">
      <svg class="svg-arrow" width="3rem" height="3rem" viewBox="0 0 48 48" fill="none">
        <path d="M30 36L18 24L30 12" stroke="#FF8C00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <div class="header-block">
      <h1>Om Nom Pirates &amp; SNGULAR Titles</h1>
      <p class="subtitle">Commercial Mobile Auto-Battler &amp; Museum Unity Applications · SNGULAR (Feb 2022 – Mar 2024)</p>
    </div>

    <div class="trailer-container">
      <iframe
        src="https://www.youtube.com/embed/DX_WiFLyFMI"
        title="Om Nom Pirates Gameplay Video"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>

    <h2 class="section-heading">Key Engineering Contributions</h2>

    <div class="cards-grid">
      <article class="detail-card">
        <div class="mini-visual">
          <svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="120" fill="#131c24" rx="8" />
            <rect x="16" y="38" width="96" height="44" rx="6" fill="#1d2d3a" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="64" y="64" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Designer Sheet</text>
            <text x="126" y="64" fill="#ff9800" font-size="16" text-anchor="middle">→</text>
            <rect x="140" y="38" width="96" height="44" rx="6" fill="#1d2d3a" stroke="#ff9800" stroke-width="1.6" />
            <text x="188" y="64" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Level Generator</text>
            <text x="250" y="64" fill="#ff9800" font-size="16" text-anchor="middle">→</text>
            <rect x="264" y="38" width="80" height="44" rx="6" fill="#1d2d3a" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="304" y="64" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Runtime</text>
          </svg>
        </div>
        <h3>Procedural Level Generator &amp; Designer Workflow</h3>
        <p>Implemented a procedural level generator paired with a dynamic balance spreadsheet so game designers could iterate directly on enemy encounters and unit balancing without engineering bottlenecks.</p>
      </article>

      <article class="detail-card">
        <div class="mini-visual">
          <svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="120" fill="#131c24" rx="8" />
            <rect x="22" y="22" width="54" height="76" rx="8" fill="#1d2d3a" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="49" y="64" fill="#9fb6c4" font-size="10" text-anchor="middle">19.5:9</text>
            <rect x="94" y="26" width="82" height="68" rx="8" fill="#1d2d3a" stroke="#ff9800" stroke-width="1.6" />
            <text x="135" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">16:9 Phone</text>
            <rect x="194" y="20" width="144" height="80" rx="8" fill="#1d2d3a" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="266" y="57" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Android &amp; iOS Builds</text>
            <text x="266" y="75" fill="#9fb6c4" font-size="10" text-anchor="middle">Responsive Multi-Aspect UI</text>
          </svg>
        </div>
        <h3>Responsive Mobile UI, Animations &amp; Unit Visualizer</h3>
        <p>Built responsive interfaces adapted across Android and iOS screen sizes and aspect ratios (~90% mobile tenure), plus a unified unit visualizer supporting animations across the full unit roster.</p>
      </article>

      <article class="detail-card">
        <div class="mini-visual">
          <svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="120" fill="#131c24" rx="8" />
            <circle cx="64" cy="60" r="24" fill="#1d2d3a" stroke="#ff9800" stroke-width="1.8" />
            <text x="64" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Step 1</text>
            <line x1="88" y1="60" x2="152" y2="60" stroke="#2fb8c8" stroke-width="2" />
            <circle cx="180" cy="60" r="24" fill="#1d2d3a" stroke="#2fb8c8" stroke-width="1.8" />
            <text x="180" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Step 2</text>
            <line x1="204" y1="60" x2="268" y2="60" stroke="#2fb8c8" stroke-width="2" />
            <circle cx="296" cy="60" r="24" fill="#1d2d3a" stroke="#2fb8c8" stroke-width="1.8" />
            <text x="296" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Ready</text>
          </svg>
        </div>
        <h3>Tutorial System &amp; Dynamic Difficulty</h3>
        <p>Created, refactored, and maintained the onboarding tutorial system in close collaboration with design, and implemented dynamic difficulty adjustment plus CMS content integration on a rhythm-game project.</p>
      </article>

      <article class="detail-card">
        <div class="mini-visual">
          <svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">
            <rect width="360" height="120" fill="#131c24" rx="8" />
            <rect x="20" y="24" width="320" height="72" rx="8" fill="#18242e" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="180" y="52" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Commercial Delivery &amp; Team Engineering</text>
            <text x="180" y="75" fill="#9fb6c4" font-size="10.5" text-anchor="middle">Museum Unity Apps · CMS · Mentoring · Code Reviews</text>
          </svg>
        </div>
        <h3>Client Delivery, Mentoring &amp; Code Reviews</h3>
        <p>Delivered commercial Unity builds for Android/iOS and interactive museum installations, while mentoring fellow developers and conducting code reviews across the team.</p>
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
  max-width: 1080px;
  margin: 0 auto;
}
.back-arrow {
  position: absolute;
  top: 0.4rem;
  left: 0.6rem;
  cursor: pointer;
  transition: transform 0.2s;
  z-index: 10;
}
.back-arrow:hover {
  transform: scale(1.1);
}
.header-block {
  text-align: center;
  padding: 0 3rem;
  margin-bottom: 1.5rem;
}
.header-block h1 {
  margin: 0 0 0.4rem 0;
  color: #fff;
  font-size: clamp(1.9rem, 3.8vw, 2.6rem);
}
.subtitle {
  color: #b0b8c1;
  margin: 0;
}
.trailer-container {
  max-width: 880px;
  margin: 0 auto 2.2rem auto;
}
.trailer-container iframe {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 1rem;
  border: none;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
}
.section-heading {
  color: #fff;
  font-size: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
}
.cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
@media (min-width: 780px) {
  .cards-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.detail-card {
  background: #1a2128;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.9rem;
  padding: 1.2rem;
}
.mini-visual svg {
  width: 100%;
  display: block;
  margin-bottom: 0.9rem;
}
.detail-card h3 {
  color: rgba(255, 140, 0, 0.95);
  margin: 0 0 0.5rem 0;
  font-size: 1.12rem;
}
.detail-card p {
  color: #cbd5df;
  line-height: 1.55;
  margin: 0;
  font-size: 0.94rem;
}
</style>
