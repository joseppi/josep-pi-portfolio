<template>
  <section class="view-section home-section">
    <h1 class="main-title">Hi, I'm Josep Pi Serra</h1>
    <p class="subtitle-role">
      Software Engineer · <span class="accent">Backend &amp; Applied AI (Python · C# · SQL)</span> · 4+ yrs Commercial Software
    </p>
    <p class="intro">
      Sole engineer behind a shipped commercial PC product on Steam (<router-link to="/possessedkingdom" class="inline-link">Possessed Kingdom v1.0</router-link>), combining 4+ years of production C# architecture &amp; live telemetry with current Python Backend &amp; AI specialization at PontIA.
    </p>

    <div class="metrics-strip">
      <div class="metric-pill"><strong>4+ yrs</strong><span>Commercial C# / OOP</span></div>
      <div class="metric-pill"><strong>v1.0 Steam</strong><span>7 Languages · Commercial</span></div>
      <div class="metric-pill"><strong>95% Positive</strong><span>Steam Reviews (39/41)</span></div>
      <div class="metric-pill"><strong>180+ Features</strong><span>Press &amp; Creators</span></div>
      <div class="metric-pill"><strong>C++ Systems</strong><span>3D Engine &amp; UDP Netcode</span></div>
    </div>

    <div class="video-card">
      <iframe
        class="portfolio-video"
        src="https://www.youtube.com/embed/ePcZgKDgH4E?autoplay=1&mute=1"
        title="Josep Pi Serra — Portfolio Reel"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>

    <div class="cta-row">
      <a href="/josep-pi-portfolio/CV_Josep_Pi.pdf" target="_blank" rel="noopener" class="download-cv-btn primary-btn">
        View Full Technical CV (PDF)
      </a>
      <router-link to="/projects" class="download-cv-btn secondary-btn">
        Explore Projects &amp; Telemetry
      </router-link>
    </div>

    <div class="quick-links">
      <a href="https://www.linkedin.com/in/josep-pi-serra/" target="_blank" rel="noopener">LinkedIn</a>
      <span>·</span>
      <a href="https://github.com/joseppi" target="_blank" rel="noopener">GitHub</a>
      <span>·</span>
      <a href="https://store.steampowered.com/app/4254920/Possessed_Kingdom/" target="_blank" rel="noopener">Possessed Kingdom on Steam</a>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.home-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.main-title {
  font-size: clamp(2rem, 4.5vw, 3.3rem);
  font-weight: 700;
  color: #e0e6ed;
  margin-bottom: 0.6rem;
  text-align: center;
  letter-spacing: 0.01em;
}
.subtitle-role {
  font-size: clamp(1rem, 1.8vw, 1.35rem);
  font-weight: 600;
  color: #d6dfe6;
  text-align: center;
  margin: 0 0 0.8rem 0;
}
.accent {
  color: rgba(255, 140, 0, 0.95);
}
.intro {
  max-width: 780px;
  font-size: clamp(0.95rem, 1.25vw, 1.1rem);
  color: #b0b8c1;
  text-align: center;
  margin: 0 0 1.4rem 0;
  line-height: 1.6;
}
.inline-link {
  color: rgba(255, 140, 0, 0.95);
  text-decoration: underline;
  font-weight: 600;
}
.metrics-strip {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.8rem;
  max-width: 920px;
}
.metric-pill {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 140, 0, 0.35);
  border-radius: 0.75rem;
  padding: 0.55rem 0.95rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 145px;
}
.metric-pill strong {
  color: #fff;
  font-size: 0.98rem;
}
.metric-pill span {
  color: #a9b5bf;
  font-size: 0.78rem;
}
.video-card {
  width: 100%;
  max-width: 48rem;
  border-radius: 1.2vw;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1.8rem;
}
.portfolio-video {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: none;
  border-radius: 0.9rem;
  background: #111;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
}
.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 1.2rem;
}
.download-cv-btn {
  display: inline-block;
  padding: 0.78em 2em;
  font-size: clamp(0.95rem, 1.3vw, 1.1rem);
  font-weight: 600;
  border-radius: 2em;
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s;
  text-align: center;
}
.primary-btn {
  color: #fff;
  background: rgba(255, 140, 0, 0.92);
  border: 2px solid rgba(255, 140, 0, 0.92);
}
.primary-btn:hover {
  background: #fff;
  color: rgba(255, 140, 0, 0.95);
  transform: translateY(-1px);
}
.secondary-btn {
  color: #e0e6ed;
  background: transparent;
  border: 2px solid rgba(255, 140, 0, 0.75);
}
.secondary-btn:hover {
  background: rgba(255, 140, 0, 0.15);
  color: #fff;
  transform: translateY(-1px);
}
.quick-links {
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
  justify-content: center;
  font-size: 0.95rem;
  color: #8896a3;
  margin-bottom: 1rem;
}
.quick-links a {
  color: #cbd5df;
  text-decoration: none;
}
.quick-links a:hover {
  color: rgba(255, 140, 0, 0.95);
  text-decoration: underline;
}
</style>
