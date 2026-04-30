<template>
  <div class="breadcrumb">
    <a-breadcrumb :routes="routes">
      <template #itemRender="{ route, paths }">
        <span v-if="routes.indexOf(route) === routes.length - 1">
          {{ route.breadcrumbName }}
        </span>
        <!-- 核心：给router-link加@click.native捕获原生点击，触发事件 -->
        <router-link v-else :to="`${basePath}/${paths.join('/')}`" @click.native="handleBreadcrumbClick(route, paths)">
          {{ route.breadcrumbName }}
        </router-link>
      </template>
    </a-breadcrumb>
    <br />
  </div>
</template>

<script setup>
import { ref } from 'vue';
// 无需引入router，router-link会自动处理跳转，仅需派发事件
const emit = defineEmits(['breadcrumbClick']); // 声明自定义事件

const basePath = '';
const routes = ref([
  { path: '/', breadcrumbName: '首页' },
  { path: '/blog', breadcrumbName: '博客' },
]);

// 面包屑点击事件：直接派发事件给父组件（路由跳转由router-link自动完成）
const handleBreadcrumbClick = (route, paths) => {
  // 派发事件，传递关键参数，父组件可根据这些参数更新数据
  console.log('pathspathspaths', paths);

  emit('breadcrumbClick', { paths });
};
</script>
<style scoped>
/* 核心修复：scoped + :deep() 替代 ::v-deep */
:deep(.ant-breadcrumb) {
  font-size: 18px !important;
}
</style>