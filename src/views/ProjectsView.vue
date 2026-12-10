<template>
  <section class="view-section">
    <h1 class="page-title">Projects &amp; Engineering Case Studies</h1>
    <p class="page-subtitle">
      Commercial software releases, live production telemetry, low-level C++ systems, and staging automation — click any card for architecture breakdowns and visual evidence.
    </p>

    <div class="project-grid">
      <!-- 1. Possessed Kingdom -->
      <article class="project-card" @click="router.push('/possessedkingdom')" tabindex="0" @keyup.enter="router.push('/possessedkingdom')">
        <div class="card-media">
          <img :src="media('pk-cover.png')" alt="Possessed Kingdom v1.0 Steam Cover" />
          <span class="card-badge live">Commercial v1.0 · Steam</span>
        </div>
        <div class="card-body">
          <h2>Possessed Kingdom</h2>
          <p class="card-meta">Pipa Studios · Sole Programmer &amp; Designer · 2024–2026</p>
          <p class="card-desc">
            Commercial PC roguelike deckbuilder/strategy shipped in 7 languages with 95% positive Steam reviews (39/41), 180+ verified features, modular C# systems, and live GameAnalytics telemetry dashboards.
          </p>
          <div class="tag-row">
            <span>C# / Unity</span><span>GameAnalytics</span><span>A* &amp; Async AI</span><span>7 Languages</span>
          </div>
        </div>
      </article>

      <!-- 2. Om Nom Pirates -->
      <article class="project-card" @click="router.push('/omnompirates')" tabindex="0" @keyup.enter="router.push('/omnompirates')">
        <div class="card-media">
          <img :src="media('omnom-cover.jpg')" alt="Om Nom Pirates Auto-Battler" />
          <span class="card-badge">Commercial Mobile · SNGULAR</span>
        </div>
        <div class="card-body">
          <h2>Om Nom Pirates &amp; SNGULAR Titles</h2>
          <p class="card-meta">SNGULAR · Gameplay Programmer · 2022–2024</p>
          <p class="card-desc">
            Commercial mobile auto-battler and museum Unity apps: procedural level generator, data-driven designer workflows, responsive Android/iOS UI, CMS integration, mentoring, and code reviews.
          </p>
          <div class="tag-row">
            <span>C# / Unity</span><span>Android &amp; iOS</span><span>CMS</span><span>Code Reviews</span>
          </div>
        </div>
      </article>

      <!-- 3. JustKill -->
      <article class="project-card" @click="router.push('/justkill')" tabindex="0" @keyup.enter="router.push('/justkill')">
        <div class="card-media svg-card">
          <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="JustKill UDP Networking Architecture">
            <rect width="480" height="270" fill="#131b22"/>
            <text x="24" y="34" fill="#ff9800" font-size="13" font-weight="700" font-family="monospace">WINSOCK UDP · CLIENT/SERVER NETCODE</text>
            <rect x="24" y="60" width="128" height="72" rx="10" fill="#1d2b36" stroke="#2fb8c8" stroke-width="2"/>
            <text x="88" y="88" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">Client</text>
            <text x="88" y="108" fill="#9fb6c4" font-size="10.5" text-anchor="middle">Local Prediction</text>
            <text x="88" y="122" fill="#9fb6c4" font-size="10.5" text-anchor="middle">Seq # + Input</text>

            <rect x="176" y="60" width="128" height="72" rx="10" fill="#231f1b" stroke="#ff9800" stroke-width="2"/>
            <text x="240" y="88" fill="#ff9800" font-size="12.5" font-weight="700" text-anchor="middle">Fault Simulator</text>
            <text x="240" y="108" fill="#d6dfe6" font-size="10.5" text-anchor="middle">Drop Ratio / Jitter</text>
            <text x="240" y="122" fill="#d6dfe6" font-size="10.5" text-anchor="middle">ImGui Diagnostics</text>

            <rect x="328" y="60" width="128" height="72" rx="10" fill="#1d2b36" stroke="#2fb8c8" stroke-width="2"/>
            <text x="392" y="88" fill="#fff" font-size="13" font-weight="700" text-anchor="middle">UDP Server</text>
            <text x="392" y="108" fill="#9fb6c4" font-size="10.5" text-anchor="middle">ACK / Timeouts</text>
            <text x="392" y="122" fill="#9fb6c4" font-size="10.5" text-anchor="middle">Session Cleanup</text>

            <line x1="152" y1="86" x2="174" y2="86" stroke="#2fb8c8" stroke-width="2.5"/>
            <line x1="304" y1="86" x2="326" y2="86" stroke="#2fb8c8" stroke-width="2.5"/>
            <line x1="326" y1="108" x2="304" y2="108" stroke="#ff9800" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="174" y1="108" x2="152" y2="108" stroke="#ff9800" stroke-width="2" stroke-dasharray="4 3"/>

            <rect x="24" y="158" width="432" height="86" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5"/>
            <text x="40" y="182" fill="#e0e6ed" font-size="12" font-weight="700" font-family="monospace">DeliveryManager :: Track → ACK → Timeout</text>
            <text x="40" y="205" fill="#9fb6c4" font-size="11">• Per-message dropped counters (Replication / Ping / Welcome)</text>
            <text x="40" y="226" fill="#9fb6c4" font-size="11">• Automatic server object &amp; spawner reset when last client leaves</text>
          </svg>
          <span class="card-badge">C++ Systems · Case Study</span>
        </div>
        <div class="card-body">
          <h2>JustKill — UDP Multiplayer Engine</h2>
          <p class="card-meta">C++ / Winsock UDP / Dear ImGui · 2-Dev Team</p>
          <p class="card-desc">
            Non-blocking UDP client/server game featuring sequence/ACK delivery tracking, client prediction, ImGui packet-loss &amp; latency fault diagnostics, and server session lifecycle cleanup.
          </p>
          <div class="tag-row">
            <span>C++</span><span>Winsock UDP</span><span>Dear ImGui</span><span>GitHub</span>
          </div>
        </div>
      </article>

      <!-- 4. Living Worlds -->
      <article class="project-card" @click="router.push('/livingworlds')" tabindex="0" @keyup.enter="router.push('/livingworlds')">
        <div class="card-media svg-card">
          <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Living Worlds 3D Engine Pipeline">
            <rect width="480" height="270" fill="#121a21"/>
            <text x="24" y="34" fill="#2fb8c8" font-size="13" font-weight="700" font-family="monospace">C++ / OPENGL 3D ENGINE · ASSET &amp; PHYSICS PIPELINE</text>
            <rect x="24" y="64" width="98" height="66" rx="8" fill="#1c2a35" stroke="#2fb8c8" stroke-width="1.8"/>
            <text x="73" y="91" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Import</text>
            <text x="73" y="110" fill="#9fb6c4" font-size="10" text-anchor="middle">FBX (Assimp)</text>

            <rect x="136" y="64" width="102" height="66" rx="8" fill="#1c2a35" stroke="#2fb8c8" stroke-width="1.8"/>
            <text x="187" y="91" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Serialize</text>
            <text x="187" y="110" fill="#9fb6c4" font-size="10" text-anchor="middle">Binary .lw</text>

            <rect x="252" y="64" width="100" height="66" rx="8" fill="#1c2a35" stroke="#ff9800" stroke-width="1.8"/>
            <text x="302" y="91" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Persist</text>
            <text x="302" y="110" fill="#d6dfe6" font-size="10" text-anchor="middle">RapidJSON</text>

            <rect x="366" y="64" width="90" height="66" rx="8" fill="#1c2a35" stroke="#ff9800" stroke-width="1.8"/>
            <text x="411" y="91" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Simulate</text>
            <text x="411" y="110" fill="#d6dfe6" font-size="10" text-anchor="middle">Bullet 3D</text>

            <text x="129" y="102" fill="#2fb8c8" font-size="14" text-anchor="middle">→</text>
            <text x="245" y="102" fill="#2fb8c8" font-size="14" text-anchor="middle">→</text>
            <text x="359" y="102" fill="#ff9800" font-size="14" text-anchor="middle">→</text>

            <rect x="24" y="158" width="432" height="86" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5"/>
            <text x="40" y="182" fill="#e0e6ed" font-size="12" font-weight="700" font-family="monospace">Custom Binary Meshes + Live Editor Diagnostics</text>
            <text x="40" y="205" fill="#9fb6c4" font-size="11">• Custom .lw mesh serialization (UVs &amp; material paths) + scene reset</text>
            <text x="40" y="226" fill="#9fb6c4" font-size="11">• Mesh/material inspector + mmgr memory-usage ImGui histogram</text>
          </svg>
          <span class="card-badge">C++ 3D Engine · Case Study</span>
        </div>
        <div class="card-body">
          <h2>Living Worlds — C++/OpenGL 3D Engine</h2>
          <p class="card-meta">C++ / OpenGL / Bullet / Assimp / RapidJSON · 2-Dev Team</p>
          <p class="card-desc">
            Custom 3D engine &amp; editor: asset/resource manager, binary <code>.lw</code> mesh serialization, RapidJSON scene persistence, memory histogram inspector, and Bullet Physics integration.
          </p>
          <div class="tag-row">
            <span>C++</span><span>OpenGL</span><span>Bullet Physics</span><span>RapidJSON</span>
          </div>
        </div>
      </article>

      <!-- 5. Filmin Staging & Data QA -->
      <article class="project-card" @click="router.push('/filmin')" tabindex="0" @keyup.enter="router.push('/filmin')">
        <div class="card-media svg-card">
          <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Filmin Staging Validation and PostgreSQL QA">
            <rect width="480" height="270" fill="#141a20"/>
            <text x="24" y="34" fill="#2fb8c8" font-size="13" font-weight="700" font-family="monospace">FILMIN STREAMING PLATFORM · STAGING &amp; DATA QA</text>
            <rect x="24" y="64" width="132" height="68" rx="9" fill="#1c2730" stroke="#2fb8c8" stroke-width="1.8"/>
            <text x="90" y="92" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Cypress Checks</text>
            <text x="90" y="112" fill="#9fb6c4" font-size="10.5" text-anchor="middle">Media Rendering</text>

            <rect x="174" y="64" width="132" height="68" rx="9" fill="#1c2730" stroke="#2fb8c8" stroke-width="1.8"/>
            <text x="240" y="92" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Web · API · TV</text>
            <text x="240" y="112" fill="#9fb6c4" font-size="10.5" text-anchor="middle">Login &amp; Catalogue</text>

            <rect x="324" y="64" width="132" height="68" rx="9" fill="#1c2730" stroke="#ff9800" stroke-width="1.8"/>
            <text x="390" y="92" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">PostgreSQL</text>
            <text x="390" y="112" fill="#d6dfe6" font-size="10.5" text-anchor="middle">Staging Validation</text>

            <rect x="24" y="158" width="432" height="86" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5"/>
            <text x="40" y="182" fill="#e0e6ed" font-size="12" font-weight="700" font-family="monospace">Production Release Reliability (Sep 2020 – Feb 2022)</text>
            <text x="40" y="205" fill="#9fb6c4" font-size="11">• Automated Cypress checks detecting missing/broken staged video content</text>
            <text x="40" y="226" fill="#9fb6c4" font-size="11">• Escalated technical issue troubleshooting with Dev &amp; Support teams</text>
          </svg>
          <span class="card-badge">Streaming Platform · Filmin</span>
        </div>
        <div class="card-body">
          <h2>Filmin — Staging Validation &amp; API/Data QA</h2>
          <p class="card-meta">Filmin · Quality Assurance · 2020–2022</p>
          <p class="card-desc">
            Safeguarded streaming catalog and release quality across web, API, and emulated TV apps using Cypress automated staging checks, PostgreSQL queries, and AutoHotkey escalation tooling.
          </p>
          <div class="tag-row">
            <span>Cypress</span><span>PostgreSQL</span><span>Web &amp; API</span><span>TV Emulation</span>
          </div>
        </div>
      </article>

      <!-- 6. PontIA In Progress + Parking Time -->
      <article class="project-card status-card">
        <div class="card-media svg-card">
          <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PontIA Python Backend and Applied AI Specialization">
            <rect width="480" height="270" fill="#131c1f"/>
            <text x="24" y="34" fill="#ff9800" font-size="13" font-weight="700" font-family="monospace">CURRENTLY BUILDING · PONTIA (OCT 2026 – JUL 2027)</text>
            <rect x="24" y="64" width="206" height="72" rx="9" fill="#1a292e" stroke="#2fb8c8" stroke-width="1.8"/>
            <text x="127" y="92" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Active Coursework</text>
            <text x="127" y="114" fill="#9fb6c4" font-size="11" text-anchor="middle">Python · HTTP APIs (GET/POST)</text>

            <rect x="250" y="64" width="206" height="72" rx="9" fill="#1f252b" stroke="#ff9800" stroke-width="1.8" stroke-dasharray="5 3"/>
            <text x="353" y="92" fill="#ff9800" font-size="12.5" font-weight="700" text-anchor="middle">Upcoming Curriculum</text>
            <text x="353" y="114" fill="#d6dfe6" font-size="10.5" text-anchor="middle">Containers · LLMs · Agentic AI · Vector DBs</text>

            <rect x="24" y="158" width="432" height="86" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5"/>
            <text x="40" y="182" fill="#e0e6ed" font-size="12" font-weight="700" font-family="monospace">Flagship Capstone Ahead: Proyecto Júpiter</text>
            <text x="40" y="205" fill="#9fb6c4" font-size="11">• Dedicated Python Backend + Applied AI architecture showcase (planned)</text>
            <text x="40" y="226" fill="#9fb6c4" font-size="11">• Also on GitHub: Parking Time (C++/Bullet) · Gunbird · Alliance (C++/SDL)</text>
          </svg>
          <span class="card-badge progress">In Progress · PontIA</span>
        </div>
        <div class="card-body">
          <h2>PontIA — Python Backend &amp; Applied AI Track</h2>
          <p class="card-meta">AI, Cloud Computing &amp; DevOps Programme · Oct 2026 – Jul 2027</p>
          <p class="card-desc">
            Active specialization pairing 4+ years of commercial C# engineering with Python, HTTP APIs, containers, LLMs, agentic AI, vector databases, and AWS/Azure. Flagship capstone <strong>Proyecto Júpiter</strong> coming soon.
          </p>
          <div class="card-links">
            <a href="https://github.com/joseppi" target="_blank" rel="noopener">GitHub Profile →</a>
            <a href="https://github.com/joseppi/Parking-Time" target="_blank" rel="noopener">Parking Time (C++) →</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const base = import.meta.env.BASE_URL
