<template>
  <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#f0f2f5;">
    <el-card style="width:400px;">
      <h2 style="text-align:center;margin-bottom:20px;">校园社团活动服务系统</h2>

      <el-form label-width="60px">
        <el-form-item label="身份">
          <el-radio-group v-model="role">
            <el-radio :value="1">用户</el-radio>
            <el-radio :value="2">社团社长</el-radio>
            <el-radio :value="3">管理员</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="账号">
          <el-input v-model="username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="password" type="password" placeholder="请输入密码" @keyup.enter="login" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" style="width:100%;" @click="login">登录</el-button>
        </el-form-item>
        <el-form-item>
          <div style="width:100%;text-align:center;">
            <el-link type="info" @click="$router.push('/register')">没有账号？去注册</el-link>
          </div>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '../utils/request.js'

const router = useRouter()
const username = ref('')
const password = ref('')
const role = ref(1)

const login = async () => {
  const res = await request.post('/login', {
    username: username.value,
    password: password.value,
    role: role.value
  })

  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('userId', res.data.userId)
    localStorage.setItem('realName', res.data.realName)
    localStorage.setItem('role', res.data.role)
    router.push('/home')
  } else {
    ElMessage.error(res.data.message)
  }
}
</script>
