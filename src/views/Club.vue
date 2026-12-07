<template>
  <h2>{{ role === 3 ? '社团管理' : '社团中心' }}</h2>

  <div style="margin:16px 0;">
    <el-button v-if="role === 2" type="primary" @click="applyDialog = true">申请创建社团</el-button>
    <el-button v-if="role === 1" type="success" @click="joinDialog = true">加入社团</el-button>
  </div>

  <template v-if="role === 3">
    <h3>待审核社团</h3>
    <el-table :data="pendingList" border stripe style="margin-top:10px;margin-bottom:20px;">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="社团名称" />
      <el-table-column prop="category" label="分类" />
      <el-table-column prop="description" label="简介" />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button type="success" size="small" @click="approve(row.id, 1)">通过</el-button>
          <el-button type="danger" size="small" @click="approve(row.id, 2)">拒绝</el-button>
        </template>
      </el-table-column>
    </el-table>
  </template>

  <h3>全部社团</h3>
  <el-table :data="list" border stripe style="margin-top:10px;" @row-dblclick="showDetail">
    <el-table-column prop="id" label="ID" width="60" />
    <el-table-column prop="name" label="社团名称" />
    <el-table-column prop="category" label="分类" />
    <el-table-column prop="status" label="状态" width="100">
      <template #default="{ row }">
        <el-tag :type="row.status === 1 ? 'success' : 'warning'">
          {{ row.status === 1 ? '正常' : row.status === 0 ? '待审核' : '已注销' }}
        </el-tag>
      </template>
    </el-table-column>
  </el-table>

  <el-dialog v-model="detailVisible" title="社团详情" width="500px;">
    <el-descriptions :column="1" border>
      <el-descriptions-item label="社团名称">{{ detail.name }}</el-descriptions-item>
      <el-descriptions-item label="分类">{{ detail.category }}</el-descriptions-item>
      <el-descriptions-item label="社长">{{ detail.leaderName }}</el-descriptions-item>
      <el-descriptions-item label="成员数量">{{ detail.memberCount }} 人</el-descriptions-item>
      <el-descriptions-item label="社团简介">{{ detail.description }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>

  <el-dialog v-model="applyDialog" title="申请创建社团" width="500px;">
    <el-form :model="form" label-width="80px;">
      <el-form-item label="社团名"><el-input v-model="form.name" /></el-form-item>
      <el-form-item label="分类"><el-input v-model="form.category" /></el-form-item>
      <el-form-item label="简介"><el-input v-model="form.description" type="textarea" /></el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="applyDialog = false">取消</el-button>
      <el-button type="primary" @click="submitApply">提交申请</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="joinDialog" title="加入社团" width="500px;">
    <el-form :model="joinForm" label-width="80px;">
      <el-form-item label="社团名称">
        <el-input v-model="joinForm.clubName" placeholder="输入想加入的社团名称" />
      </el-form-item>
      <el-form-item label="年龄">
        <el-input v-model="joinForm.age" type="number" placeholder="输入你的年龄" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="joinDialog = false">取消</el-button>
      <el-button type="primary" @click="submitJoin">提交申请</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import request from '../utils/request.js'
import { ElMessage } from 'element-plus'

const role = ref(Number(localStorage.getItem('role')))
const list = ref([])
const pendingList = ref([])
const applyDialog = ref(false)
const joinDialog = ref(false)
const detailVisible = ref(false)
const detail = ref({})
const form = reactive({ name: '', category: '', description: '' })
const joinForm = reactive({ clubName: '', age: '' })

const load = async () => {
  list.value = (await request.get('/club/list')).data
  if (role.value === 3) {
    pendingList.value = (await request.get('/club/pending')).data
  }
}

const showDetail = async (row) => {
  const res = await request.get('/club/detail/' + row.id)
  detail.value = res.data
  detailVisible.value = true
}

const submitApply = async () => {
  await request.post('/club/apply', form)
  ElMessage.success('申请已提交')
  applyDialog.value = false
  load()
}

const submitJoin = async () => {
  const res = await request.post('/club/join', joinForm)
  if (res.data.code === 200) {
    ElMessage.success(res.data.message)
    joinDialog.value = false
    joinForm.clubName = ''
    joinForm.age = ''
  } else {
    ElMessage.error(res.data.message)
  }
}

const approve = async (id, status) => {
  await request.post('/club/approve', { id, status })
  ElMessage.success('操作成功')
  load()
}

onMounted(load)
</script>
