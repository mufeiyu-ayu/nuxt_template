<script setup lang="ts">
/**
 * 语言切换组件
 * 配合 i18n.client.ts 插件使用，支持语言切换和持久化
 */
const { locale, locales, setLocale } = useI18n()

/**
 * 当前语言的显示名称
 */
const currentLocaleName = computed(() => {
  const current = locales.value.find(loc => loc.code === locale.value)

  return current?.label
})

/**
 * 切换语言
 * @param newLocale - 新的语言代码
 */
async function switchLanguage(newLocale: 'zh' | 'en') {
  await setLocale(newLocale)
}
</script>

<template>
  <div class="flex items-center gap-2">
    <!-- 当前语言显示 -->
    <span class="text-sm text-gray-600 dark:text-gray-400">
      {{ currentLocaleName }}
    </span>

    <!-- 语言切换按钮组 -->
    <div class="flex gap-1 border rounded-md p-1 dark:border-gray-600">
      <button
        v-for="loc in locales"
        :key="loc.code"
        class="px-3 py-1 text-sm rounded transition-colors"
        :class="locale === loc.code
          ? 'bg-blue-500 text-white dark:bg-blue-600'
          : 'bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'"
        @click="switchLanguage(loc.code as 'zh' | 'en')"
      >
        {{ loc.code === 'zh' ? '中文' : 'EN' }}
      </button>
    </div>
  </div>
</template>
