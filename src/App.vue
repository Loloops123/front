<script setup lang="ts">
import LoginForm from '@/components/Auth/LoginForm.vue'
import ProductCards from '@/components/Products/ProductCards.vue'
import SidebarMenu from '@/components/Sidebar/SidebarMenu.vue'
</script>

<template>
  <!--123-->
  <main
    class="mx-auto grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-[250px_1fr] lg:grid-rows-1"
  >
    <SidebarMenu />
    <div class="grid grid-cols-1 grid-rows-[auto_1fr] gap-6 p-4 pt-20 lg:p-4">
      <h1 class="text-2xl font-bold">Main Content</h1>
      <ProductCards v-show="true" />
      <LoginForm v-show="false" />
    </div>
  </main>
</template>
