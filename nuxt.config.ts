// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Nuxt Template1',
      meta: [
        { name: 'description1', content: 'Nuxt Template1' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/image',
    '@nuxtjs/color-mode',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
  ],

  image: {
    // 明确指定 provider，只使用本地的
    providers: {
      local: {
        provider: 'ipx', // 内置的图片处理引擎
        options: {
          dir: 'public', // 本地图片所在目录
        },
      },
    },
    // 默认 provider
    provider: 'local',
  },

  vite: {
    server: {
      proxy: {
        // 代理后端 API 请求（仅客户端开发服务器）
        '/api': {
          target: 'http://localhost:3008/',
          changeOrigin: true,
          secure: false,
          // 过滤掉 Nuxt Icon 的请求，不进行代理
          bypass(req) {
            if (req.url?.startsWith('/api/_nuxt_icon')) {
              return req.url // 返回原始 URL，不进行代理
            }
          },
        },
      },
    },
  },
  /**
   * Nitro 配置
   * 用于配置服务端（SSR）的代理和行为
   */
  nitro: {
    /**
     * 路由规则配置
     * 用于配置服务端（SSR）请求的代理
     * 将所有 /api/** 请求代理到后端服务
     */
    routeRules: {
      '/api/**': {
        proxy: 'http://localhost:3008/api/**',
        cache: false,
      },
    },
    // devProxy: {
    //   '/api/**': 'http://localhost:3008/api/**',
    // },

  },
  css: ['~/assets/css/global.scss'],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  postcss: {
  },
  i18n: {
    defaultLocale: 'zh',
    strategy: 'no_prefix',
    locales: [
      {
        code: 'zh',
        file: 'zh.json',
        label: '中文',
      },
      {
        code: 'en',
        file: 'en.json',
        label: 'English',
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'en',
    },
  },
  hooks: {
    'build:before': function () {
      console.log(process.env.MY_ENV_NUMBER, '构建过程中打印')
    },

    'build:done': function () {
      console.log(process.env.MY_ENV_NUMBER, '构建完成后打印')
    },

  },

})
