<template>
  <h2>{{ role === 1 ? '活动报名' : '活动大厅' }}</h2>
  <el-table :data="list" border stripe style="margin-top:16px;" @row-dblclick="showDetail">
    <el-table-column prop="id" label="ID" width="60" />
    <el-table-column prop="title" label="活动标题" />
    <el-table-column prop="location" label="地点" />
    <el-table-column prop="startTime" label="开始时间" width="160" />
    <el-table-column label="活动状态" width="100">
      <template #default="{ row }">
        <el-tag :type="getActivityStatus(row) === '进行中' ? 'success' : 'info'">
          {{ getActivityStatus(row) }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="maxCount" label="人数上限" width="90" />
    <el-table-column prop="signupCount" label="已报名" width="80" />
    <el-table-column v-if="role === 1" label="操作" width="180">
      <template #default="{ row }">
        <template v-if="signedIds.includes(row.id)">
          <el-button type="success" size="small" disabled>已报名</el-button>
          <el-button type="danger" size="small" @click="cancel(row.id)">取消</el-button>
        </template>
        <el-button v-else type="primary" size="small" @click="signup(row)">报名</el-button>
      </template>
    </el-table-column>
  </el-table>

  <el-dialog v-model="detailVisible" title="活动详情" width="500px;">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="活动标题">{{ detail.title }}</el-descriptions-item>
      <el-descriptions-item label="地点">{{ detail.location }}</el-descriptions-item>
      <el-descriptions-item label="开始时间">{{ detail.startTime }}</el-descriptions-item>
      <el-descriptions-item label="结束时间">{{ detail.endTime }}</el-descriptions-item>
      <el-descriptions-item label="人数上限">{{ detail.maxCount }}</el-descriptions-item>
      <el-descriptions-item label="已报名">{{ detail.signupCount }}</el-descriptions-item>
      <el-descriptions-item label="简介">{{ detail.description }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request.js'
import { ElMessage, ElMessageBox } from 'element-plus'

const role = ref(Number(localStorage.getItem('role')))
const list = ref([])
const signedIds = ref([])
const detailVisible = ref(false)
const detail = ref({})

const getActivityStatus = (row) => {
  const now = new Date()
  const start = new Date(row.startTime)
  const end = new Date(row.endTime)
  if (now < start) return '未开始'
  if (now > end) return '已结束'
  return '进行中'
}

const load = async () => {
  list.value = (await request.get('/activity/list')).data
  if (role.value === 1) {
    const myRes = await request.get('/my/activities')
    signedIds.value = myRes.data.map(a => a.id)
  }
}

const showDetail = (row) => {
  detail.value = row
  detailVisible.value = true
}

const signup = async (row) => {
  if (getActivityStatus(row) === '已结束') {
    ElMessageBox.alert('该活动已结束，无法报名', '提示', { type: 'warning' })
    return
  }
  const res = await request.post('/signup/add', { activityId: row.id })
  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    load()
  } else {
    ElMessage.error(res.data.message)
  }
}

const cancel = async (activityId) => {
  const res = await request.post('/signup/cancel', { activityId })
  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    load()
  } else {
    ElMessage.error(res.data.message)
  }
}

onMounted(load)
</script>
