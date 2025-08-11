<template>
  <div :style="cardStyle">
    <div v-if="title" :style="headerStyle">
      <h3 :style="titleStyle">{{ title }}</h3>
    </div>
    <div :style="contentStyle">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { cardStyles } from '@designsystem/core';
import type { CardVariant } from '@designsystem/core';

interface Props {
  variant?: CardVariant;
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'elevated',
});

const cardStyle = computed(() => ({
  ...cardStyles.base,
  ...cardStyles.variants[props.variant],
}));

const headerStyle = computed(() => cardStyles.header);
const titleStyle = computed(() => cardStyles.title);
const contentStyle = computed(() => cardStyles.content);
</script>