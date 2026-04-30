<template>
  <div class="message-container">
    <h2>主应用消息发送中心</h2>

    <!-- 子应用A的消息发送区域 -->
    <div class="app-section">
      <h3>子应用 A</h3>
      <div class="input-group">
        <input type="text" v-model="appMessages.A" placeholder="请输入要发送给子应用A的消息" class="message-input" />
        <button @click="sendMsg('A')" class="send-button">发送消息给A</button>
      </div>
      <div class="preview">
        预览: {{ appMessages.A || '暂无消息' }}
      </div>
    </div>

    <!-- 子应用B的消息发送区域 -->
    <div class="app-section">
      <h3>子应用 B</h3>
      <div class="input-group">
        <input type="text" v-model="appMessages.B" placeholder="请输入要发送给子应用B的消息" class="message-input" />
        <button @click="sendMsg('B')" class="send-button">发送消息给B</button>
      </div>
      <div class="preview">
        预览: {{ appMessages.B || '暂无消息' }}
      </div>
    </div>

    <!-- 全局消息显示区域 -->
    <div class="global-message">
      <h3>最近发送的消息记录</h3>
      <div v-if="sentMessages.length === 0" class="no-messages">
        暂无消息记录
      </div>
      <div v-else class="message-history">
        <div v-for="(msg, index) in sentMessages" :key="index" class="message-item">
          <span class="app-name">[{{ msg.app }}]</span>
          <span class="message-content">{{ msg.content }}</span>
          <span class="timestamp">{{ msg.timestamp }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { setGlobalMessage } from "@/utils/qiankun-actions";
console.log('主应用判断是否在乾坤框架中', window.__POWERED_BY_QIANKUN__);

// 为每个子应用维护独立的消息输入
const appMessages = reactive({
  A: "",
  B: "",
  C: "",
  D: ""
});

// 发送历史记录
const sentMessages = ref([]);

// 获取当前时间格式化函数
const getCurrentTime = () => {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
};

// 统一的发送消息函数，通过subAppName区分目标子应用
const sendMsg = (subAppName) => {
  const messageContent = appMessages[subAppName];

  if (!messageContent.trim()) {
    alert(`请先输入要发送给子应用${subAppName}的消息`);
    return;
  }

  console.log(`准备发送消息到子应用${subAppName}:`, messageContent);

  // 构造发送给特定子应用的消息对象
  const messagePayload = {
    targetApp: subAppName,
    msgFromMain: messageContent,
    timestamp: Date.now()
  };

  // 通过 qiankun 的全局状态管理发送消息给子应用

  if (window.__POWERED_BY_QIANKUN__) {
    // 如果在 qiankun 环境中
    console.log(`乾坤环境 - 发送给子应用${subAppName}:`, messageContent);

    // 使用扩展的全局状态，包含目标应用信息
    window.globalActions?.setGlobalState({
      msgFromMain: messageContent,
      targetApp: subAppName,
      timestamp: Date.now()
    });
  } else {
    // 非 qiankun 环境下使用 postMessage 作为备选方案
    console.log(`非乾坤环境 - 发送给子应用${subAppName}:`, messageContent);

    window.postMessage(
      {
        type: "FROM_MAIN_APP",
        targetApp: subAppName,
        data: messageContent,
        timestamp: Date.now()
      },
      "*"
    );
  }

  // 更新全局消息状态（保持原有功能）
  setGlobalMessage(messagePayload);

  // 记录发送历史
  sentMessages.value.unshift({
    app: subAppName,
    content: messageContent,
    timestamp: getCurrentTime()
  });

  // 限制历史记录数量
  if (sentMessages.value.length > 10) {
    sentMessages.value.pop();
  }

  // 清空对应输入框
  appMessages[subAppName] = "";

  console.log(`消息已发送到子应用${subAppName}`);
};
</script>

<style scoped>
.message-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.app-section {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

h3 {
  margin: 0 0 15px 0;
  color: #42b983;
  font-size: 18px;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  align-items: center;
}

.message-input {
  flex: 1;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.message-input:focus {
  outline: none;
  border-color: #42b983;
}

.send-button {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.send-button:hover {
  background-color: #359c6d;
}

.preview {
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.global-message {
  background: white;
  border: 2px solid #42b983;
  border-radius: 8px;
  padding: 20px;
  margin-top: 30px;
}

.global-message h3 {
  margin-top: 0;
  color: #333;
}

.no-messages {
  text-align: center;
  color: #999;
  font-style: italic;
  padding: 20px;
}

.message-history {
  max-height: 300px;
  overflow-y: auto;
}

.message-item {
  padding: 10px;
  border-bottom: 1px solid #eee;
  display: flex;
  gap: 10px;
  align-items: center;
}

.message-item:last-child {
  border-bottom: none;
}

.app-name {
  background: #42b983;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}

.message-content {
  flex: 1;
  color: #333;
}

.timestamp {
  color: #999;
  font-size: 12px;
}
</style>