<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: Object as () => NuxtError,
})
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen gap-4">
    <h1 class="text-2xl font-bold">
      {{ error?.statusCode ?? 500 }}
    </h1>
    <div class="text-lg">
      {{ error?.statusMessage ?? 'Internal Server Error' }}
    </div>
    <NuxtLink to="/">
      Go back home
    </NuxtLink>
  </div>
</template>