const media = (file) => `${base}media/${file}`
</script>

<style scoped>
.page-title {
  text-align: center;
  margin-bottom: 0.5rem;
}
.page-subtitle {
  text-align: center;
  color: #b0b8c1;
  max-width: 760px;
  margin: 0 auto 2rem auto;
  line-height: 1.55;
}
.project-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.8rem;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto 2rem auto;
}
@media (min-width: 860px) {
  .project-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.project-card {
  background: #1a2128;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1.1rem;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
}
.project-card:hover,
.project-card:focus {
  transform: translateY(-4px);
  border-color: rgba(255, 140, 0, 0.75);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38);
  outline: none;
}
.project-card.status-card {
  cursor: default;
}
.project-card.status-card:hover {
  transform: none;
  border-color: rgba(47, 184, 200, 0.6);
}
.card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #11171c;
  overflow: hidden;
}
.card-media img,
.card-media svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.card-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: rgba(15, 22, 28, 0.88);
  color: #e0e6ed;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
}
.card-badge.live {
  border-color: rgba(255, 140, 0, 0.9);
  color: #ffb04c;
}
.card-badge.progress {
  border-color: rgba(47, 184, 200, 0.85);
  color: #6ce0ee;
}
.card-body {
  padding: 1.25rem 1.35rem 1.4rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.card-body h2 {
  margin: 0 0 0.25rem 0;
  font-size: 1.3rem;
  color: #fff;
}
.card-meta {
  margin: 0 0 0.7rem 0;
  font-size: 0.84rem;
  color: rgba(255, 140, 0, 0.92);
  font-weight: 600;
}
.card-desc {
  margin: 0 0 1rem 0;
  font-size: 0.94rem;
  color: #c2ccd4;
  line-height: 1.5;
  flex: 1;
}
.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.tag-row span {
  background: rgba(47, 184, 200, 0.14);
  color: #8ee5ef;
  border: 1px solid rgba(47, 184, 200, 0.35);
  padding: 0.22rem 0.6rem;
  border-radius: 0.45rem;
  font-size: 0.76rem;
  font-weight: 600;
}
.card-links {
  display: flex;
  gap: 1.1rem;
  flex-wrap: wrap;
}
.card-links a {
  color: rgba(255, 140, 0, 0.95);
  font-weight: 600;
  font-size: 0.88rem;
  text-decoration: none;
}
.card-links a:hover {
  text-decoration: underline;
}
</style>
