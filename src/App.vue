<template>
  <div class="app-shell" :class="{ 'desktop-shell': route.meta.desktop }">
    <router-view />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style>
* {
  box-sizing: border-box;
}

html,
body,
#app {
  min-height: 100%;
  margin: 0;
  background: #eef2f7;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
}

body {
  color: #111827;
}

button,
input,
textarea {
  font: inherit;
}

.app-shell {
  width: min(100%, 375px);
  min-height: 100vh;
  margin: 0 auto;
  background: #f5f7fa;
  overflow-x: hidden;
}

.desktop-shell {
  width: 100%;
  max-width: none;
  min-height: 100vh;
  overflow-x: auto;
}

.page {
  width: 100%;
}

.van-nav-bar {
  background: #f5f7fa;
}

.van-nav-bar::after {
  border-bottom-width: 0;
}

.van-nav-bar__title {
  font-size: 17px;
  font-weight: 700;
  color: #1f2937;
}

.van-nav-bar .van-icon {
  color: #1677ff;
}

.van-button--primary {
  border-color: #1677ff;
  background: #1677ff;
}

.van-field {
  --van-field-label-color: #1f2937;
  --van-field-input-text-color: #1f2937;
  border-radius: 10px;
}
</style>
