<template>
  <main class="page detail-page">
    <van-nav-bar :title="`${stock.brand} ${stock.model}`" left-arrow @click-left="router.back()" />

    <section class="content">
      <AppCard class="info-card">
        <h2>基础信息</h2>
        <InfoRow label="品牌" :value="stock.brand" />
        <InfoRow label="型号" :value="stock.model" />
        <InfoRow label="刚性" :value="stock.flex" />
        <InfoRow label="颜色" :value="stock.color" />
        <InfoRow label="左右手" :value="stock.hand" />
      </AppCard>

      <AppCard class="info-card">
        <h2>库存信息</h2>
        <InfoRow label="当前库存" :value="stock.quantity" highlight />
        <InfoRow label="安全库存" :value="stock.safetyStock" />
        <InfoRow label="批次" :value="stock.batchNo" />
        <InfoRow label="生产日期" :value="stock.productionDate" />
        <div class="row">
          <span>状态</span>
          <StockStatusTag :status="status" />
        </div>
      </AppCard>

      <van-button
        v-if="canAdjustStock"
        block
        type="primary"
        class="adjust-btn"
        @click="router.push({ path: '/stock-adjust', query: { id: stock.id } })"
      >
        调整库存
      </van-button>

      <section class="logs">
        <h2>库存流水</h2>
        <AppCard v-for="log in currentStockLogs" :key="log.id" class="log-card">
          <div>
            <div class="log-date">{{ log.date }}</div>
            <div v-if="log.reason" class="log-reason">原因：{{ log.reason }}</div>
            <div class="log-operator">操作人：{{ log.operator }}</div>
          </div>
          <div class="log-right">
            <div class="log-type">{{ getStockLogTypeText(log.type) }}</div>
            <div class="log-qty" :class="{ minus: log.quantity < 0 }">
              {{ log.quantity > 0 ? '+' : '' }}{{ log.quantity }}
            </div>
          </div>
        </AppCard>
      </section>
    </section>
  </main>
</template>

<script setup>
import { computed, defineComponent, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import StockStatusTag from '../components/StockStatusTag.vue'
import {
  currentUser,
  getStockById,
  getStockLogTypeText,
  getStockLogsBySkuId,
  getStockStatus,
} from '../mock/stock'

const route = useRoute()
const router = useRouter()
const stock = computed(() => getStockById(route.query.id))
const status = computed(() => getStockStatus(stock.value))
const currentStockLogs = computed(() => getStockLogsBySkuId(stock.value.id))
const canAdjustStock = computed(() => ['admin', 'warehouse'].includes(currentUser.role))

const InfoRow = defineComponent({
  props: {
    label: String,
    value: [String, Number],
    highlight: Boolean,
  },
  setup(props) {
    return () =>
      h('div', { class: 'row' }, [
        h('span', props.label),
        h('strong', { class: props.highlight ? 'highlight' : '' }, props.value),
      ])
  },
})
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.content {
  display: grid;
  gap: 14px;
  padding: 12px 16px 24px;
}

.info-card,
.log-card {
  padding: 16px;
}

.adjust-btn {
  height: 44px;
  border-radius: 12px;
  font-weight: 600;
}

h2 {
  margin: 0 0 12px;
  font-size: 16px;
  color: #1f2937;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 0;
  font-size: 14px;
  color: #6b7280;
}

.row strong {
  color: #1f2937;
}

.row .highlight {
  font-size: 20px;
  color: #1677ff;
}

.logs h2 {
  margin: 4px 0 12px;
}

.log-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.log-date {
  font-size: 14px;
  font-weight: 700;
  color: #1f2937;
}

.log-operator {
  margin-top: 6px;
  font-size: 12px;
  color: #6b7280;
}

.log-reason {
  margin-top: 6px;
  font-size: 12px;
  color: #6b7280;
}

.log-right {
  text-align: right;
}

.log-type {
  font-size: 13px;
  color: #6b7280;
}

.log-qty {
  margin-top: 6px;
  font-size: 18px;
  font-weight: 700;
  color: #00a870;
}

.log-qty.minus {
  color: #ef4444;
}
</style>
