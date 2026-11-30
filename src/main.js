import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import StylesEvaluation from './assets/cinema.css'

const app = createApp(App)

app.use(router)
app.use(StylesEvaluation)

app.mount('#app')
