<template>
  <main class="page home-page">
    <header class="page-header">
      <h1>冰球杆生产报数系统</h1>
      <van-icon name="search" />
    </header>

    <AppCard class="profile">
      <div class="avatar">张</div>
      <div class="profile-main">
        <div class="name">张三</div>
        <div class="position">贴标员工</div>
      </div>
      <van-icon name="arrow" />
    </AppCard>

    <AppCard class="notice-card">
      <div class="notice-icon"><van-icon name="volume-o" /></div>
      <div class="notice-window">
        <div class="notice-content">
          <span>生产通知：{{ notices.join('　>>>　') }}</span>
          <span>生产通知：{{ notices.join('　>>>　') }}</span>
        </div>
      </div>
    </AppCard>

    <section class="process-grid">
      <button
        v-for="process in processes"
        :key="process.name"
        class="process-item"
        type="button"
        @click="handleProcess(process)"
      >
        <div class="process-icon">{{ process.icon }}</div>
        <div class="process-name">{{ process.name }}</div>
      </button>
    </section>

    <section class="inventory-section">
      <h2>库存管理</h2>
      <button class="inventory-entry" type="button" @click="router.push('/stock')">
        <div class="inventory-icon">📦</div>
        <span>水标库存</span>
      </button>
    </section>

    <BottomNav />
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const notices = ['今日下午3点设备维护', '7月份生产计划已更新', '请及时完成每日报数']
const processes = [
  { name: '下料', icon: '📦' },
  { name: '卷杆', icon: '🔄' },
  { name: '成型', icon: '🏭' },
  { name: '打磨', icon: '🔧' },
  { name: '喷漆', icon: '🎨' },
  { name: '贴标', icon: '🏷' },
  { name: '生产计划', icon: '📋' },
]

function handleProcess(process) {
  if (process.name === '贴标') {
    router.push('/label-report')
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  padding: 16px 16px 86px;
  background: #f5f7fa;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.page-header h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
}

.page-header .van-icon {
  font-size: 20px;
  color: #1677ff;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 16px;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  background: linear-gradient(135deg, #dbeafe, #1677ff);
  color: #ffffff;
  font-size: 22px;
  font-weight: 700;
}

.profile-main {
  flex: 1;
}

.name {
  font-size: 18px;
  font-weight: 700;
  color: #111827;
}

.position {
  margin-top: 4px;
  font-size: 14px;
  color: #6b7280;
}

.notice-card {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  margin-top: 14px;
  padding: 0 12px;
  overflow: hidden;
}

.notice-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  font-size: 16px;
  color: #1677ff;
  background: #eaf3ff;
}

.notice-window {
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.notice-content {
  display: flex;
  width: max-content;
  white-space: nowrap;
  font-size: 13px;
  color: #1f2937;
  animation: marquee 14s linear infinite;
}

.notice-content span {
  padding-right: 36px;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-50%);
  }
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 16px;
}

.process-item {
  height: 76px;
  border: 0;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 4px;
}

.process-icon {
  font-size: 24px;
  line-height: 1;
}

.process-name {
  max-width: 100%;
  font-size: 13px;
  line-height: 1.2;
  color: #1f2937;
  text-align: center;
}

.inventory-section {
  margin-top: 22px;
}

.inventory-section h2 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.inventory-entry {
  width: 100%;
  height: 58px;
  border: 0;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  font-size: 15px;
  font-weight: 700;
  color: #1f2937;
}

.inventory-icon {
  font-size: 24px;
}
</style>
