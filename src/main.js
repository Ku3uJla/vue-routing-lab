import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Импорт конфигурации роутера

const app = createApp(App)

app.use(router) // Регистрация роутера в приложении

app.mount('#app')