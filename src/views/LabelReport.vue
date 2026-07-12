<template>
  <main class="page report-page">
    <van-nav-bar title="贴标报数" left-arrow @click-left="router.back()" />

    <section class="content">
      <AppCard class="date-card" @click="showCalendar = true">
        <div>
          <div class="date-label">日期</div>
          <div class="date-value">{{ todayText }}</div>
        </div>
        <van-icon name="calendar-o" />
      </AppCard>
      <van-calendar v-model:show="showCalendar" :default-date="reportDate" @confirm="onConfirmDate" />

      <h2>当前录入统计</h2>
      <section class="stats">
        <StatCard label="总数" :value="stats.total" />
        <StatCard label="儿童" :value="stats.child" tone="green" />
        <StatCard label="守门员" :value="stats.goalie" tone="orange" />
        <StatCard label="定制" :value="stats.custom" tone="purple" />
      </section>

      <section class="actions">
        <PrimaryButton icon="scan" @click="router.push('/scan-add')">扫码输入</PrimaryButton>
        <PrimaryButton plain icon="edit" @click="router.push('/manual-add')">手动输入</PrimaryButton>
      </section>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import PrimaryButton from '../components/PrimaryButton.vue'
import StatCard from '../components/StatCard.vue'

const router = useRouter()
const reportDate = ref(new Date())
const showCalendar = ref(false)
const stats = {
  total: 2580,
  child: 850,
  goalie: 120,
  custom: 50,
}

const todayText = computed(() => {
  const year = reportDate.value.getFullYear()
  const month = String(reportDate.value.getMonth() + 1).padStart(2, '0')
  const day = String(reportDate.value.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

function onConfirmDate(value) {
  reportDate.value = value
  showCalendar.value = false
}
</script>

<style scoped>
.report-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.content {
  padding: 12px 16px 24px;
}

.date-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
}

.date-label {
  font-size: 12px;
  color: #6b7280;
}

.date-value {
  margin-top: 6px;
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.date-card .van-icon {
  font-size: 22px;
  color: #1677ff;
}

h2 {
  margin: 22px 0 12px;
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.actions {
  display: grid;
  gap: 12px;
  margin-top: 28px;
}
</style>
