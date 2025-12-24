import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { Task } from '@/types/Task.ts'

export const useKanbanStore = defineStore('kanban', () => {
  // Колонки теперь реактивные и доступны везде
  const columns = ref([
    {
      id: 'col-1',
      title: 'To Do',
      tasks: [
        { id: 1, title: 'Настроить Pinia', tag: 'Dev' },
        { id: 2, title: 'Изучить Drag & Drop', tag: 'Dev' },
      ] as Task[],
    },
    {
      id: 'col-2',
      title: 'In Progress',
      tasks: [{ id: 3, title: 'Верстка карточки', tag: 'Design' }] as Task[],
    },
    {
      id: 'col-3',
      title: 'Done',
      tasks: [] as Task[],
    },
  ])

  const addTask = (colId: string, task: Task) => {
    const col = columns.value.find((c) => c.id === colId)
    if (col) col.tasks.push(task)
  }

  return { columns, addTask }
})
