<template>
  <div id="app">
    <TopBar></TopBar>
    <!-- 微应用容器 -->
    <div id="micro-container"></div>
    <a-config-provider :theme="themeConfig">
      <router-view />
    </a-config-provider>
  </div>
</template>

<script setup>
import { h, ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import TopBar from './components/TopBar.vue'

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
    label: '首页',
    title: 'Homepage',
    onClick: () => go('/'),
  },
  {
    key: 'app-a',
    label: 'A应用',
    title: 'app-a',
    onClick: () => go('/app-a'),
  },
  {
    key: 'app-b',
    label: 'B应用',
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

<style lang="less">
// .nav-bar {
//   margin: 0 auto;
//   width: 100%;
//   max-width: 500px;
//   padding: 0 20px;

//   .ant-menu-horizontal {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     width: 100%;

//     // 重置 Ant Design 的默认样式
//     &::before {
//       display: none !important; // 隐藏 ::before 元素
//     }
//     // 重置 Ant Design 的默认样式
//     &::after {
//       display: none !important; // 隐藏 ::before 元素
//     }
//   }

//   ul {
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//   }
// }</style>