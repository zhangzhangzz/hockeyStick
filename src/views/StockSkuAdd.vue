<template>
  <main class="page sku-add-page">
    <van-nav-bar title="新增水标" left-arrow @click-left="router.back()" />

    <van-form class="content" @submit="saveSku">
      <AppCard class="form-card">
        <h2>基础信息</h2>
        <van-field v-model="form.brand" label="品牌" placeholder="请输入品牌" />
        <van-field v-model="form.model" label="型号" placeholder="请输入型号" />
        <van-field v-model="form.flex" label="刚性" placeholder="请输入刚性" />
        <van-field v-model="form.blade" label="刀头" placeholder="请输入刀头" />
        <van-field v-model="form.color" label="颜色" placeholder="请输入颜色" />
        <van-field label="左右手">
          <template #input>
            <van-radio-group v-model="form.hand" direction="horizontal">
              <van-radio name="左手">左手</van-radio>
              <van-radio name="右手">右手</van-radio>
              <van-radio name="不限">不限</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field label="类型">
          <template #input>
            <van-radio-group v-model="form.type" direction="horizontal">
              <van-radio name="普通">普通</van-radio>
              <van-radio name="守门员">守门员</van-radio>
              <van-radio name="定制">定制</van-radio>
            </van-radio-group>
          </template>
        </van-field>
      </AppCard>

      <AppCard class="form-card">
        <h2>其他信息</h2>
        <van-field v-model="form.remark" label="备注" rows="2" autosize type="textarea" placeholder="请输入备注" />
      </AppCard>

      <AppCard class="form-card">
        <h2>初始库存</h2>
        <van-cell title="是否首次入库">
          <template #right-icon>
            <van-switch v-model="form.firstStockIn" size="22px" />
          </template>
        </van-cell>
        <template v-if="form.firstStockIn">
          <van-field v-model="form.initialQuantity" label="初始数量" type="number" placeholder="请输入初始数量" />
          <van-field v-model="form.batchNo" label="批次" placeholder="请输入批次" />
          <van-field v-model="form.productionDate" label="生产日期" placeholder="请输入生产日期" />
          <van-field v-model="form.safetyStock" label="安全库存" type="number" placeholder="请输入安全库存" />
          <van-field v-model="form.supplier" label="供应商" placeholder="请输入供应商" />
        </template>
      </AppCard>

      <section v-if="createdSku" class="result-card">
        <div class="result-title">已生成SKU编号</div>
        <div class="sku-code">{{ createdSku.skuCode }}</div>
        <div class="qr-box">{{ createdSku.qrCode }}</div>
        <div class="qr-tip">二维码内容：{{ createdSku.qrCode }}</div>
      </section>

      <div class="bottom-actions">
        <van-button block type="primary" native-type="submit" class="submit-btn">保存水标</van-button>
      </div>
    </van-form>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import { createSku } from '../mock/stock'

const router = useRouter()
const createdSku = ref(null)
const form = reactive({
  brand: 'Bauer',
  model: 'Vapor XS Pro',
  flex: '50',
  blade: 'P92',
  color: '黑色',
  hand: '右手',
  type: '普通',
  remark: '',
  firstStockIn: true,
  initialQuantity: 5000,
  batchNo: '20260709',
  productionDate: '2026-07-09',
  safetyStock: 3000,
  supplier: '',
})

function saveSku() {
  const sku = createSku({ ...form })
  createdSku.value = sku
  showToast('水标SKU已保存')
  router.replace('/stock')
}
</script>

<style scoped>
.sku-add-page {
  min-height: 100vh;
  padding-bottom: 78px;
  background: #f5f7fa;
}

.content {
  display: grid;
  gap: 14px;
  padding: 12px 16px 24px;
}

.form-card {
  padding: 16px 0 8px;
  overflow: hidden;
}

h2 {
  margin: 0 16px 10px;
  font-size: 16px;
  color: #1f2937;
}

.result-card {
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.result-title,
.qr-tip {
  font-size: 12px;
  color: #6b7280;
}

.sku-code {
  margin-top: 8px;
  font-size: 22px;
  font-weight: 700;
  color: #1677ff;
}

.qr-box {
  width: 120px;
  height: 120px;
  margin-top: 14px;
  border: 8px solid #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #1f2937;
  background: repeating-linear-gradient(45deg, #fff 0 8px, #e5e7eb 8px 16px);
}

.qr-tip {
  margin-top: 10px;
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
