import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiAnalyzePricing = os
  .route({
    method: 'GET',
    path: '/api/analyze/pricing',
    tags: ['Products'],
    summary: '[BETA] Scrape Product Copy',
    description: 'To update a product, please use the listed attributes listed underneath. ',
  })
  .input(
    z.object({
      url: z
        .string()
        .meta({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomers = os
  .route({
    method: 'GET',
    path: '/api/customers',
    tags: ['Customers'],
    summary: 'Customers',
    description: 'This resource lists all cusomters that are currently saved in your account.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogin = os
  .route({
    method: 'POST',
    path: '/api/login',
    summary: 'Login and get bearer token',
    description:
      'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
  })
  .input(
    z.object({
      email: z
        .string()
        .meta({ examples: ['{{email}}'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['{{password}}'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogout = os
  .route({
    method: 'POST',
    path: '/api/logout',
    summary: 'Logout',
    description: 'Once you are done, call this endpoint to lock your account!',
  })
  .input(
    z.object({
      email: z
        .string()
        .meta({ examples: ['{{email}}'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrders = os
  .route({
    method: 'GET',
    path: '/api/orders',
    tags: ['Orders'],
    summary: 'Orders',
    description: 'This resource lists all orders that are currently saved in your account.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrders1137 = os
  .route({
    method: 'DELETE',
    path: '/api/orders/1137',
    tags: ['Orders'],
    summary: 'Orders',
    description: 'Orders',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProducts = os
  .route({
    method: 'GET',
    path: '/api/products',
    tags: ['Products'],
    summary: 'Products',
    description: 'This resource lists all products that are currently saved in you account.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiProducts1137 = os
  .route({
    method: 'DELETE',
    path: '/api/products/1137',
    tags: ['Products'],
    summary: 'Products',
    description: 'Products',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRegister = os
  .route({
    method: 'POST',
    path: '/api/register',
    summary: 'Register',
    description:
      'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
  })
  .input(
    z.object({
      first_name: z
        .string()
        .meta({ examples: ['Felix'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ examples: ['Weber'] })
        .exactOptional(),
      company_name: z
        .string()
        .meta({ examples: ['Fiverr'] })
        .exactOptional(),
      shop_url: z
        .string()
        .meta({ examples: ['https;//www.fiverr.de'] })
        .exactOptional(),
      email: z
        .string()
        .meta({ examples: ['fiverr2@fiverr.de'] })
        .exactOptional(),
      store_name: z
        .string()
        .meta({ examples: ['Fiverr Store'] })
        .exactOptional(),
      store_url: z
        .string()
        .meta({ examples: ['https;//www.fiverr.de'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['12345678'] })
        .exactOptional(),
      fromuser: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRegisterWoocommerce = os
  .route({
    method: 'POST',
    path: '/api/register_woocommerce',
    summary: 'Register and Create Store Connection for WooCommerce',
    description:
      'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
  })
  .input(
    z.object({
      first_name: z
        .string()
        .meta({ examples: ['Felix'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ examples: ['Weber'] })
        .exactOptional(),
      company_name: z
        .string()
        .meta({ examples: ['Fiverr'] })
        .exactOptional(),
      shop_url: z
        .string()
        .meta({ examples: ['https;//www.fiverr.de'] })
        .exactOptional(),
      email: z
        .string()
        .meta({ examples: ['fiver3r23@fiverr.de'] })
        .exactOptional(),
      store_name: z
        .string()
        .meta({ examples: ['Fiverr Store'] })
        .exactOptional(),
      store_url: z
        .string()
        .meta({ examples: ['https;//www.fiverr.de'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['12345678'] })
        .exactOptional(),
      fromuser: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      api_url: z
        .string()
        .meta({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] })
        .exactOptional(),
      consumer_key: z
        .string()
        .meta({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] })
        .exactOptional(),
      consumer_secret: z
        .string()
        .meta({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRule = os
  .route({
    method: 'GET',
    path: '/api/rule',
    tags: ['Pricing Rules'],
    summary: 'Rules',
    description: 'This resource lists all pricing rules that are currently saved in you account.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleRuleData1 = os
  .route({
    method: 'GET',
    path: '/api/rule/ruleData/1',
    tags: ['Pricing Rules'],
    summary: 'Rule Data',
    description: 'This resource lists all data that wa saved for pricing rules.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleRuleData1Latest = os
  .route({
    method: 'GET',
    path: '/api/rule/ruleData/1/latest',
    tags: ['Pricing Rules'],
    summary: 'Rule Data Latest',
    description: 'This resource lists only the latest data point that wa saved for a pricing rule.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSeoRankingLatest = os
  .route({
    method: 'GET',
    path: '/api/seo/ranking/latest',
    tags: ['SEO'],
    summary: 'SEO Latest Rankings',
    description: 'This resource lists all pricing rules that are currently saved in you account.',
  })
  .input(
    z.object({
      '': z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
