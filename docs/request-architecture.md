# Nuxt 请求封装最佳实践

## 为什么需要两层架构？

### 架构设计

```
组件/页面 (Vue)
    ↓
useFetch / useApi (响应式层)
    ↓
API 函数 (gameManageApi.getList)
    ↓
request 函数 (底层封装)
    ↓
$fetch (Nuxt 核心)
```

### 第一层：底层使用 `$fetch` 封装 (`app/utils/request.ts`)

**为什么使用 `$fetch`？**

1. **通用性**：`$fetch` 是纯粹的 HTTP 请求函数，可以在任何地方使用
   - ✅ 组件中
   - ✅ Composables 中
   - ✅ 中间件中
   - ✅ 服务端 API 路由中
   - ✅ 插件中
   - ✅ 任何非 Vue 环境

2. **统一处理**：
   - 统一错误处理
   - 统一请求拦截（添加 token、baseURL 等）
   - 统一响应处理（处理业务错误码）
   - 统一日志记录

3. **不依赖响应式系统**：
   - 可以在非 Vue 环境中使用
   - 不会带来响应式开销

**示例：**
```typescript
// 可以在任何地方使用
export async function request<T>(url: string) {
  return await $fetch<ApiResponse<T>>(url, {
    // 统一配置
  })
}
```

### 第二层：在组件中使用 `useFetch` 包裹 (`app/composables/useApi.ts`)

**为什么需要 `useFetch`？**

1. **响应式数据**：
   - `data`、`pending`、`error`、`status` 都是响应式的
   - 自动更新 UI

2. **SSR 支持**：
   - 服务端预取数据
   - 客户端水合（hydration）
   - SEO 友好

3. **请求缓存**：
   - 相同 key 的请求会被缓存
   - 避免重复请求
   - 提升性能

4. **请求去重**：
   - 相同 key 的并发请求会被合并
   - 避免重复请求

5. **自动重新验证**：
   - `refresh()` 方法
   - `execute()` 方法
   - 自动重新获取数据

**示例：**
```vue
<script setup>
// 使用 useFetch 包裹 API 调用
const { data, pending, error, refresh } = await useApi(
  () => gameManageApi.getList({ page: 1, pageSize: 10 }),
  { key: 'game-list' }
)
</script>
```

## 使用场景对比

### 场景一：在组件中使用（需要响应式）

```vue
<script setup>
// ✅ 使用 useApi（推荐）
const { data, pending, error } = await useApi(
  () => gameManageApi.getList({ page: 1, pageSize: 10 })
)
</script>
```

### 场景二：在中间件中使用（不需要响应式）

```typescript
// ✅ 直接使用 API 函数
export default defineNuxtRouteMiddleware(async () => {
  const result = await gameManageApi.getList({ page: 1, pageSize: 10 })
  // 处理结果...
})
```

### 场景三：在服务端 API 路由中使用

```typescript
// ✅ 直接使用 API 函数
export default defineEventHandler(async (event) => {
  const result = await gameManageApi.getList({ page: 1, pageSize: 10 })
  return result
})
```

## 总结

- **底层使用 `$fetch`**：统一处理、通用性强、不依赖响应式
- **组件中使用 `useFetch`**：响应式、缓存、SSR、自动更新

这种两层架构设计既保证了灵活性，又充分利用了 Nuxt 的特性！

