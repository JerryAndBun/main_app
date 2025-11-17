// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import { registerMicroApps, start } from 'qiankun'
import router from './router'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

const app = createApp(App)

// 注册子应用
registerMicroApps([
  {
    name: 'child_a',
    entry: '//localhost:5001', // child_a 的运行地址
    container: '#micro-container', // 挂载点
    activeRule: '/app-a', // 路由前缀（用于手动激活）
  },
  {
    name: 'child_b',
    entry: '//localhost:5002', // child_b 的运行地址
    container: '#micro-container',
    activeRule: '/app-b',
  },
])

// 启动 qiankun
start({ prefetch: false })

app.use(router).use(Antd)

app.mount('#app')
