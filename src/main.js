// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import { registerMicroApps, start } from 'qiankun'
import router from './router'
import Antd from 'ant-design-vue'
// 引入 motion-v
import Motion from 'motion-v'
import 'ant-design-vue/dist/reset.css'
import './assets/main.css'

// 引入统一的通信机制
import { qiankunComm } from './utils/qiankun-communication'

// 初始化主应用通信
qiankunComm.init(null, 'main_app', true)

// 先注册子应用再创建Vue实例
const microApps = [
  {
    name: 'child_a',
    entry: '//localhost:5001', // child_a 的运行地址
    container: '#micro-container', // 挂载点
    activeRule: '/app-a', // 路由前缀（用于手动激活）
    props: {
      onGlobalStateChange: qiankunComm.actions.onGlobalStateChange,
      setGlobalState: qiankunComm.actions.setGlobalState,
      offGlobalStateChange: qiankunComm.actions.offGlobalStateChange,
      appName: 'child_a'
    },
  },
  {
    name: 'child_b',
    entry: '//localhost:5002', // child_b 的运行地址
    container: '#micro-container',
    activeRule: '/app-b',
    props: {
      onGlobalStateChange: qiankunComm.actions.onGlobalStateChange,
      setGlobalState: qiankunComm.actions.setGlobalState,
      offGlobalStateChange: qiankunComm.actions.offGlobalStateChange,
      appName: 'child_b'
    },
  },
]

registerMicroApps(microApps)

// 创建Vue实例
const app = createApp(App)
app.use(router).use(Antd).use(Motion)
app.mount('#app')

// 在Vue实例挂载后启动乾坤
start({
  prefetch: true, // 启用预加载
  sandbox: {
    strictStyleIsolation: true, // 启用严格样式隔离
    experimentalStyleIsolation: true // 启用实验性样式隔离
  }
})

console.log('乾坤微前端启动完成')
