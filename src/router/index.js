import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { defineComponent } from 'vue'

// 使用defineComponent定义空组件用于匹配微应用路由但不渲染任何内容
const MicroAppRoute = defineComponent({
  render() {
    return null
  },
})

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  // 匹配微应用路径但不进行实际渲染
  {
    path: '/app-a',
    name: 'appA',
    component: MicroAppRoute,
  },
  // 404页面处理未知路径
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/AboutView.vue'), // 这里应该是你的404页面
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
