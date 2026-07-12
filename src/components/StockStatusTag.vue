<template>
  <span class="stock-status-tag" :class="status">
    <i />
    {{ statusText }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const statusText = computed(() => {
  const map = {
    normal: '正常',
    warning: '预警',
    shortage: '不足',
  }
  return map[props.status] || props.status
})
</script>

<style scoped>
.stock-status-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #00a870;
  background: #ecfdf5;
}

.stock-status-tag i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.warning {
  color: #d97706;
  background: #fff7ed;
}

.shortage {
  color: #ef4444;
  background: #fef2f2;
}
</style>
