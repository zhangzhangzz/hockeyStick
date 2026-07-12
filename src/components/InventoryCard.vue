<template>
  <section class="inventory-card" @click="$emit('click')">
    <div class="title">{{ stock.brand }} {{ stock.model }}</div>
    <div class="spec-list">
      <div>刚性：{{ stock.flex }}</div>
      <div>颜色：{{ stock.color }}</div>
      <div>左右手：{{ stock.hand }}</div>
    </div>
    <div class="label">库存数量</div>
    <div class="count">{{ stock.quantity }}</div>
    <div class="info">
      <span>批次</span>
      <strong>{{ stock.batchNo }}</strong>
    </div>
    <div class="info">
      <span>生产日期</span>
      <strong>{{ stock.productionDate }}</strong>
    </div>
    <div class="info">
      <span>安全库存</span>
      <strong>{{ stock.safetyStock }}</strong>
    </div>
    <div class="status-row">
      <span>状态</span>
      <StockStatusTag :status="status" />
    </div>
  </section>
</template>

<script setup>
import StockStatusTag from './StockStatusTag.vue'

defineProps({
  stock: {
    type: Object,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
})

defineEmits(['click'])
</script>

<style scoped>
.inventory-card {
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  cursor: pointer;
}

.title {
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.spec-list {
  display: grid;
  gap: 6px;
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.45;
  color: #6b7280;
}

.label {
  margin-top: 18px;
  font-size: 12px;
  color: #6b7280;
}

.count {
  margin-top: 4px;
  font-size: 30px;
  font-weight: 700;
  color: #1677ff;
}

.info {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 14px;
  color: #6b7280;
}

.info strong {
  color: #1f2937;
}

.status-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  font-size: 14px;
  color: #6b7280;
}
</style>
