<script setup lang="ts">
import { ref } from 'vue'

const isSidebarOpen = ref(false)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<template>
  <div class="[--menu-spacing:--spacing(3)]">
    <div
      class="fixed z-50 w-full cursor-pointer bg-gray-800 text-white lg:hidden"
    >
      <button
        class="block w-full cursor-pointer p-[var(--menu-spacing)] text-left leading-[calc(var(--menu-spacing)*1.5)] transition-colors active:bg-gray-600"
        @click="toggleSidebar"
      >
        ☰ Menu
      </button>
    </div>
    <aside
      class="fixed top-[calc(var(--menu-spacing)*3.5)] z-50 flex h-dvh min-h-screen w-48 flex-col items-start gap-6 bg-gray-800 text-white lg:sticky lg:top-0 lg:flex lg:w-full"
      :class="[isSidebarOpen ? 'flex' : 'hidden', '']"
    >
      <div class="p-4 text-2xl font-bold">
        <a href="javascript:void(0)">MyStore</a>
      </div>
      <nav class="w-full">
        <ul>
          <li class="cursor-pointer p-4 py-2 hover:bg-gray-700">
            <a href="javascript:void(0)">Dashboard</a>
          </li>
          <li class="cursor-pointer p-4 py-2 hover:bg-gray-700">
            <a href="javascript:void(0)">Products</a>
          </li>
          <li class="cursor-pointer p-4 py-2 hover:bg-gray-700">
            <a href="javascript:void(0)">Orders</a>
          </li>
          <li class="cursor-pointer p-4 py-2 hover:bg-gray-700">
            <a href="javascript:void(0)">Settings</a>
          </li>
        </ul>
      </nav>
    </aside>
  </div>
</template>
