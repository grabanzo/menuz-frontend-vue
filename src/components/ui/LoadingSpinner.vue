<template>
  <div class="flex justify-center items-center" :class="wrapperClass">
    <div
      class="animate-spin rounded-full border-t-2 border-b-2"
      :class="[sizeClasses, colorClasses]"
    ></div>
    <span v-if="text" class="ml-2 text-sm text-gray-600">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  size?: 'sm' | 'md' | 'lg'
  color?: 'primary' | 'secondary' | 'gray'
  text?: string
  wrapperClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'primary',
  text: '',
  wrapperClass: ''
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  }
  return sizes[props.size]
})

const colorClasses = computed(() => {
  const colors = {
    primary: 'border-indigo-600',
    secondary: 'border-gray-600',
    gray: 'border-gray-400'
  }
  return colors[props.color]
})
</script>
