<template>
  <main class="page manual-page">
    <van-nav-bar title="手动添加" left-arrow @click-left="router.back()" />

    <van-form class="form" @submit="addToList">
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
            <van-radio name="通用">通用</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field label="数量">
        <template #input>
          <van-stepper v-model="form.quantity" min="-9999" />
        </template>
      </van-field>
      <van-field v-model="form.remark" label="备注" rows="2" autosize type="textarea" placeholder="请输入备注" />

      <section class="bottom-actions">
        <van-button block type="primary" native-type="submit" class="submit-btn">加入列表</van-button>
      </section>
    </van-form>
  </main>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = reactive({
  brand: 'Bauer',
  model: 'Vapor XS Pro',
  flex: '50',
  blade: 'P92',
  color: '黑色',
  hand: '右手',
  quantity: 100,
  remark: '',
})

function addToList() {
  router.push('/label-list')
}
</script>

<style scoped>
.manual-page {
  min-height: 100vh;
  padding-bottom: 78px;
  background: #f5f7fa;
}

.form {
  padding-top: 12px;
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
