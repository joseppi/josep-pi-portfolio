import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import ProjectsView from './views/ProjectsView.vue'
import CareerView from './views/CareerView.vue'
import AboutView from './views/AboutView.vue'
import PossessedKingdomView from './views/projects/PossessedKingdomView.vue'
import OmNomPiratesProjectView from './views/projects/OmNomPiratesProjectView.vue'
import JustKillProjectView from './views/projects/JustKillProjectView.vue'
import LivingWorldsProjectView from './views/projects/LivingWorldsProjectView.vue'
import FilminProjectView from './views/projects/FilminProjectView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/projects', component: ProjectsView },
  { path: '/career', component: CareerView },
  { path: '/about', component: AboutView },
  { path: '/possessedkingdom', component: PossessedKingdomView },
  { path: '/trustnogod', redirect: '/possessedkingdom' },
  { path: '/omnompirates', component: OmNomPiratesProjectView },
  { path: '/justkill', component: JustKillProjectView },
  { path: '/livingworlds', component: LivingWorldsProjectView },
  { path: '/filmin', component: FilminProjectView },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

createApp(App).use(router).mount('#app')
