<template>
  <main class="page stock-page">
    <van-nav-bar title="水标库存" left-arrow @click-left="router.back()" />

    <section class="content">
      <van-button v-if="canManageSku()" block type="primary" class="add-sku-btn" @click="router.push('/stock-sku-add')">
        + 新增水标
      </van-button>
      <van-search v-model="keyword" placeholder="搜索品牌/型号" shape="round" />

      <section class="filters">
        <button
          v-for="item in filters"
          :key="item.value"
          class="filter-btn"
          :class="{ active: activeFilter === item.value }"
          type="button"
          @click="activeFilter = item.value"
        >
          {{ item.label }}
        </button>
      </section>

      <section class="stock-list">
        <InventoryCard
          v-for="stock in filteredStocks"
          :key="stock.id"
          :stock="stock"
          :status="getStockStatus(stock)"
          @click="router.push({ path: '/stock-detail', query: { id: stock.id } })"
        />
      </section>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import InventoryCard from '../components/InventoryCard.vue'
import { canManageSku, getStockStatus, stockList } from '../mock/stock'

const router = useRouter()
const keyword = ref('')
const activeFilter = ref('all')
const filters = [
  { label: '全部', value: 'all' },
  { label: '正常', value: 'normal' },
  { label: '预警', value: 'warning' },
  { label: '不足', value: 'shortage' },
]

const filteredStocks = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  return stockList.filter((stock) => {
    const status = getStockStatus(stock)
    const matchStatus = activeFilter.value === 'all' || status === activeFilter.value
    const matchKeyword =
      !text ||
      [stock.brand, stock.model].some((value) => value.toLowerCase().includes(text))

    return matchStatus && matchKeyword
  })
})
</script>

<style scoped>
.stock-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.content {
  padding: 8px 16px 24px;
}

.add-sku-btn {
  height: 42px;
  margin-bottom: 12px;
  border-radius: 12px;
  font-weight: 600;
}

:deep(.van-search) {
  padding: 0;
  background: transparent;
}

.filters {
  display: flex;
  gap: 10px;
  margin: 14px 0 16px;
}

.filter-btn {
  height: 32px;
  min-width: 58px;
  border: 0;
  border-radius: 999px;
  background: #ffffff;
  color: #6b7280;
  font-size: 13px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.filter-btn.active {
  color: #ffffff;
  background: #1677ff;
}

.stock-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
</style>
