<template>
  <section class="view-section">
    <h1>About Me</h1>
    <div class="contact-strip">
      <span><b>Location:</b> Barcelona, Catalonia, Spain (EU work authorization)</span>
      <span><b>Email:</b> <a href="mailto:josep.pi.serra@gmail.com">josep.pi.serra@gmail.com</a></span>
      <span><b>Phone:</b> +34 696-800-470</span>
      <span><b>LinkedIn:</b> <a href="https://www.linkedin.com/in/josep-pi-serra/" target="_blank" rel="noopener">linkedin.com/in/josep-pi-serra</a></span>
      <span><b>GitHub:</b> <a href="https://github.com/joseppi" target="_blank" rel="noopener">github.com/joseppi</a></span>
    </div>

    <h2>Hi, I'm Josep Pi Serra!</h2>
    <p>
      I'm a <b>Software Engineer</b> with <b>4+ years of commercial C# and OOP experience</b>, currently focusing my career on <b>Python Backend and Applied AI engineering</b> through PontIA's AI, Cloud Computing &amp; DevOps programme.
    </p>
    <p>
      Most recently, I served as the sole programmer and designer in a 5-person team shipping <router-link to="/possessedkingdom"><b><u>Possessed Kingdom v1.0</u></b></router-link> commercially on Steam in 7 languages (95% positive reviews across demo and launch; 180+ verified press and creator features), complete with live GameAnalytics production telemetry and custom dashboards.
    </p>
    <p>
      I value clean architecture, open communication, constructive code reviews, and collaborative problem-solving. Outside of engineering, here is a bit more about what keeps me energized:
    </p>

    <div class="about-grid">
      <div class="about-row">
        <div class="about-video-embed">
          <iframe
            src="https://www.youtube.com/embed/XrA5OH9hFFk"
            title="Piano YouTube Short"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            style="width:100%; height:100%; border-radius:0.7rem; background:#222;"
          ></iframe>
        </div>
        <div class="about-task">
          <div class="youtube-channel-link-centered">
            <h3>Piano, YouTube &amp; Teaching</h3>
            <a class="youtube-channel-link" href="https://www.youtube.com/@JosepPi" target="_blank" rel="noopener" aria-label="YouTube Piano Channel">
              <img :src="base + 'youtube-icon.svg'" alt="YouTube Channel" class="youtube-icon" />
            </a>
          </div>
          <p>
            I have been <b>playing piano for many years</b> and taught piano to children and teenagers alongside university. I run a YouTube channel to share music and track my progress over the years.
          </p>
        </div>
      </div>

      <div class="about-row">
        <div class="about-task left">
          <h3>Sports &amp; Self-Care</h3>
          <p>I enjoy sports, especially <b>ping pong</b> and <b>basketball</b>. Staying active and taking care of my health is an important part of my routine.</p>
        </div>
        <div class="about-image sports-image"></div>
      </div>

      <div class="about-row">
        <div class="about-image strategy-chess-image"></div>
        <div class="about-task">
          <h3>Strategy Games</h3>
          <p>
            I love strategy games like <b>Chess</b> and <b>StarCraft</b>. I find it fascinating how many different paths can lead to victory — thankfully I can still enjoy that freedom even without being a grandmaster!
          </p>
          <p><b>Fun fact:</b> this photo was taken during a blackout at home — the perfect excuse to play chess.</p>
        </div>
      </div>

      <div class="about-row" style="margin-bottom: 2rem;">
        <div class="about-task left">
          <h3>Food &amp; Cooking</h3>
          <p>I love food and occasionally <b>attend cooking classes</b> to expand my culinary skills — above all, I enjoy exploring new flavors.</p>
        </div>
        <div class="about-image food-image"></div>
      </div>
    </div>

    <h2>Let's Talk!</h2>
    <p>Looking for a Backend / Applied AI Software Engineer (or want to talk engineering and games)? Feel free to reach out or book a call:</p>
    <a
      href="https://calendly.com/josep-pi-serra/60min"
      target="_blank"
      rel="noopener"
      style="text-decoration: none; color: #ff9800; font-size: 1.2rem; font-weight: 600; display: inline-flex; align-items: center; gap: 0.5rem;"
    >
      <h3>📅 Schedule a meeting</h3>
    </a>
  </section>
</template>

<script setup>
const base = import.meta.env.BASE_URL
</script>

<style scoped>
.contact-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.4rem;
  background: #1a2128;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.8rem;
  padding: 1rem 1.25rem;
  margin-bottom: 1.6rem;
  font-size: 0.95rem;
}
.contact-strip a {
  color: rgba(255, 140, 0, 0.95);
  text-decoration: none;
}
.contact-strip a:hover {
  text-decoration: underline;
}
.about-grid {
  width: 100%;
  max-width: 1800px;
  display: flex;
  flex-direction: column;
  gap: 2.5vw;
  margin-top: 2rem;
}
.about-row {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1vw;
}
.about-image {
  width: 100%;
  max-width: 440px;
  min-height: 240px;
  aspect-ratio: 16 / 9;
  background: #222;
  border: 2px solid #b0b8c1;
  border-radius: 0.7rem;
  flex-shrink: 0;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  display: block;
}
.about-task {
  flex: 1 1 0;
  margin-left: 1vw;
}
.about-task.left {
  margin-left: 0;
  margin-right: 1vw;
  align-items: flex-end;
  text-align: right;
}
.about-video-embed {
  width: 100%;
  max-width: 330px;
  min-width: 220px;
  min-height: 330px;
  aspect-ratio: 9 / 16;
  background: #222;
  border: 2px solid #b0b8c1;
  border-radius: 0.7rem;
  flex-shrink: 0;
  display: block;
  overflow: hidden;
}
.youtube-channel-link-centered {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 1.2rem;
}
.youtube-icon {
  width: 2.8rem;
  height: 2.8rem;
  display: block;
  transition: transform 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}
.youtube-channel-link:hover .youtube-icon {
  transform: scale(1.2);
}
@media (max-width: 720px) {
  .about-row {
    flex-direction: column;
    align-items: center;
    gap: 1vw;
  }
  .about-task.left,
  .about-task {
    order: 1;
    margin: 0;
    align-items: center;
    text-align: center;
  }
  .about-image {
    order: 2;
    max-width: 440px;
  }
  .about-video-embed {
    order: 2;
    width: 45vw;
    height: 45vw;
    max-width: 220px;
    max-height: 220px;
  }
}
.sports-image {
  background-image: url('/sports-basket.png');
  background-size: 150%;
  background-position: 50% 0%;
  aspect-ratio: 695 / 1153;
  max-width: 220px;
}
.food-image {
  background-image: url('/food-college.png');
  background-size: cover;
  background-position: center;
  aspect-ratio: auto;
  max-width: 440px;
  width: 90%;
}
.strategy-chess-image {
  background-image: url('/strategy-chess.png');
  background-size: cover;
  background-position: center;
  aspect-ratio: auto;
  min-height: 280px;
}
a u {
  color: rgba(255, 140, 0, 0.95);
}
</style>
