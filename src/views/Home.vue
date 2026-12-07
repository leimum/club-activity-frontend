<template>
  <el-container style="height:100vh;">
    <el-aside width="200px" style="background:#304156;">
      <div style="color:#fff;text-align:center;padding:20px 0;font-size:16px;font-weight:bold;">校园社团系统</div>
      <el-menu
        :default-active="activeMenu"
        router
        background-color="#304156"
        text-color="#fff"
        active-text-color="#409EFF"
      >
        <el-menu-item index="/home/dashboard">
          <span>首页概览</span>
        </el-menu-item>
        <el-menu-item index="/home/club">
          <span>{{ role === 3 ? '社团管理' : '社团中心' }}</span>
        </el-menu-item>
        <el-menu-item v-if="role !== 1" index="/home/activity">
          <span>活动管理</span>
        </el-menu-item>
        <el-menu-item index="/home/signup">
          <span>{{ role === 1 ? '活动报名' : '活动大厅' }}</span>
        </el-menu-item>
        <el-menu-item v-if="role !== 3" index="/home/checkin">
          <span>活动签到</span>
        </el-menu-item>
        <el-menu-item v-if="role !== 3" index="/home/profile">
          <span>{{ role === 2 ? '我的社团' : '个人中心' }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header style="background:#fff;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eee;">
        <span style="font-weight:bold;">{{ realName }}</span>
        <el-button type="danger" size="small" @click="logout">退出登录</el-button>
      </el-header>
      <el-main style="background:#f0f2f5;">
        <router-view />
      </el-main>
    </el-container>

    <ChatBot />
  </el-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '../utils/request.js'
import ChatBot from '../components/ChatBot.vue'

const route = useRoute()
const router = useRouter()
const activeMenu = ref(route.path)
const realName = ref(localStorage.getItem('realName') || '')
const role = ref(Number(localStorage.getItem('role')))

const logout = async () => {
  await request.post('/logout')
  ElMessage.success('已退出')
  localStorage.clear()
  router.push('/login')
}
</script>
