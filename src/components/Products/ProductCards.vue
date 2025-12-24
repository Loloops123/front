<script setup lang="ts">
import ProductCard from '@/components/Products/ProductCard.vue'
import type { Product } from '@/types/Product.ts'

const products: Product[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 1000),
  productLink: `#`,
  image: `https://placehold.co/600x400`,
  oldPrice: Math.floor(Math.random() * 1000),
}))
</script>

<template>
  <div
    class="2sm:grid-cols-2 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4"
  >
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </div>
</template>
