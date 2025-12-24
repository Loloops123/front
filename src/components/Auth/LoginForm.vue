<script setup lang="ts">
import { computed, ref } from 'vue'

const email = ref('')
const password = ref('')

const loginDisabled = computed(() => {
  return !email.value || !password.value
})

const handleSubmit = () => {
  /* console.info({
    email: email.value,
    password: password.value,
  }) */
}
</script>

<template>
  <div class="flex min-h-dvh items-center justify-center">
    <form
      class="w-full max-w-md rounded-md bg-white p-8 shadow-lg"
      @submit.prevent="handleSubmit"
    >
      <h2 class="mb-6 text-center text-2xl font-bold">Вход в аккаунт</h2>
      <div class="grid grid-cols-1 grid-rows-2 gap-4">
        <input
          v-model="email"
          class="block w-full border border-gray-200 p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          type="email"
          placeholder="Email"
        />
        <input
          v-model="password"
          class="block w-full border border-gray-200 p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          type="password"
          placeholder="Password"
        />
      </div>
      <div class="item-center mt-6 flex justify-center">
        <button
          :disabled="loginDisabled"
          class="w-full cursor-pointer rounded-md bg-indigo-600 p-2 py-2 text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Войти
        </button>
      </div>
    </form>
  </div>
</template>
