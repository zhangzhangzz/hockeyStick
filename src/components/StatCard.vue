<template>
  <section class="stat-card" :class="tone">
    <div class="value">{{ value }}</div>
    <div class="label">{{ label }}</div>
  </section>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  tone: {
    type: String,
    default: 'blue',
  },
})
</script>

<style scoped>
.stat-card {
  min-width: 0;
  min-height: 88px;
  padding: 16px 10px 12px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
}

.value {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  color: #1677ff;
}

.label {
  margin-top: 8px;
  font-size: 12px;
  color: #6b7280;
}

.green .value {
  color: #00a870;
}

.orange .value {
  color: #ff7a00;
}

.purple .value {
  color: #7c3aed;
}
</style>
