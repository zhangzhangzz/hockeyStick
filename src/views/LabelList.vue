<template>
  <main class="page list-page">
    <van-nav-bar title="当前录入列表" left-arrow @click-left="router.back()" />

    <section class="fixed-stats">
      <StatCard label="总数" :value="stats.total" />
      <StatCard label="儿童" :value="stats.child" tone="green" />
      <StatCard label="守门员" :value="stats.goalie" tone="orange" />
      <StatCard label="定制" :value="stats.custom" tone="purple" />
    </section>

    <section class="list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </section>

    <section class="bottom-actions">
      <PrimaryButton plain @click="router.push('/label-report')">继续添加</PrimaryButton>
      <PrimaryButton @click="submitReport">提交报数</PrimaryButton>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import PrimaryButton from '../components/PrimaryButton.vue'
import ProductCard from '../components/ProductCard.vue'
import StatCard from '../components/StatCard.vue'

const router = useRouter()
const products = ref([
  {
    id: 1,
    brand: 'Bauer',
    model: 'Vapor XS Pro',
    flex: '50',
    blade: 'P92',
    color: '黑色',
    hand: '右手',
    quantity: 100,
    remark: '客户订单',
    isChild: false,
    isGoalie: false,
    isCustom: false,
  },
  {
    id: 2,
    brand: 'CCM',
    model: 'Jetspeed',
    flex: '40',
    blade: 'P29',
    color: '白色',
    hand: '左手',
    quantity: 60,
    remark: '儿童款',
    isChild: true,
    isGoalie: false,
    isCustom: false,
  },
  {
    id: 3,
    brand: 'True',
    model: 'HZRDUS',
    flex: '70',
    blade: 'TC2',
    color: '黑色',
    hand: '右手',
    quantity: 30,
    remark: '定制贴标',
    isChild: false,
    isGoalie: false,
    isCustom: true,
  },
])

const stats = computed(() => ({
  total: products.value.reduce((sum, item) => sum + item.quantity, 0),
  child: products.value.filter((item) => item.isChild).reduce((sum, item) => sum + item.quantity, 0),
  goalie: products.value.filter((item) => item.isGoalie).reduce((sum, item) => sum + item.quantity, 0),
  custom: products.value.filter((item) => item.isCustom).reduce((sum, item) => sum + item.quantity, 0),
}))

function handleEdit() {
  showToast('原型阶段：编辑仅展示入口')
}

function handleDelete(product) {
  products.value = products.value.filter((item) => item.id !== product.id)
}

function submitReport() {
  showToast('原型阶段：提交成功')
}
</script>

<style scoped>
.list-page {
  min-height: 100vh;
  padding-bottom: 92px;
  background: #f5f7fa;
}

.fixed-stats {
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 12px 16px 14px;
  background: #f5f7fa;
}

.list {
  display: grid;
  gap: 16px;
  padding: 2px 16px 18px;
}

.bottom-actions {
  position: fixed;
  left: 50%;
  bottom: 0;
  width: min(100%, 375px);
  transform: translateX(-50%);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: #ffffff;
  box-shadow: 0 -4px 16px rgba(31, 41, 55, 0.08);
}
</style>
