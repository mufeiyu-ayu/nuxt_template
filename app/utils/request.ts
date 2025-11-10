/**
 * 请求工具函数
 *
 * 底层使用 $fetch 封装，原因：
 * 1. $fetch 是纯粹的 HTTP 请求函数，可以在任何地方使用（服务端、客户端、组件、composables、中间件等）
 * 2. 统一处理请求拦截、错误处理、baseURL、headers 等
 * 3. 不依赖 Vue 的响应式系统，可以在非组件环境中使用
 */

/**
 * API 响应类型定义
 */
export interface ApiResponse<T = any> {
  code: number
  data: T
  msg: string
  success: boolean
}

/**
 * 请求错误类型
 */
export class RequestError extends Error {
  constructor(
    public statusCode: number,
    public statusMessage: string,
    public data?: any,
  ) {
    super(statusMessage)
    this.name = 'RequestError'
  }
}

/**
 * 创建请求实例
 * 使用 $fetch 封装，统一处理请求配置
 *
 * @param url - 请求 URL
 * @param options - 请求选项
 * @returns Promise<ApiResponse<T>>
 */
export async function request<T = any>(
  url: string,
  options?: Parameters<typeof $fetch>[1],
): Promise<ApiResponse<T>> {
  try {
    // 使用 $fetch 发起请求
    // $fetch 会自动处理 SSR/CSR 环境，并且会经过 Nitro 的代理配置
    const response = await $fetch<ApiResponse<T>>(url, {
      ...options,
      // 统一处理错误
      onRequestError({ error }: { error: Error }) {
        console.error('[request] 请求错误:', error)
        // 可以在这里统一处理错误，比如跳转到登录页
      },
      onResponseError({ response }: { response: { status: number, _data: any } }) {
        console.error('[request] 响应错误:', response.status, response._data)
        // 可以在这里统一处理错误响应
      },
    } as any)

    // 处理业务错误（如果后端返回了 code 字段）
    if (response.code !== undefined && response.code !== 200 && response.code !== 0) {
      throw new RequestError(
        response.code,
        response.msg || '请求失败',
        response.data,
      )
    }

    return response
  }
  catch (error: any) {
    // 统一错误处理
    if (error instanceof RequestError) {
      throw error
    }

    // 处理 HTTP 错误
    throw new RequestError(
      error.statusCode || 500,
      error.statusMessage || error.message || '请求失败',
      error.data,
    )
  }
}

/**
 * GET 请求
 */
export function get<T = any>(
  url: string,
  options?: Omit<Parameters<typeof $fetch>[1], 'method' | 'body'>,
): Promise<ApiResponse<T>> {
  return request<T>(url, {
    ...options,
    method: 'GET',
  } as any)
}

/**
 * POST 请求
 */
export function post<T = any>(
  url: string,
  body?: any,
  options?: Omit<Parameters<typeof $fetch>[1], 'method' | 'body'>,
): Promise<ApiResponse<T>> {
  return request<T>(url, {
    ...options,
    method: 'POST',
    body,
  } as any)
}
