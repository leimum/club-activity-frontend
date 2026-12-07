<template>
  <h2>{{ role === 2 ? '我的社团' : '个人中心' }}</h2>

  <!-- 社长：个人信息 + 入团申请 + 社团成员 -->
  <template v-if="role === 2">
    <el-card style="margin-top:20px;">
      <h3>个人信息</h3>
      <el-descriptions :column="2" border style="margin-top:16px;">
        <el-descriptions-item label="姓名">{{ userInfo.realName }}</el-descriptions-item>
        <el-descriptions-item label="账号">{{ userInfo.username }}</el-descriptions-item>
        <el-descriptions-item label="身份">社团社长</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <h3 style="margin-top:24px;">入团申请</h3>
    <el-table :data="applications" border stripe style="margin-top:10px;">
      <el-table-column prop="name" label="申请人" />
      <el-table-column prop="position" label="申请角色" />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button type="success" size="small" @click="approveMember(row, 1)">通过</el-button>
          <el-button type="danger" size="small" @click="approveMember(row, 0)">拒绝</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;">
      <h3>社团成员</h3>
      <el-button type="danger" size="small" @click="removeDialog = true">管理团员</el-button>
    </div>
    <el-table :data="members" border stripe style="margin-top:10px;">
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="age" label="年龄" width="80" />
      <el-table-column label="入团时间">
        <template #default="{ row }">
          {{ formatJoinDate(row.joinTime) }}
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="removeDialog" title="踢出团员" width="400px;">
      <el-form label-width="80px;">
        <el-form-item label="团员姓名">
          <el-input v-model="removeName" placeholder="输入要踢出的团员姓名" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="removeDialog = false">取消</el-button>
        <el-button type="danger" @click="doRemove">确认踢出</el-button>
      </template>
    </el-dialog>
  </template>

  <!-- 普通用户：我报名的活动 -->
  <template v-else>
    <h3 style="margin-top:20px;">我报名的活动</h3>
    <el-table :data="list" border stripe style="margin-top:10px;">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="title" label="活动标题" />
      <el-table-column prop="location" label="地点" />
      <el-table-column prop="startTime" label="开始时间" />
    </el-table>
  </template>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request.js'
import { ElMessage } from 'element-plus'

const role = ref(Number(localStorage.getItem('role')))
const list = ref([])
const members = ref([])
const applications = ref([])
const userInfo = ref({})
const removeDialog = ref(false)
const removeName = ref('')

const formatJoinDate = (joinTime) => {
  if (!joinTime) return ''
  const start = new Date(joinTime)
  const now = new Date()
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  if (now.getDate() < start.getDate()) months--
  if (months < 0) months = 0
  const y = Math.floor(months / 12)
  const m = months % 12
  return (y > 0 ? y + '年' : '') + m + '个月'
}

const approveMember = async (row, status) => {
  const res = await request.post('/my/approveMember', { id: row.id, status })
  ElMessage.success(res.data)
  loadLeader()
}

const doRemove = async () => {
  const res = await request.post('/my/removeMember', { name: removeName.value })
  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    removeDialog.value = false
    removeName.value = ''
    loadLeader()
  } else {
    ElMessage.error(res.data.message)
  }
}

const loadLeader = async () => {
  userInfo.value = (await request.get('/my/info')).data
  members.value = (await request.get('/my/members')).data
  applications.value = (await request.get('/my/applications')).data
}

onMounted(async () => {
  if (role.value === 2) {
    loadLeader()
  } else {
    list.value = (await request.get('/my/activities')).data
  }
})
</script>
