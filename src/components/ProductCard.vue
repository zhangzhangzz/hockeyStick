<template>
  <section class="product-card">
    <div class="title">{{ product.brand }} {{ product.model }}</div>
    <div class="meta">{{ product.flex }} | {{ product.blade }} | {{ product.color }} | {{ product.hand }}</div>
    <div class="quantity-block">
      <span>数量：</span>
      <strong>{{ product.quantity }}支</strong>
    </div>
    <div class="remark">
      <span>备注：</span>
      <strong>{{ product.remark || '无' }}</strong>
    </div>
    <div class="actions">
      <button class="text-btn edit" type="button" @click="$emit('edit', product)">编辑</button>
      <button class="text-btn delete" type="button" @click="$emit('delete', product)">删除</button>
    </div>
  </section>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})

defineEmits(['edit', 'delete'])
</script>

<style scoped>
.product-card {
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.title {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.35;
  color: #111827;
}

.meta {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: #6b7280;
}

.quantity-block,
.remark {
  margin-top: 14px;
  display: grid;
  gap: 5px;
  font-size: 14px;
  color: #6b7280;
}

.quantity-block strong {
  font-size: 22px;
  line-height: 1.1;
  color: #1677ff;
}

.remark strong {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 18px;
  margin-top: 16px;
}

.text-btn {
  border: 0;
  padding: 0;
  background: transparent;
  font-size: 14px;
  font-weight: 600;
}

.edit {
  color: #1677ff;
}

.delete {
  color: #ef4444;
}
</style>
