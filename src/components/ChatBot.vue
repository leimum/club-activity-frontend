<template>
  <div class="chat-bot">
    <div class="chat-btn" @click="visible = !visible">AI</div>

    <el-drawer v-model="visible" direction="rtl" size="360px" :with-header="false">
      <div class="chat-header">
        <span>社团智能助手</span>
        <span class="close" @click="visible = false">×</span>
      </div>

      <div class="chat-body" ref="bodyRef">
        <div v-for="(m, i) in messages" :key="i" :class="['msg', m.role]">
          <div class="bubble">{{ m.content }}</div>
        </div>
        <div v-if="loading" class="msg bot">
          <div class="bubble">正在思考中...</div>
        </div>
      </div>

      <div class="chat-footer">
        <el-input
          v-model="input"
          placeholder="输入问题后回车发送"
          :disabled="loading"
          @keyup.enter="send"
        >
          <template #append>
            <el-button :loading="loading" @click="send">发送</el-button>
          </template>
        </el-input>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import request from '../utils/request.js'

const visible = ref(false)
const input = ref('')
const loading = ref(false)
const bodyRef = ref(null)
const messages = ref([
  { role: 'bot', content: '你好，我是社团智能助手，可以问社团、活动、报名、签到等问题。' }
])

const scrollBottom = async () => {
  await nextTick()
  if (bodyRef.value) {
    bodyRef.value.scrollTop = bodyRef.value.scrollHeight
  }
}

const send = async () => {
  const text = input.value.trim()
  if (!text || loading.value) return

  messages.value.push({ role: 'user', content: text })
  input.value = ''
  loading.value = true
  await scrollBottom()

  try {
    const res = await request.post('/chat/ask', { question: text }, { timeout: 60000 })
    const data = res.data || {}
    messages.value.push({ role: 'bot', content: data.answer || '没有收到回答' })
  } catch (e) {
    messages.value.push({ role: 'bot', content: '请求失败，请稍后重试' })
  } finally {
    loading.value = false
    await scrollBottom()
  }
}
</script>

<style scoped>
.chat-bot {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 9999;
}
.chat-btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #409eff;
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.4);
  transition: transform 0.2s;
}
.chat-btn:hover {
  transform: scale(1.08);
}
.chat-header {
  padding: 14px 16px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}
.close {
  cursor: pointer;
  font-size: 18px;
  color: #909399;
}
:deep(.el-drawer__body) {
  padding: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.chat-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px;
  background: #f5f7fa;
  box-sizing: border-box;
}
.msg {
  margin-bottom: 12px;
  display: flex;
}
.msg.user {
  justify-content: flex-end;
}
.bubble {
  max-width: 76%;
  padding: 8px 12px;
  border-radius: 8px;
  line-height: 1.5;
  white-space: pre-wrap;
  font-size: 14px;
  word-break: break-word;
}
.msg.bot .bubble {
  background: #fff;
  border: 1px solid #e4e7ed;
  color: #303133;
}
.msg.user .bubble {
  background: #409eff;
  color: #fff;
}
.chat-footer {
  padding: 10px 12px;
  border-top: 1px solid #eee;
}
</style>
