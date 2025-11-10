/**
 * 客户端 i18n 插件
 * 确保语言状态正确持久化
 */
export default defineNuxtPlugin(async () => {
  const { $i18n } = useNuxtApp()
  // const counterStore = useCounterStore()
  // console.log(counterStore.count, 'counterStore')
  // 在客户端从 localStorage 恢复语言设置
  if (import.meta.client) {
    const savedLocale = localStorage.getItem('i18n_locale')
    if (savedLocale && ['en', 'zh'].includes(savedLocale)) {
      await $i18n.setLocale(savedLocale as 'en' | 'zh')
    }

    // 监听语言变化并保存到 localStorage
    // 注意：Nuxt i18n 模块通常使用 watch 来监听语言变化
    watch(() => $i18n.locale.value, (newLocale) => {
      localStorage.setItem('i18n_locale', newLocale)
    })
  }
})
