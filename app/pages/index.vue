<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const counterStore = useCounterStore()
</script>

<template>
  <div class="p-4">
    <a class="text-blue-500 dark:text-red-600">
      this is a home page
    </a>
    <div>
      {{ counterStore.count }}
    </div>
    <div class="flex gap-2">
      <button class="border px-4 rounded-md bg-blue-500 text-white" @click="counterStore.increment">
        +
      </button>
      <button class="border px-4 rounded-md bg-red-500 text-white" @click="counterStore.decrement">
        -
      </button>
    </div>
    <div>
      {{ $t('title') }}
    </div>
  </div>
</template>
