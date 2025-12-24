<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'danger'
}>()
</script>

<template>
  <button
    class="cursor-pointer rounded-lg px-4 py-2 font-medium transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-gray-900"
    :class="{
      'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500':
        variant === 'primary' || !variant,
      'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700':
        variant === 'secondary',
      'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500':
        variant === 'danger',
    }"
  >
    <slot />
  </button>
</template>
