<template>
  <div class="relative flex items-center justify-center">
    <!-- 背景模糊效果或其他容器，根据你原来的模板 -->
    <div class="morphing-tabs-container">
      <!-- tabs 列表 -->
      <div class="flex space-x-1 rounded-full bg-gray-100 p-1">
        <button
          v-for="tab in props.tabs"
          :key="tab"
          :class="cn(
            'relative px-4 py-2 text-sm font-medium transition-colors',
            activeTab === tab
              ? 'text-white'
              : 'text-gray-700 hover:text-gray-900'
          )"
          @click="$emit('update:activeTab', tab)"
        >
          {{ tab }}

          <!-- 活跃 tab 的背景动画 -->
          <span
            v-if="activeTab === tab"
            class="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
            :style="{ transform: 'scale(1.05)' }"
          />
        </button>
      </div>

      <!-- 你原来的 morphing / 动画效果部分，根据需要保留或调整 -->
      <!-- 例如 SVG 滤镜、背景球体等 -->
      <svg class="absolute inset-0 pointer-events-none" width="100%" height="100%">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  </div>
</template>

<script setup>
import { cn } from "@/lib/utils.js"

// 用 defineProps 替换 interface Props
const props = defineProps({
  tabs: {
    type: Array,
    required: true,
    default: () => []
  },
  activeTab: {
    type: String,
    required: true
  },
  // 如果原来有其他 props，比如 margin
  margin: {
    type: Number,
    default: 0
  }
})

// 如果需要 emits，可以显式定义
const emit = defineEmits(['update:activeTab'])
</script>

<style scoped>
/* 你原来的样式可以放这里，或者保持在全局 tailwind */
.morphing-tabs-container {
  position: relative;
  /* 其他你原来的样式 */
}
</style>