import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// アプリケーションインスタンスの作成
const app = createApp(App)

// Pinia状態管理の登録
const pinia = createPinia()
app.use(pinia)

// Vue Routerの登録
app.use(router)

// アプリケーションのマウント
app.mount('#app')
