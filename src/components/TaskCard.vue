<script setup lang="ts">
import type { Task } from '@/types/Task.ts'

defineProps<{
  task: Task
}>()

const getTagColor = (tag: string) => {
  switch (tag) {
    case 'Design': {
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200'
    }
    case 'Dev': {
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200'
    }
    case 'Marketing': {
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200'
    }
    default: {
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
}
</script>

<template>
  <div
    class="group cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
  >
    <div class="mb-2 flex items-start justify-between">
      <span
        class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
        :class="getTagColor(task.tag)"
      >
        {{ task.tag }}
      </span>
      <button
        class="cursor-pointer text-gray-400 opacity-0 transition-opacity group-hover:opacity-100 hover:text-gray-600 dark:hover:text-gray-200"
      >
        ...
      </button>
    </div>
    <h3 class="leading-snug font-medium text-gray-900 dark:text-gray-100">
      {{ task.title }}
    </h3>
    <div
      class="mt-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400"
    >
      <div
        class="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300"
      >
        U
      </div>
      <span>Assignee</span>
    </div>
  </div>
</template>
