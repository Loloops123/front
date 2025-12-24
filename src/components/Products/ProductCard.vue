<script setup lang="ts">
import { computed } from 'vue'

import type { Product } from '@/types/Product.ts'

const props = defineProps<{ product: Product }>()

const showOldPrice = computed(() => {
  return props.product.oldPrice > props.product.price
})
</script>

<template>
  <div
    class="rounded-md border border-gray-200 bg-white p-2 shadow-md"
    :data-id="product.id"
  >
    <div class="flex h-auto w-full items-center justify-center">
      <a
        :href="product.productLink"
        class="cursor-pointer"
      >
        <img
          class="aspect-square rounded-md bg-gray-200 object-cover outline -outline-offset-2 outline-gray-200/30"
          :src="product.image"
          :alt="product.name"
        />
      </a>
    </div>
    <div class="mt-2 flex flex-col gap-2">
      <a
        :href="product.productLink"
        class="cursor-pointer font-mono text-lg font-bold"
      >
        {{ product.name }}
      </a>
      <div class="flex items-center gap-2">
        <span class="font-mono text-lg font-bold text-indigo-600">
          {{ product.price }} $
        </span>
        <span
          v-if="showOldPrice"
          class="font-mono text-sm font-bold text-gray-400 line-through"
        >
          {{ product.oldPrice }} $
        </span>
      </div>
    </div>
    <div class="mt-2 flex items-center justify-center">
      <button
        class="w-full cursor-pointer rounded-md bg-indigo-600 py-2 font-mono text-lg font-bold text-white transition-colors hover:bg-indigo-700"
        @click="() => console.info(product.id)"
      >
        Add to cart
      </button>
    </div>
  </div>
</template>
