<template>
  <main class="page adjust-page">
    <van-nav-bar title="库存调整" left-arrow @click-left="router.back()" />

    <section class="content">
      <AppCard class="sku-card">
        <div class="sku-title">{{ stock.brand }} {{ stock.model }}</div>
        <div class="sku-spec">{{ stock.flex }} / {{ stock.blade }} / {{ stock.color }} / {{ stock.hand }}</div>
      </AppCard>

      <AppCard class="current-card">
        <div class="card-label">当前库存</div>
        <div class="current-qty">{{ stock.quantity }}</div>
      </AppCard>

      <section class="type-section">
        <h2>调整类型</h2>
        <div class="type-actions">
          <button
            class="type-btn increase"
            :class="{ active: mode === 'increase' }"
            type="button"
            @click="mode = 'increase'"
          >
            增加库存
          </button>
          <button
            class="type-btn decrease"
            :class="{ active: mode === 'decrease' }"
            type="button"
            @click="mode = 'decrease'"
          >
            减少库存
          </button>
        </div>
      </section>

      <AppCard class="form-card">
        <van-field label="调整数量">
          <template #input>
            <van-stepper v-model="quantity" min="1" integer />
          </template>
        </van-field>
        <van-field label="调整后">
          <template #input>
            <strong class="after-qty">{{ afterQuantity }}</strong>
          </template>
        </van-field>
      </AppCard>

      <AppCard class="reason-card">
        <h2>调整原因</h2>
        <van-radio-group v-model="reason">
          <van-cell-group inset>
            <van-cell v-for="item in reasons" :key="item" :title="item" clickable @click="reason = item">
              <template #right-icon>
                <van-radio :name="item" />
              </template>
            </van-cell>
          </van-cell-group>
        </van-radio-group>
      </AppCard>

      <AppCard class="remark-card">
        <van-field v-model="remark" label="备注" rows="3" autosize type="textarea" placeholder="请输入备注" />
      </AppCard>
    </section>

    <section class="bottom-actions">
      <van-button block type="primary" class="submit-btn" @click="submitAdjust">确认调整</van-button>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import { useRoute, useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import { adjustStock, currentUser, getStockById } from '../mock/stock'

const route = useRoute()
const router = useRouter()
const stock = computed(() => getStockById(route.query.id))
const mode = ref('increase')
const quantity = ref(100)
const reason = ref('')
const remark = ref('')
const reasons = ['盘点调整', '损耗报废', '补录库存', '其他']

const afterQuantity = computed(() => {
  const value = Number(quantity.value || 0)
  return mode.value === 'increase' ? stock.value.quantity + value : stock.value.quantity - value
})

function submitAdjust() {
  if (!reason.value) {
    showToast('请选择调整原因')
    return
  }

  adjustStock({
    skuId: stock.value.id,
    mode: mode.value,
    quantity: Number(quantity.value || 0),
    reason: reason.value,
    operator: currentUser.name,
    remark: remark.value,
  })

  showToast('库存调整成功')
  router.replace({ path: '/stock-detail', query: { id: stock.value.id } })
}
</script>

<style scoped>
.adjust-page {
  min-height: 100vh;
  padding-bottom: 76px;
  background: #f5f7fa;
}

.content {
  display: grid;
  gap: 14px;
  padding: 12px 16px 24px;
}

.sku-card,
.current-card,
.form-card,
.reason-card,
.remark-card {
  padding: 16px;
}

.sku-title {
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.sku-spec {
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
}

.card-label {
  font-size: 12px;
  color: #6b7280;
}

.current-qty {
  margin-top: 8px;
  font-size: 32px;
  font-weight: 700;
  color: #1677ff;
}

.type-section h2,
.reason-card h2 {
  margin: 0 0 12px;
  font-size: 16px;
  color: #1f2937;
}

.type-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.type-btn {
  height: 46px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: #ffffff;
  font-size: 15px;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.type-btn.increase {
  color: #00a870;
}

.type-btn.decrease {
  color: #ef4444;
}

.type-btn.increase.active {
  border-color: #00a870;
  background: #ecfdf5;
}

.type-btn.decrease.active {
  border-color: #ef4444;
  background: #fef2f2;
}

.form-card,
.remark-card {
  overflow: hidden;
}

.after-qty {
  font-size: 20px;
  color: #1677ff;
}

:deep(.van-cell-group--inset) {
  margin: 0;
}

.bottom-actions {
  position: fixed;
  left: 50%;
  bottom: 0;
  width: min(100%, 375px);
  transform: translateX(-50%);
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: #ffffff;
  box-shadow: 0 -4px 16px rgba(31, 41, 55, 0.08);
}

.submit-btn {
  height: 44px;
  border-radius: 12px;
  font-weight: 600;
}
</style>
