<template>
  <h2>活动签到</h2>

  <!-- 社长：生成签到码 -->
  <template v-if="role === 2">
    <el-card style="max-width:500px;margin-top:20px;">
      <h3>生成签到码</h3>
      <el-form label-width="80px" style="margin-top:16px;">
        <el-form-item label="活动ID">
          <el-input v-model="genActivityId" placeholder="输入活动ID" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="genCode">生成签到码</el-button>
        </el-form-item>
      </el-form>
      <el-alert v-if="generatedCode" :title="'签到码：' + generatedCode" type="success" :closable="false" style="margin-top:16px;" />
    </el-card>
  </template>

  <!-- 用户：输入签到码 -->
  <template v-else>
    <el-alert title="签到码由现场工作人员提供" type="warning" :closable="false" style="margin:16px 0;max-width:500px;" />
    <el-form :model="form" label-width="80px" style="max-width:500px;">
      <el-form-item label="活动ID">
        <el-input v-model="form.activityId" placeholder="输入活动ID" />
      </el-form-item>
      <el-form-item label="签到码">
        <el-input v-model="form.code" placeholder="输入6位签到码" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="doCheckin">签到</el-button>
      </el-form-item>
    </el-form>

    <el-dialog v-model="successDialog" title="签到成功" width="300px;" :show-close="false">
      <el-result icon="success" title="已成功签到" />
      <template #footer>
        <el-button type="primary" @click="successDialog = false">确定</el-button>
      </template>
    </el-dialog>
  </template>
</template>

<script setup>
import { ref, reactive } from 'vue'
import request from '../utils/request.js'
import { ElMessage } from 'element-plus'

const role = ref(Number(localStorage.getItem('role')))
const genActivityId = ref('')
const generatedCode = ref('')
const successDialog = ref(false)
const form = reactive({ activityId: '', code: '' })

const genCode = async () => {
  if (!genActivityId.value) {
    ElMessage.warning('请先输入活动ID')
    return
  }
  const res = await request.post('/activity/genCheckinCode?activityId=' + genActivityId.value)
  if (res.data.code === 200) {
    generatedCode.value = res.data.data
    ElMessage.success(res.data.message)
  } else {
    ElMessage.error(res.data.message)
  }
}

const doCheckin = async () => {
  const res = await request.post('/signup/checkin', form)
  if (res.data.code === 200) {
    successDialog.value = true
  } else {
    ElMessage.error(res.data.message)
  }
}
</script>
