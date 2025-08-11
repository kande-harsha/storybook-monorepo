<template>
  <button 
    :style="buttonStyle" 
    :disabled="disabled"
    @click="onClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { buttonStyles } from '@designsystem/core';
import type { ComponentSize, ComponentVariant } from '@designsystem/core';

interface Props {
  size?: ComponentSize;
  variant?: ComponentVariant;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'primary',
  disabled: false,
});

const emit = defineEmits<{
  click: [];
}>();

const buttonStyle = computed(() => ({
  ...buttonStyles.base,
  ...buttonStyles.sizes[props.size],
  ...buttonStyles.variants[props.variant],
}));

const onClick = () => {
  if (!props.disabled) {
    emit('click');
  }
};
</script>