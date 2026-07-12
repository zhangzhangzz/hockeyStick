<template>
  <main class="page scan-page">
    <van-nav-bar title="扫码添加" left-arrow @click-left="router.back()" />

    <section class="content">
      <AppCard class="scan-box">
        <div class="scan-frame">
          <van-icon name="scan" />
          <span>模拟扫码区域</span>
        </div>
      </AppCard>

      <AppCard class="product-info">
        <div class="info-title">识别成功</div>
        <div class="row"><span>品牌:</span><strong>Bauer</strong></div>
        <div class="row"><span>型号:</span><strong>Vapor XS Pro</strong></div>
        <div class="row"><span>刚性:</span><strong>50</strong></div>
        <div class="row"><span>刀头:</span><strong>P92</strong></div>
        <div class="row"><span>颜色:</span><strong>黑色</strong></div>
        <div class="row"><span>左右:</span><strong>右手</strong></div>
      </AppCard>

      <AppCard class="form-card">
        <van-field label="数量">
          <template #input>
            <van-stepper v-model="quantity" min="-9999" />
          </template>
        </van-field>
        <van-field v-model="remark" label="备注" rows="2" autosize type="textarea" placeholder="请输入备注" />
      </AppCard>
    </section>

    <section class="bottom-actions">
      <PrimaryButton @click="router.push('/label-list')">加入列表</PrimaryButton>
      <PrimaryButton plain @click="resetScan">继续扫码添加</PrimaryButton>
      <PrimaryButton plain @click="router.push('/label-list')">查看当前列表</PrimaryButton>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import PrimaryButton from '../components/PrimaryButton.vue'

const router = useRouter()
const quantity = ref(100)
const remark = ref('')

function resetScan() {
  quantity.value = 1
  remark.value = ''
}
</script>

<style scoped>
.scan-page {
  min-height: 100vh;
  padding-bottom: 176px;
  background: #f5f7fa;
}

.content {
  padding: 14px 16px;
}

.scan-box {
  padding: 18px 0;
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}

.scan-frame {
  width: 242px;
  height: 202px;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: linear-gradient(145deg, #111827, #374151);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.scan-frame .van-icon {
  font-size: 56px;
  color: #22c55e;
}

.scan-frame span {
  font-size: 12px;
  color: #d1d5db;
}

.product-info {
  padding: 16px;
  margin-bottom: 14px;
}

.info-title {
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 700;
  color: #00a870;
}

.row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  color: #4b5563;
}

.row strong {
  color: #111827;
}

.form-card {
  overflow: hidden;
}

.bottom-actions {
  position: fixed;
  left: 50%;
  bottom: 0;
  width: min(100%, 375px);
  transform: translateX(-50%);
  display: grid;
  gap: 10px;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: #ffffff;
  box-shadow: 0 -4px 16px rgba(31, 41, 55, 0.08);
}
</style>
