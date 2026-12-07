<template>
  <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#f0f2f5;">
    <el-card style="width:400px;">
      <h2 style="text-align:center;margin-bottom:20px;">注册账号</h2>

      <el-form label-width="80px">
        <el-form-item label="身份">
          <el-radio-group v-model="form.role">
            <el-radio :value="1">普通用户</el-radio>
            <el-radio :value="2">社团社长</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="设置用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="设置密码" />
        </el-form-item>
        <el-form-item label="姓名">
          <el-input v-model="form.realName" placeholder="真实姓名" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" style="width:100%;" @click="register">注册</el-button>
        </el-form-item>
        <el-form-item>
          <div style="width:100%;text-align:center;">
            <el-link @click="$router.push('/login')">已有账号？去登录</el-link>
          </div>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '../utils/request.js'

const router = useRouter()
const form = reactive({ username: '', password: '', realName: '', role: 1 })

const register = async () => {
  const res = await request.post('/register', form)
  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    router.push('/login')
  } else {
    ElMessage.error(res.data.message)
  }
}
</script>
