<script setup>
const colorMode = useColorMode()
</script>

<template>
  <div class="p-4 flex justify-center items-center gap-4">
    <div class="flex items-center gap-4">
      <NuxtLink to="/" class="text-blue-500 dark:text-red-600 cursor-pointer">
        Home
      </NuxtLink>
      <NuxtLink to="/about" class="text-blue-500 dark:text-red-600 cursor-pointer">
        about
      </NuxtLink>
      <NuxtLink to="/Test" class="text-blue-500 dark:text-red-600 cursor-pointer">
        Test
      </NuxtLink>
      <select
        v-model="colorMode.preference"
        class="border w-24 h-8 dark:bg-gray-900 dark:text-white dark:border-gray-700"
      >
        <option value="system">
          System
        </option>
        <option value="light">
          Light
        </option>
        <option value="dark">
          Dark
        </option>
      </select>
      <!-- 语言切换组件 -->
      <SwicthLan />
    </div>
  </div>
</template>

<style  lang="postcss">
body {
  @apply min-h-screen bg-white dark:bg-gray-800 dark:text-gray-200;
}
</style>
