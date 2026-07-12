<template>
  <van-tabbar route safe-area-inset-bottom class="bottom-nav">
    <van-tabbar-item to="/home" icon="home-o">首页</van-tabbar-item>
    <van-tabbar-item to="/label-report" icon="apps-o">工作台</van-tabbar-item>
    <van-tabbar-item to="/login" icon="user-o">我的</van-tabbar-item>
  </van-tabbar>
</template>

<style scoped>
.bottom-nav {
  left: 50%;
  width: min(100%, 375px);
  border-top: 1px solid #eef2f7;
  transform: translateX(-50%);
}

:deep(.van-tabbar-item--active) {
  color: #1677ff;
}
</style>
