<!-- main/src/App.vue -->
<template>
  <div id="app">
    <nav style="padding: 10px; background: #eee">
      <a-menu v-model:selectedKeys="current" mode="horizontal" :items="items" />
    </nav>

    <!-- 微应用容器：必须始终存在，且不被 Vue 动态控制 -->
    <div id="micro-container"></div>
    <!-- 首页内容（仅当路径为 / 时显示） -->
    <div v-if="currentPath === '/'" style="padding: 20px; color: gray">
      <h2>欢迎来到微前端主应用！</h2>
      <p>请点击上方按钮切换子应用。</p>
    </div>
    <router-view />
  </div>
</template>

<script setup>
import { h, ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { MailOutlined, AppstoreOutlined } from '@ant-design/icons-vue'

const router = useRouter()
const route = useRoute()
const currentPath = ref(window.location.pathname)

watch(
  () => route.path,
  (value, oldvalue) => {
    console.log('new value', value)
    console.log('old value', oldvalue)
  }
)

const current = ref(['mail'])
const items = ref([
  {
    key: 'Homepage',
    icon: () => h(MailOutlined),
    label: '首页',
    title: 'Homepage',
    onClick: () => go('/'),
  },
  {
    key: 'app-a',
    icon: () => h(AppstoreOutlined),
    label: 'A 应用',
    title: 'app-a',
    onClick: () => go('/app-a'),
  },
  {
    key: 'app-b',
    icon: () => h(AppstoreOutlined),
    label: 'B 应用',
    title: 'app-b',
    onClick: () => go('/app-b'),
  },
])

// 监听 qiankun 的路由变化（可选）
onMounted(() => {
  // 初始化时根据当前路径激活对应子应用
  currentPath.value = window.location.pathname
})

const go = (path) => {
  currentPath.value = path
  // 关键：通过改变 URL 触发 qiankun 的 activeRule 匹配
  window.history.pushState(null, '', path)
}
</script>
