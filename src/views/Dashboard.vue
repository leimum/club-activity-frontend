<template>
  <h2>首页概览</h2>
  <p style="color:#666;">欢迎使用校园社团活动服务系统</p>

  <el-row :gutter="16" style="margin-top:16px;">
    <el-col :span="6">
      <el-card>
        <div style="text-align:center;">
          <div style="font-size:32px;font-weight:bold;color:#409EFF;">{{ stats.clubCount }}</div>
          <div style="color:#666;margin-top:8px;">社团总数</div>
        </div>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card>
        <div style="text-align:center;">
          <div style="font-size:32px;font-weight:bold;color:#67C23A;">{{ stats.activityCount }}</div>
          <div style="color:#666;margin-top:8px;">活动总数</div>
        </div>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card>
        <div style="text-align:center;">
          <div style="font-size:32px;font-weight:bold;color:#E6A23C;">{{ stats.signupCount }}</div>
          <div style="color:#666;margin-top:8px;">报名总数</div>
        </div>
      </el-card>
    </el-col>
    <el-col :span="6">
      <el-card>
        <div style="text-align:center;">
          <div style="font-size:32px;font-weight:bold;color:#F56C6C;">{{ stats.userCount }}</div>
          <div style="color:#666;margin-top:8px;">用户总数</div>
        </div>
      </el-card>
    </el-col>
  </el-row>

  <el-row :gutter="16" style="margin-top:16px;">
    <el-col :span="12">
      <el-card>
        <h3>活动报名人数统计</h3>
        <div ref="chartRef" style="height:300px;"></div>
      </el-card>
    </el-col>
    <el-col :span="12">
      <el-card>
        <h3>最新活动</h3>
        <el-table :data="recent" border size="small">
          <el-table-column prop="id" label="ID" width="60" />
          <el-table-column prop="title" label="活动标题" />
          <el-table-column prop="location" label="地点" />
        </el-table>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import request from '../utils/request.js'
import * as echarts from 'echarts'

const stats = ref({ clubCount: 0, activityCount: 0, signupCount: 0, userCount: 0 })
const recent = ref([])
const chartRef = ref(null)

const load = async () => {
  stats.value = (await request.get('/stats/overview')).data
  recent.value = (await request.get('/stats/recentActivities')).data
  const chartData = (await request.get('/stats/activityChart')).data
  await nextTick()
  renderChart(chartData)
}

const renderChart = (data) => {
  const chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.map(d => d.title),
      axisLabel: { rotate: 30, fontSize: 11 }
    },
    yAxis: { type: 'value' },
    series: [{
      type: 'bar',
      data: data.map(d => d.count),
      itemStyle: { color: '#409EFF', borderRadius: [4, 4, 0, 0] },
      barWidth: '40%'
    }]
  })
  window.addEventListener('resize', () => chart.resize())
}

onMounted(load)
</script>
