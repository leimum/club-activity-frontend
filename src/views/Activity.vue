<template>
  <h2>活动管理</h2>
  <div style="margin:16px 0;">
    <el-button type="primary" @click="dialogVisible = true">发布活动</el-button>
    <el-button type="danger" @click="cancelDialog = true">取消活动</el-button>
  </div>

  <el-table :data="list" border stripe>
    <el-table-column prop="id" label="ID" width="60" />
    <el-table-column prop="title" label="活动标题" />
    <el-table-column prop="location" label="地点" />
    <el-table-column prop="startTime" label="开始时间" />
    <el-table-column prop="maxCount" label="人数上限" width="90" />
    <el-table-column prop="signupCount" label="已报名" width="80" />
    <el-table-column label="状态" width="100">
      <template #default="{ row }">
        <el-tag v-if="row.status === 1" type="success">已发布</el-tag>
        <el-tag v-else type="info">已取消</el-tag>
      </template>
    </el-table-column>
  </el-table>

  <el-dialog v-model="dialogVisible" title="发布活动" width="500px;">
    <el-form :model="form" label-width="80px;">
      <el-form-item label="标题"><el-input v-model="form.title" /></el-form-item>
      <el-form-item label="地点"><el-input v-model="form.location" /></el-form-item>
      <el-form-item label="开始时间">
        <el-date-picker v-model="form.startTime" type="datetime" placeholder="选择开始时间" />
      </el-form-item>
      <el-form-item label="结束时间">
        <el-date-picker v-model="form.endTime" type="datetime" placeholder="选择结束时间" />
      </el-form-item>
      <el-form-item label="人数上限"><el-input v-model="form.maxCount" type="number" /></el-form-item>
      <el-form-item label="简介"><el-input v-model="form.description" type="textarea" /></el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="add">发布</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="cancelDialog" title="取消活动" width="500px;">
    <el-form :model="cancelForm" label-width="80px;">
      <el-form-item label="活动ID">
        <el-input v-model="cancelForm.id" placeholder="输入要取消的活动ID" />
      </el-form-item>
      <el-form-item label="取消理由">
        <el-input v-model="cancelForm.reason" type="textarea" placeholder="请输入取消理由" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="cancelDialog = false">关闭</el-button>
      <el-button type="danger" @click="doCancel">确认取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import request from '../utils/request.js'
import { ElMessage } from 'element-plus'

const list = ref([])
const dialogVisible = ref(false)
const cancelDialog = ref(false)
const form = reactive({ title: '', location: '', startTime: '', endTime: '', maxCount: 50, description: '', clubId: 1 })
const cancelForm = reactive({ id: '', reason: '' })

const load = async () => {
  list.value = (await request.get('/activity/list')).data
}

const add = async () => {
  await request.post('/activity/add', form)
  ElMessage.success('发布成功')
  dialogVisible.value = false
  form.title = ''
  form.location = ''
  form.startTime = ''
  form.endTime = ''
  form.description = ''
  load()
}

const doCancel = async () => {
  const res = await request.post('/activity/cancel', cancelForm)
  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    cancelDialog.value = false
    cancelForm.id = ''
    cancelForm.reason = ''
    load()
  } else {
    ElMessage.error(res.data.message)
  }
}

onMounted(load)
</script>
