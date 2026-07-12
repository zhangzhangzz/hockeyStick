<template>
  <main class="page login-page">
    <section class="login-box">
      <div class="logo">冰</div>
      <h1>冰球杆生产报数系统</h1>
      <van-form class="form" @submit="handleLogin">
        <van-field v-model="form.name" name="name" label="姓名" placeholder="请输入姓名" />
        <van-field v-model="form.phone" name="phone" label="手机号" type="tel" placeholder="请输入手机号" />
        <van-button block type="primary" native-type="submit" class="login-btn">登录</van-button>
      </van-form>
    </section>
  </main>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = reactive({
  name: '',
  phone: '',
})

function handleLogin() {
  router.push('/home')
}
</script>

<style scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  background: #f5f7fa;
}

.login-box {
  width: 100%;
  padding: 32px 18px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.logo {
  width: 72px;
  height: 72px;
  margin: 0 auto 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4ea2ff, #1677ff);
  color: #ffffff;
  font-size: 30px;
  font-weight: 700;
}

h1 {
  margin: 0;
  font-size: 20px;
  line-height: 1.35;
  text-align: center;
  color: #111827;
}

.form {
  margin-top: 36px;
}

.login-btn {
  height: 44px;
  margin-top: 28px;
  border-radius: 12px;
  font-weight: 600;
}
</style>
