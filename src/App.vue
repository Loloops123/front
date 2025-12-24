<script setup lang="ts">
import { VueDraggable } from 'vue-draggable-plus'

import AppButton from '@/components/AppButton.vue'
import TaskCard from '@/components/TaskCard.vue'
import { useKanbanStore } from '@/stores/useKanbanStore.ts'
import { useTheme } from '@/use/useTheme.ts'

const { isDark, toggleTheme } = useTheme()
const store = useKanbanStore()
</script>

<template>
  <div
    class="min-h-screen bg-gray-50 font-sans text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-gray-100"
  >
    <!--Header-->
    <header
      class="sticky top-0 z-10 border-b border-gray-200 bg-white transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800"
    >
      <div
        class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <div class="flex items-center gap-2">
          <div
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white"
          >
            K
          </div>
          <span class="text-xl font-bold tracking-tight">Kanban</span>
        </div>
        <div class="flex gap-3">
          <AppButton variant="secondary">Filter</AppButton>
          <AppButton variant="primary">+ New task</AppButton>
          <button
            class="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            title="Change theme"
            @click="toggleTheme"
          >
            <!-- Иконка Солнца (если темно) -->
            <svg
              v-if="isDark"
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <!-- Иконка Луны (если светло) -->
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div
          v-for="col in store.columns"
          :key="col.id"
          class="flex flex-col gap-4"
        >
          <div class="flex items-center justify-between px-1">
            <h2 class="font-semibold text-gray-700 dark:text-gray-200">
              {{ col.title }}
            </h2>
            <span
              class="rounded-full bg-gray-200 px-2 py-1 text-xs font-bold text-gray-600 dark:bg-gray-700 dark:text-gray-300"
            >
              {{ col.tasks.length }}
            </span>
          </div>

          <VueDraggable
            v-model="col.tasks"
            :animation="250"
            group="tasks"
            ghost-class="ghost"
            class="flex min-h-[150px] flex-col gap-3 pb-10"
          >
            <div
              v-for="task in col.tasks"
              :key="task.id"
              class="cursor-move"
            >
              <TaskCard :task="task" />
            </div>
          </VueDraggable>

          <button
            class="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 p-3 text-gray-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-400 dark:hover:text-indigo-400"
          >
            <span>+ Добавить</span>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>
