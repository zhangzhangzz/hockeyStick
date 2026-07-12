<template>
  <main class="admin-form-page">
    <section class="form-panel">
      <header>
        <h1>{{ editingSku ? '编辑水标SKU' : '新增水标SKU' }}</h1>
        <van-button plain type="primary" @click="router.push('/admin/stock-skus')">返回列表</van-button>
      </header>

      <AppCard class="form-card">
        <van-form @submit="saveSku">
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
          <van-field v-model="form.remark" label="备注" rows="3" autosize type="textarea" />
          <div class="actions">
            <van-button type="primary" native-type="submit">保存</van-button>
          </div>
        </van-form>
      </AppCard>

      <AppCard v-if="createdSku" class="qr-card">
        <div>SKU编号</div>
        <strong>{{ createdSku.skuCode }}</strong>
        <div class="qr-box">{{ createdSku.qrCode }}</div>
        <p>二维码内容：{{ createdSku.qrCode }}</p>
      </AppCard>
    </section>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { showToast } from 'vant'
import { useRoute, useRouter } from 'vue-router'
import AppCard from '../components/AppCard.vue'
import { createSku, skuList, updateSku } from '../mock/stock'

const route = useRoute()
const router = useRouter()
const editingSku = computed(() => skuList.find((item) => item.id === Number(route.query.id)))
const createdSku = ref(null)
const form = reactive({
  brand: editingSku.value?.brand || '',
  model: editingSku.value?.model || '',
  flex: editingSku.value?.flex || '',
  blade: editingSku.value?.blade || '',
  color: editingSku.value?.color || '',
  hand: editingSku.value?.hand || '右手',
  type: editingSku.value?.type || '普通',
  remark: editingSku.value?.remark || '',
})

function saveSku() {
  if (editingSku.value) {
    createdSku.value = updateSku(editingSku.value.id, { ...form })
    showToast('SKU已更新')
  } else {
    createdSku.value = createSku({ ...form, firstStockIn: false })
    showToast('SKU已新增')
  }
}
</script>

<style scoped>
.admin-form-page {
  min-height: 100vh;
  padding: 24px;
  background: #f5f7fa;
}

.form-panel {
  max-width: 760px;
  margin: 0 auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

h1 {
  margin: 0;
  font-size: 22px;
  color: #1f2937;
}

.form-card,
.qr-card {
  padding: 16px;
}

.actions {
  padding: 16px;
}

.qr-card {
  margin-top: 16px;
}

.qr-card strong {
  display: block;
  margin-top: 8px;
  font-size: 22px;
  color: #1677ff;
}

.qr-box {
  width: 140px;
  height: 140px;
  margin-top: 14px;
  border: 8px solid #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  background: repeating-linear-gradient(45deg, #fff 0 8px, #e5e7eb 8px 16px);
}

.qr-card p {
  color: #6b7280;
}
</style>
