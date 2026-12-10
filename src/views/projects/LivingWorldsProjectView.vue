<template>
  <section class="view-section project-page">
    <div class="back-arrow" @click="router.push('/projects')" title="Back to Projects">
      <svg class="svg-arrow" width="3rem" height="3rem" viewBox="0 0 48 48" fill="none">
        <path d="M30 36L18 24L30 12" stroke="#FF8C00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <div class="header-block">
      <h1>Living Worlds — C++/OpenGL 3D Engine</h1>
      <p class="subtitle">C++ · OpenGL · Bullet Physics · Assimp · RapidJSON · Co-developed with Pau Bonet Vall Llebrera</p>
      <div class="cta-row">
        <a href="https://github.com/BooLAW/3DEngine18" target="_blank" rel="noopener" class="gh-btn">Shared Engine Repo →</a>
        <a href="https://github.com/joseppi/Parking-Time" target="_blank" rel="noopener" class="gh-btn secondary">Parking Time (C++/Bullet) →</a>
      </div>
    </div>

    <div class="diagram-card">
      <svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Living Worlds 3D Engine Asset and Physics Pipeline">
        <rect width="820" height="270" fill="#121a21" rx="12" />
        <text x="26" y="34" fill="#2fb8c8" font-size="14" font-weight="700" font-family="monospace">FROM SOURCE ASSETS TO EDITABLE 3D SCENES &amp; PHYSICS SIMULATION</text>

        <rect x="26" y="60" width="166" height="82" rx="10" fill="#1b2833" stroke="#2fb8c8" stroke-width="1.8" />
        <text x="109" y="88" fill="#fff" font-size="13.5" font-weight="700" text-anchor="middle">1. Import</text>
        <text x="109" y="109" fill="#9fb6c4" font-size="11" text-anchor="middle">FBX via Assimp</text>
        <text x="109" y="126" fill="#9fb6c4" font-size="11" text-anchor="middle">Textures via DevIL</text>

        <text x="210" y="106" fill="#2fb8c8" font-size="20" text-anchor="middle">→</text>

        <rect x="228" y="60" width="166" height="82" rx="10" fill="#1b2833" stroke="#2fb8c8" stroke-width="1.8" />
        <text x="311" y="88" fill="#fff" font-size="13.5" font-weight="700" text-anchor="middle">2. Organize</text>
        <text x="311" y="109" fill="#9fb6c4" font-size="11" text-anchor="middle">ResourceManager</text>
        <text x="311" y="126" fill="#9fb6c4" font-size="11" text-anchor="middle">Find / Import / Get</text>

        <text x="412" y="106" fill="#ff9800" font-size="20" text-anchor="middle">→</text>

        <rect x="430" y="60" width="166" height="82" rx="10" fill="#231e19" stroke="#ff9800" stroke-width="1.8" />
        <text x="513" y="88" fill="#ff9800" font-size="13.5" font-weight="700" text-anchor="middle">3. Serialize</text>
        <text x="513" y="109" fill="#d6dfe6" font-size="11" text-anchor="middle">Custom Binary .lw</text>
        <text x="513" y="126" fill="#d6dfe6" font-size="11" text-anchor="middle">RapidJSON Scenes</text>

        <text x="614" y="106" fill="#ff9800" font-size="20" text-anchor="middle">→</text>

        <rect x="632" y="60" width="162" height="82" rx="10" fill="#1b2833" stroke="#ff9800" stroke-width="1.8" />
        <text x="713" y="88" fill="#fff" font-size="13.5" font-weight="700" text-anchor="middle">4. Simulate</text>
        <text x="713" y="109" fill="#d6dfe6" font-size="11" text-anchor="middle">Bullet 3D Physics</text>
        <text x="713" y="126" fill="#d6dfe6" font-size="11" text-anchor="middle">ImGui &amp; mmgr Tools</text>

        <rect x="26" y="168" width="768" height="78" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5" />
        <text x="44" y="194" fill="#6ce0ee" font-size="12.5" font-weight="700" font-family="monospace">Commit-Verified Contributions (323 Author Commits Audited)</text>
        <text x="44" y="216" fill="#c2ccd4" font-size="11.5">• Custom binary .lw mesh read/write (UVs &amp; material refs) + RapidJSON config &amp; physics scene save/load/reset</text>
        <text x="44" y="234" fill="#c2ccd4" font-size="11.5">• Rigid-body &amp; cube/sphere collider components (Bullet) + mesh/material inspector &amp; mmgr memory histogram</text>
      </svg>
    </div>

    <div class="cards-grid">
      <article class="detail-card">
        <h3>Asset Pipeline &amp; Resource Management</h3>
        <p>Implemented asset-folder scanning, recursive FBX model import via Assimp, texture copying into the engine library folder, and <code>ResourceManager</code> find/import/get operations.</p>
      </article>
      <article class="detail-card">
        <h3>Binary <code>.lw</code> Meshes &amp; RapidJSON Persistence</h3>
        <p>Built the custom engine-native <code>.lw</code> binary mesh serialization format (including texture coordinates and material references) alongside RapidJSON configuration loading and scene/physics state persistence.</p>
      </article>
      <article class="detail-card">
        <h3>Bullet Physics Integration</h3>
        <p>Connected Bullet Physics to editable engine components — rigid-body mass/gravity, cube/sphere colliders with offsets, physics primitives, and consistent scene save/load/reset synchronization.</p>
      </article>
      <article class="detail-card">
        <h3>Editor Inspector &amp; Memory Diagnostics</h3>
        <p>Built the mesh/material inspector exposing dimensions, UVs, and texture previews, and integrated third-party <code>mmgr</code> allocation statistics into a live Dear ImGui memory histogram.</p>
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
  margin: 0 0 1rem 0;
}
.cta-row {
  display: flex;
  gap: 0.85rem;
  justify-content: center;
  flex-wrap: wrap;
}
.gh-btn {
  display: inline-block;
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  background: rgba(255, 140, 0, 0.92);
  color: #fff;
  font-weight: 600;
  text-decoration: none;
}
.gh-btn:hover {
  background: #fff;
  color: rgba(255, 140, 0, 0.95);
}
.gh-btn.secondary {
  background: transparent;
  border: 2px solid rgba(47, 184, 200, 0.8);
  color: #8ee5ef;
}
.gh-btn.secondary:hover {
  background: rgba(47, 184, 200, 0.16);
  color: #fff;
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
    grid-template-columns: 1fr 1fr;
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
  font-size: 1.1rem;
}
.detail-card p {
  color: #cbd5df;
  line-height: 1.56;
  margin: 0;
  font-size: 0.94rem;
}
code {
  color: #8ee5ef;
}
</style>
