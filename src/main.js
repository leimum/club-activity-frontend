import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/login.vue'
import Home from './views/Home.vue'
import Dashboard from './views/Dashboard.vue'
import Club from './views/Club.vue'
import Activity from './views/Activity.vue'
import Signup from './views/Signup.vue'
import Checkin from './views/Checkin.vue'
import Profile from './views/Profile.vue'
import Register from './views/Register.vue'


const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  {
    path: '/home',
    component: Home,
    redirect: '/home/dashboard',
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'club', component: Club },
      { path: 'activity', component: Activity },
      { path: 'signup', component: Signup },
      { path: 'checkin', component: Checkin },
      { path: 'profile', component: Profile }
    ]
  }
]

const router = createRouter({ history: createWebHistory(), routes })

const app = createApp(App)
app.use(ElementPlus)
app.use(createPinia())
app.use(router)
app.mount('#app')
