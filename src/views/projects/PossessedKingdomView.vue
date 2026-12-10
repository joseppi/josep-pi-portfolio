<template>
  <section class="view-section pk-page">
    <div class="back-arrow" @click="router.push('/projects')" title="Back to Projects">
      <svg class="svg-arrow" width="3rem" height="3rem" viewBox="0 0 48 48" fill="none">
        <path d="M30 36L18 24L30 12" stroke="#FF8C00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <div class="pk-header">
      <h1 class="pk-title">Possessed Kingdom</h1>
      <p class="pk-subtitle">Commercial PC Release (Steam v1.0 · Dec 2026) · Turn-Based Roguelike Deckbuilder &amp; Auto-Battler</p>
      <div class="cta-links">
        <a href="https://store.steampowered.com/app/4254920/Possessed_Kingdom/" target="_blank" rel="noopener" class="steam-btn primary">
          View v1.0 on Steam
        </a>
        <a href="https://store.steampowered.com/app/4435910/Possessed_Kingdom_Demo/" target="_blank" rel="noopener" class="steam-btn secondary">
          Free Demo on Steam
        </a>
      </div>
    </div>

    <div class="metrics-bar">
      <div class="stat"><strong>Sole Programmer</strong><span>5-person team (Pipa Studios)</span></div>
      <div class="stat"><strong>7 Languages</strong><span>Global Windows PC launch</span></div>
      <div class="stat"><strong>95% Positive</strong><span>Steam reviews (39/41 demo + launch)</span></div>
      <div class="stat"><strong>180+ Features</strong><span>Verified press, YouTube &amp; creators</span></div>
      <div class="stat"><strong>14K+ Events / 7d</strong><span>Live GameAnalytics telemetry</span></div>
    </div>

    <div class="trailer-container">
      <iframe
        src="https://www.youtube.com/embed/RUVLAq5VvmU"
        title="Possessed Kingdom — Official Gameplay Trailer"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>

    <h2 class="section-heading">Engineering &amp; Product Highlights</h2>

    <div class="feature-grid">
      <!-- 1. Custom A* & Core Loop Video -->
      <div class="feature-row">
        <div class="feature-media">
          <video :src="media('pk-paths.mp4')" autoplay loop muted playsinline class="media-video"></video>
        </div>
        <div class="feature-text">
          <h3>Custom A* Grid Navigation &amp; Tactical Route Drawing</h3>
          <p>
            Architected the core pathfinding and combat-loop system in <strong>C# / Unity</strong>: players build their economy through card drafting, draw custom attack routes around enemy defenses via custom <strong>A* grid navigation</strong>, and resolve battles automatically through enum-based phase/state transitions.
          </p>
        </div>
      </div>

      <!-- 2. Production Telemetry & Dashboards -->
      <div class="feature-row reverse">
        <div class="feature-text">
          <h3>Live Production Telemetry &amp; Custom Dashboards (GameAnalytics)</h3>
          <p>
            Instrumented production progression and design events and operated custom <strong>GameAnalytics dashboards</strong> tracking <strong>14,000+ weekly gameplay/balancing events</strong> (card popularity segmented by role, relic winrates, and real-client <strong>Average/Critical FPS</strong> monitoring) alongside step-by-step progression &amp; churn funnels to guide product iteration.
          </p>
        </div>
        <div class="feature-media dual-media">
          <img :src="media('pk-telemetry-dashboard.png')" alt="GameAnalytics Custom Telemetry Dashboard — 14.06K events, FPS and Relics Winrate" />
          <img :src="media('pk-telemetry-funnel.png')" alt="GameAnalytics Progression and Churn Funnel" />
        </div>
      </div>

      <!-- 3. Modular OOP Architecture SVG -->
      <div class="feature-row">
        <div class="feature-media svg-box">
          <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Possessed Kingdom Modular C# Architecture">
            <rect width="520" height="300" fill="#131a21" rx="10" />
            <text x="20" y="30" fill="#ff9800" font-size="13" font-weight="700" font-family="monospace">MODULAR C# ARCHITECTURE (SOLE PROGRAMMER)</text>

            <rect x="20" y="50" width="230" height="68" rx="8" fill="#1b2630" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="34" y="74" fill="#fff" font-size="12.5" font-weight="700">Enemy AI (Command + Composite)</text>
            <text x="34" y="94" fill="#9fb6c4" font-size="10.5">Composable build orders · Async cancelable</text>
            <text x="34" y="109" fill="#9fb6c4" font-size="10.5">ActionData / ModuleActionData / EnemyAIExecutor</text>

            <rect x="270" y="50" width="230" height="68" rx="8" fill="#1b2630" stroke="#2fb8c8" stroke-width="1.6" />
            <text x="284" y="74" fill="#fff" font-size="12.5" font-weight="700">Observer Localization (7 Langs)</text>
            <text x="284" y="94" fill="#9fb6c4" font-size="10.5">ILocalizable · Ordered refresh pipeline</text>
            <text x="284" y="109" fill="#9fb6c4" font-size="10.5">Data models updated before UI consumers</text>

            <rect x="20" y="136" width="230" height="68" rx="8" fill="#1b2630" stroke="#ff9800" stroke-width="1.6" />
            <text x="34" y="160" fill="#fff" font-size="12.5" font-weight="700">Persistence &amp; Runtime Systems</text>
            <text x="34" y="180" fill="#d6dfe6" font-size="10.5">IDataPersistance · JSON FileDataHandler</text>
            <text x="34" y="195" fill="#d6dfe6" font-size="10.5">Manual DI · ObjectPool&lt;T&gt; · Factories</text>

            <rect x="270" y="136" width="230" height="68" rx="8" fill="#1b2630" stroke="#ff9800" stroke-width="1.6" />
            <text x="284" y="160" fill="#fff" font-size="12.5" font-weight="700">Editor &amp; Build-Variant Tooling</text>
            <text x="284" y="180" fill="#d6dfe6" font-size="10.5">Scripting define switcher (Dev/Demo/Release)</text>
            <text x="284" y="195" fill="#d6dfe6" font-size="10.5">IPreprocessBuildWithReport validation</text>

            <rect x="20" y="222" width="480" height="58" rx="8" fill="#18222b" stroke="#304352" stroke-width="1.4" />
            <text x="34" y="246" fill="#6ce0ee" font-size="12" font-weight="700" font-family="monospace">Platform &amp; Release Delivery</text>
            <text x="34" y="266" fill="#c2ccd4" font-size="11">Steamworks.NET · GameAnalytics · Gitflow · Manual Steam branch releases &amp; updates</text>
          </svg>
        </div>
        <div class="feature-text">
          <h3>Modular OOP Design, Internal Tooling &amp; Release Engineering</h3>
          <p>
            Designed clean, maintainable subsystems using <strong>Command &amp; Composite</strong> patterns with cancellation-aware async execution, <strong>Observer</strong>-based localization refreshing data before UI across 7 languages, manual dependency injection, factories, object pooling, and JSON persistence. Built custom Unity editor utilities (audio, AI build orders, card balancing) and pre-build scripting-define guards to ship Dev, Demo, Trailer, and Release builds reliably for a 5-person team.
          </p>
        </div>
      </div>

      <!-- 4. Launch Screenshots -->
      <div class="feature-row reverse">
        <div class="feature-text">
          <h3>End-to-End Commercial Delivery &amp; Press Reception</h3>
          <p>
            Took <strong>Possessed Kingdom</strong> from initial prototype to a full commercial v1.0 Steam release on <strong>3 December 2026</strong> alongside a free playable demo (July 2026). Achieved <strong>95% positive Steam reviews</strong> across demo and launch and <strong>180+ independently verified features</strong> across gaming press, YouTube, Twitch, and Reddit.
          </p>
        </div>
        <div class="feature-media">
          <img :src="media('pk-screenshots.png')" alt="Possessed Kingdom Gameplay Screenshots Gallery" />
        </div>
      </div>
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
.pk-page {
  position: relative;
  max-width: 1120px;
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
.pk-header {
  text-align: center;
  margin-bottom: 1.5rem;
  padding: 0 3rem;
}
.pk-title {
  margin: 0 0 0.4rem 0;
  font-size: clamp(2rem, 4vw, 2.8rem);
  color: #fff;
}
.pk-subtitle {
  color: #b0b8c1;
  font-size: 1.05rem;
  margin: 0 0 1.2rem 0;
}
.cta-links {
  display: flex;
  gap: 0.9rem;
  justify-content: center;
  flex-wrap: wrap;
}
.steam-btn {
  padding: 0.65rem 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.95rem;
  transition: transform 0.15s, background 0.2s, color 0.2s;
}
.steam-btn.primary {
  background: rgba(255, 140, 0, 0.92);
  color: #fff;
}
.steam-btn.primary:hover {
  background: #fff;
  color: rgba(255, 140, 0, 0.95);
  transform: translateY(-1px);
}
.steam-btn.secondary {
  border: 2px solid rgba(47, 184, 200, 0.8);
  color: #8ee5ef;
}
.steam-btn.secondary:hover {
  background: rgba(47, 184, 200, 0.16);
  color: #fff;
}
.metrics-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.8rem;
  margin: 0 auto 2rem auto;
}
.stat {
  background: #1a222a;
  border: 1px solid rgba(255, 140, 0, 0.35);
  border-radius: 0.8rem;
  padding: 0.8rem 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
}
.stat strong {
  color: #fff;
  font-size: 1.05rem;
}
.stat span {
  color: #9fb0bc;
  font-size: 0.8rem;
  margin-top: 0.2rem;
}
.trailer-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto 2.5rem auto;
}
.trailer-container iframe {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 1rem;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
  border: none;
}
.section-heading {
  font-size: 1.6rem;
  color: #fff;
  margin: 0 0 1.6rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding-bottom: 0.5rem;
}
.feature-grid {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}
.feature-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.6rem;
  align-items: center;
}
@media (min-width: 820px) {
  .feature-row {
    grid-template-columns: 1.15fr 1fr;
  }
  .feature-row.reverse {
    grid-template-columns: 1fr 1.15fr;
  }
}
.feature-media img,
.feature-media video,
.feature-media svg {
  width: 100%;
  border-radius: 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: #111;
  display: block;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);
}
.dual-media {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}
.feature-text h3 {
  color: rgba(255, 140, 0, 0.95);
  font-size: 1.25rem;
  margin: 0 0 0.65rem 0;
}
.feature-text p {
  color: #cfd8df;
  line-height: 1.62;
  margin: 0;
  font-size: 0.98rem;
}
</style>
