<template>
  <van-button
    class="primary-button"
    :plain="plain"
    :block="block"
    :icon="icon"
    :type="plain ? 'default' : 'primary'"
    @click="$emit('click')"
  >
    <slot />
  </van-button>
</template>

<script setup>
defineProps({
  plain: {
    type: Boolean,
    default: false,
  },
  block: {
    type: Boolean,
    default: true,
  },
  icon: {
    type: String,
    default: '',
  },
})

defineEmits(['click'])
</script>

<style scoped>
.primary-button {
  height: 44px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
}

.primary-button:not(.van-button--default) {
  border-color: #1677ff;
  background: #1677ff;
}

.primary-button.van-button--default {
  border-color: #1677ff;
  color: #1677ff;
  background: #ffffff;
}
</style>
