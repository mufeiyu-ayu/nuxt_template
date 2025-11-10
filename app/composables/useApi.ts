/**
 * API Composables
 *
 * 在组件中使用 useFetch 包裹 API 函数
 *
 * 为什么需要这一层？
 * 1. useFetch 提供响应式数据（data, pending, error, status）
 * 2. useFetch 提供 SSR 支持（服务端预取数据）
 * 3. useFetch 提供请求缓存（避免重复请求）
 * 4. useFetch 提供自动重新验证（refresh, execute）
 * 5. useFetch 提供请求去重（相同 key 的请求会被合并）
 *
 * 实现原理：
 * - useFetch 的第一个参数必须是 URL（字符串），我们传入一个唯一的 key 作为 URL
 * - 使用 $fetch 选项传入自定义的 fetch 函数，覆盖默认的 URL 请求逻辑
 * - 这样既可以使用 useFetch 的特性，又能调用我们封装的 API 函数
 */

import type { UseFetchOptions } from 'nuxt/app'
import type { ApiResponse } from '~/utils/request'

/**
 * 使用 API 的 Composable
 *
 * 在组件中使用，享受响应式、缓存、SSR 等特性
 *
 * 原理：useFetch 需要一个 URL 作为第一个参数，我们传入一个唯一的 key，
 * 然后使用 $fetch 选项传入自定义的 fetch 函数来执行实际的 API 调用
 *
 * @example
 * ```vue
 * <script setup>
 * const { data, pending, error, refresh } = await useApi(
 *   () => gameManageApi.getList({ page: 1, pageSize: 10 }),
 *   { key: 'game-list' }
 * )
 * </script>
 * ```
 */
export function useApi<T = any>(
  apiFn: () => Promise<ApiResponse<T>>,
  options?: { key?: string, server?: boolean, lazy?: boolean },
) {
  // 生成唯一的 key，作为 useFetch 的 URL 参数
  // 这个 URL 不会被实际使用，因为我们会在 $fetch 中覆盖请求逻辑
  const key = options?.key || 'api-call'

  // 使用 useFetch，传入 key 作为 URL
  // 然后使用 $fetch 选项传入自定义的 fetch 函数
  // 注意：需要将 apiFn 包装成符合 $fetch 签名的函数
  return useFetch<ApiResponse<T>>(key, {
    ...options,
    key,
    // 使用 $fetch 选项传入自定义的 fetch 函数
    // 这样 useFetch 会调用我们的 API 函数而不是请求 URL
    $fetch: apiFn as any,
    // 默认配置
    server: options?.server ?? true, // 在服务端也执行（SSR）
    lazy: options?.lazy ?? false, // 立即执行，不等待组件挂载
  })
}

/**
 * 使用 API 的 Composable（简化版）
 * 直接传入 API 函数和参数，自动生成 key
 */
export function useApiCall<T = any>(
  apiFn: (...args: any[]) => Promise<ApiResponse<T>>,
  args: any[] = [],
  options?: { key?: string, server?: boolean, lazy?: boolean },
) {
  // 基于函数名和参数生成唯一 key
  const key = options?.key || `api:${apiFn.name || 'call'}:${JSON.stringify(args)}`

  return useApi(
    () => apiFn(...args),
    {
      ...options,
      key,
    },
  )
}
