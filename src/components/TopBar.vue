<template>
  <div class="top-bar-wrapper" :class="{ dark: isDarkMode }">
    <div class="top-bar">
      <img class="logo-img" src="../assets/acfun_logo.svg" alt="ACFun Logo" />

      <!-- 使用Ant Design Vue的Menu组件 -->
      <div class="nav-menu">
        <a-menu
          mode="horizontal"
          :selectedKeys="current"
          @click="handleMenuClick"
          class="flex-1"
        >
          <a-menu-item key="Homepage">
            首页
          </a-menu-item>
          <a-menu-item key="app-a">
            博客应用
          </a-menu-item>
          <a-menu-item key="app-b">
            工具应用
          </a-menu-item>
        </a-menu>

        <!-- 主题切换按钮 -->
        <a-button
          @click="toggleDarkMode"
          type="primary"
          class="theme-toggle-btn"
        >
          {{ toggleModeLabel }}
        </a-button>
      </div>
    </div>

    <div class="banner" v-if="current[0] === 'Homepage'">
      <img class="banner-img" src="../assets/ac娘banner.jpg" alt="Banner" />

      <!-- 消息发送区域 -->
      <div class="message-sender">
        <h3>发送消息给子应用</h3>
        <div class="sender-form">
          <a-input
            v-model:value="messageText"
            placeholder="输入要发送的消息..."
            @pressEnter="sendMessage"
          />
          <a-button type="primary" @click="sendMessage" :disabled="!messageText.trim()">
            发送
          </a-button>
        </div>
        <div class="target-selector">
          <a-radio-group v-model:value="targetApp" button-style="solid">
            <a-radio-button value="*">广播给所有应用</a-radio-button>
            <a-radio-button value="child_a">发送给子应用A</a-radio-button>
            <a-radio-button value="child_b">发送给子应用B</a-radio-button>
          </a-radio-group>
        </div>
      </div>
    </div>

    <div class="breadcrumb-container" v-else>
      <PageHeader @breadcrumb-click="changeCurrent"></PageHeader>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted } from 'vue'
import PageHeader from './pageHeader.vue'
import { useRouter } from 'vue-router'
// 使用统一的通信机制
import { qiankunComm } from '../utils/qiankun-communication'

const isDarkMode = ref(localStorage.getItem('darkMode') === 'true');
const router = useRouter()
const current = ref(['Homepage'])

// 消息发送状态
const messageText = ref('');
const targetApp = ref('*');

// 切换主题函数
const toggleDarkMode = () => {
  console.log('切换按钮被点击');
  const newMode = !isDarkMode.value;
  isDarkMode.value = newMode;
  localStorage.setItem('darkMode', newMode);

  // 使用新的通信机制发送主题切换消息
  qiankunComm.sendMessage({
    type: 'theme_change',
    isDarkMode: newMode
  }, '*'); // 广播给所有应用
};

// 计算属性实时生成切换按钮的label
const toggleModeLabel = computed(() => {
  return isDarkMode.value ? '切换白天模式' : '切换黑夜模式';
});

// 处理菜单点击
const handleMenuClick = ({ key }) => {
  console.log('菜单点击:', key);
  current.value = [key];

  // 根据key跳转到对应路径
  if (key === 'Homepage') {
    window.history.pushState(null, '', '/');
  } else if (key === 'app-a') {
    window.history.pushState(null, '', '/app-a');
  } else if (key === 'app-b') {
    window.history.pushState(null, '', '/app-b');
  }
};

// 监听来自子应用的消息
onMounted(() => {
  qiankunComm.onMessage('*', (message) => {
    console.log('主应用收到消息:', message);

    // 处理主题切换消息
    if (message.data.type === 'theme_change') {
      isDarkMode.value = message.data.isDarkMode;
      localStorage.setItem('darkMode', message.data.isDarkMode);
    }
  });

  // 初始化当前路径
  const path = window.location.pathname;
  if (path === '/') {
    current.value = ['Homepage'];
  } else {
    current.value = [path.substring(1)];
  }
});

const changeCurrent = (e) => {
  if (e.paths.length == 0) {
    current.value = ['Homepage'];
  } else {
    current.value = e.paths;
  }
  console.log('current.valuecurrent.value', current.value);
};

// 发送消息方法
const sendMessage = () => {
  if (!messageText.value.trim()) {
    return;
  }

  const messagePayload = {
    type: 'text_message',
    content: messageText.value.trim(),
    timestamp: Date.now(),
    fromMain: true
  };

  console.log('发送消息到:', targetApp.value, '内容:', messagePayload.content);

  qiankunComm.sendMessage(messagePayload, targetApp.value);

  // 清空输入框
  messageText.value = '';
};

onUnmounted(() => {
  qiankunComm.offMessage('*');
});
</script>

<style scoped>
.top-bar-wrapper {
  width: 100%;
  background-color: #fff;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.top-bar-wrapper.dark {
  background-color: #1e1e2e;
  color: #e0e0e0;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 60px;
}

.logo-img {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-menu :deep(.ant-menu) {
  background: transparent;
  border-bottom: none;
}

.theme-toggle-btn {
  margin-left: 16px;
}

.banner {
  width: 100%;
  height: 180px;
  overflow: hidden;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.breadcrumb-container {
  margin: 16px 20px;
}

/* 消息发送区域样式 */
.message-sender {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: rgba(255, 255, 255, 0.95);
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 300px;
  max-width: 400px;
}

.message-sender h3 {
  margin: 0 0 12px 0;
  color: #333;
  font-size: 16px;
}

.sender-form {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.sender-form :deep(.ant-input) {
  flex: 1;
}

.target-selector {
  margin-top: 8px;
}

.target-selector :deep(.ant-radio-group) {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.target-selector :deep(.ant-radio-button-wrapper) {
  text-align: left;
}

/* 暗黑模式适配 */
.top-bar-wrapper.dark .banner-img {
  filter: brightness(0.8);
}

.top-bar-wrapper.dark .message-sender {
  background: rgba(30, 30, 46, 0.95);
}

.top-bar-wrapper.dark .message-sender h3 {
  color: #e0e0e0;
}

@media (max-width: 768px) {
  .top-bar {
    padding: 0 12px;
    height: 50px;
  }

  .logo-img {
    height: 30px;
  }

  .banner {
    height: 120px;
  }
}
</style>