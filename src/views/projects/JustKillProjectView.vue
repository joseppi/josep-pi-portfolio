<template>
  <section class="view-section project-page">
    <div class="back-arrow" @click="router.push('/projects')" title="Back to Projects">
      <svg class="svg-arrow" width="3rem" height="3rem" viewBox="0 0 48 48" fill="none">
        <path d="M30 36L18 24L30 12" stroke="#FF8C00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <div class="header-block">
      <h1>JustKill — UDP Multiplayer Engine</h1>
      <p class="subtitle">C++ · Winsock UDP · Dear ImGui · Two-Developer Systems Project (CITM-UPC)</p>
      <div class="cta-row">
        <a href="https://github.com/joseppi/JustKill" target="_blank" rel="noopener" class="gh-btn">View Source on GitHub →</a>
      </div>
    </div>

    <div class="diagram-card">
      <svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="JustKill UDP Delivery Manager and Failure Diagnostics">
        <rect width="820" height="270" fill="#121a21" rx="12" />
        <text x="26" y="34" fill="#ff9800" font-size="14" font-weight="700" font-family="monospace">DELIVERY TRACKING, CLIENT PREDICTION &amp; FAULT DIAGNOSTICS</text>

        <rect x="26" y="58" width="220" height="86" rx="10" fill="#1b2833" stroke="#2fb8c8" stroke-width="2" />
        <text x="136" y="86" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">1. Track Sequence #</text>
        <text x="136" y="108" fill="#9fb6c4" font-size="11.5" text-anchor="middle">Assign sequence numbers on</text>
        <text x="136" y="125" fill="#9fb6c4" font-size="11.5" text-anchor="middle">non-blocking UDP packets</text>

        <text x="272" y="106" fill="#2fb8c8" font-size="22" text-anchor="middle">→</text>

        <rect x="298" y="58" width="220" height="86" rx="10" fill="#1b2833" stroke="#2fb8c8" stroke-width="2" />
        <text x="408" y="86" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">2. Acknowledge (ACK)</text>
        <text x="408" y="108" fill="#9fb6c4" font-size="11.5" text-anchor="middle">Collect client ACKs and retire</text>
        <text x="408" y="125" fill="#9fb6c4" font-size="11.5" text-anchor="middle">confirmed pending deliveries</text>

        <text x="544" y="106" fill="#ff9800" font-size="22" text-anchor="middle">→</text>

        <rect x="570" y="58" width="224" height="86" rx="10" fill="#231e19" stroke="#ff9800" stroke-width="2" />
        <text x="682" y="86" fill="#ff9800" font-size="14" font-weight="700" text-anchor="middle">3. Timeout &amp; Diagnostics</text>
        <text x="682" y="108" fill="#d6dfe6" font-size="11.5" text-anchor="middle">Trigger failure delegates + live</text>
        <text x="682" y="125" fill="#d6dfe6" font-size="11.5" text-anchor="middle">ImGui per-type drop counters</text>

        <rect x="26" y="168" width="768" height="78" rx="10" fill="#18222b" stroke="#304352" stroke-width="1.5" />
        <text x="44" y="194" fill="#6ce0ee" font-size="12.5" font-weight="700" font-family="monospace">ImGui Real-World Fault Simulator &amp; Session Lifecycle</text>
        <text x="44" y="216" fill="#c2ccd4" font-size="11.5">• Separate drop counters for Replication, Ping, Welcome &amp; Unwelcome packets + auto-scrolling event log</text>
        <text x="44" y="234" fill="#c2ccd4" font-size="11.5">• Client-count-driven spawner reset &amp; networked object cleanup when the final client disconnects</text>
      </svg>
    </div>

    <div class="cards-grid">
      <article class="detail-card">
        <h3>Packet-Loss Diagnostics (Dear ImGui)</h3>
        <p>Extended the networking debug UI with per-message drop counters (replication, ping, welcome, unwelcome), auto-scrolling event logs, and simulated drop-ratio / latency / jitter inspection.</p>
      </article>
      <article class="detail-card">
        <h3>Delivery Tracking &amp; Client Prediction</h3>
        <p>Contributed sequence/ACK handling and timeout callbacks in the shared <code>DeliveryManager</code>, plus local movement and aiming prediction alongside teammate Adrià Ferrer's networking and replication work.</p>
      </article>
      <article class="detail-card">
        <h3>Empty-Session Server Cleanup</h3>
        <p>Connected enemy spawning to active client counts, resetting spawner state and removing networked server objects cleanly once the last client disconnected.</p>
      </article>
      <article class="detail-card">
        <h3>Engineering Honesty &amp; Source Audit</h3>
        <p>Source-audited in Nov 2026: explicitly documents a value-copy boundary in the timeout delegate rather than overclaiming guaranteed retransmission. Demonstrates real systems debugging, explicit timeouts, and lifecycle cleanup.</p>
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
