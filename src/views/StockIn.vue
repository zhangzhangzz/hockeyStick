<template>
  <main class="page stock-in-page">
    <van-nav-bar title="库存入库" left-arrow @click-left="router.back()" />

    <section class="content">
      <section class="entry-actions">
        <button class="entry-btn" type="button" @click="scanVisible = true">
          <van-icon name="scan" />
          <span>扫码入库</span>
        </button>
        <button class="entry-btn" type="button" @click="scanVisible = false">
          <van-icon name="edit" />
          <span>手动入库</span>
        </button>
      </section>

      <AppCard v-if="scanVisible" class="scan-card">
        <div class="scan-box">
          <van-icon name="scan" />
          <span>模拟扫码成功</span>
        </div>
        <div class="sku-title">{{ matchedSku.brand }} {{ matchedSku.model }}</div>
        <div class="sku-desc">{{ matchedSku.flex }} | {{ matchedSku.color }} | {{ matchedSku.hand }}</div>
      </AppCard>

      <AppCard class="form-card">
        <van-form @submit="submitStockIn">
          <van-field v-model="form.brand" label="品牌" placeholder="请输入品牌" />
          <van-field v-model="form.model" label="型号" placeholder="请输入型号" />
          <van-field v-model="form.flex" label="刚性" placeholder="请输入刚性" />
          <van-field v-model="form.color" label="颜色" placeholder="请输入颜色" />
          <van-field v-model="form.hand" label="左右手" placeholder="请输入左右手" />
          <van-field v-model="form.quantity" label="数量" type="number" placeholder="请输入数量" />
          <van-field v-model="form.batchNo" label="批次" placeholder="请输入批次" />
          <van-field v-model="form.productionDate" label="生产日期" placeholder="请输入生产日期" />
          <van-field v-model="form.supplier" label="供应商" placeholder="请输入供应商" />
          <van-field v-model="form.remark" label="备注" rows="2" autosize type="textarea" placeholder="请输入备注" />
          <div class="submit-wrap">
            <van-button block type="primary" native-type="submit" class="submit-btn">确认入库</van-button>
          </div>
        </van-form>
      </AppCard>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { showToast } from 'vant'
import AppCard from '../components/AppCard.vue'
import { skuList } from '../mock/stock'

const scanVisible = ref(false)
const form = reactive({
  brand: 'Bauer',
  model: 'Vapor XS Pro',
  flex: '50',
  color: '黑色',
  hand: '右手',
  quantity: 5000,
  batchNo: '20260709',
  productionDate: '2026-07-09',
  supplier: '',
  remark: '',
})

const matchedSku = computed(() => {
  return (
    skuList.find((sku) => {
      return (
        sku.brand === form.brand &&
        sku.model === form.model &&
        sku.flex === form.flex &&
        sku.color === form.color &&
        sku.hand === form.hand
      )
    }) || {
      id: undefined,
      brand: form.brand || '-',
      model: form.model || '-',
      flex: form.flex || '-',
      color: form.color || '-',
      hand: form.hand || '-',
    }
  )
})

function submitStockIn() {
  if (!matchedSku.value.id) {
    showToast('未匹配到对应SKU')
    return
  }

  showToast('原型阶段：入库成功')
}
</script>

<style scoped>
.stock-in-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.content {
  display: grid;
  gap: 14px;
  padding: 12px 16px 24px;
}

.entry-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.entry-btn {
  height: 86px;
  border: 0;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #1f2937;
}

.entry-btn .van-icon {
  font-size: 26px;
  color: #1677ff;
}

.scan-card {
  padding: 16px;
}

.scan-box {
  height: 150px;
  border-radius: 16px;
  background: linear-gradient(145deg, #111827, #374151);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #d1d5db;
}

.scan-box .van-icon {
  font-size: 44px;
  color: #22c55e;
}

.sku-title {
  margin-top: 14px;
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.sku-desc {
  margin-top: 6px;
  font-size: 13px;
  color: #6b7280;
}

.form-card {
  overflow: hidden;
}

.submit-wrap {
  padding: 16px;
}

.submit-btn {
  height: 44px;
  border-radius: 12px;
  font-weight: 600;
}
</style>
