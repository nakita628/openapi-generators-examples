import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiAnalyzePricing = os
  .route({
    method: 'GET',
    path: '/api/analyze/pricing',
    tags: ['Products'],
    summary: '[BETA] Scrape Product Copy',
    description: 'To update a product, please use the listed attributes listed underneath. ',
  })
  .input(
    v.object({
      url: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['https://www.apple.com/de/shop/buy-homepod/homepod-mini'] }),
        ),
      ),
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
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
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
    v.object({
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] }))),
      password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] }))),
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
    v.object({ email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] }))) }),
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
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrders1137 = os
  .route({
    method: 'DELETE',
    path: '/api/orders/1137',
    tags: ['Orders'],
    summary: 'Orders',
    description: 'Orders',
  })
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProducts = os
  .route({
    method: 'GET',
    path: '/api/products',
    tags: ['Products'],
    summary: 'Products',
    description: 'This resource lists all products that are currently saved in you account.',
  })
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiProducts1137 = os
  .route({
    method: 'DELETE',
    path: '/api/products/1137',
    tags: ['Products'],
    summary: 'Products',
    description: 'Products',
  })
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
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
    v.object({
      first_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Felix'] }))),
      last_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Weber'] }))),
      company_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fiverr'] }))),
      shop_url: v.optional(v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] }))),
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['fiverr2@fiverr.de'] }))),
      store_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fiverr Store'] }))),
      store_url: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
      ),
      password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345678'] }))),
      fromuser: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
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
    v.object({
      first_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Felix'] }))),
      last_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Weber'] }))),
      company_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fiverr'] }))),
      shop_url: v.optional(v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] }))),
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['fiver3r23@fiverr.de'] }))),
      store_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fiverr Store'] }))),
      store_url: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['https;//www.fiverr.de'] })),
      ),
      password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345678'] }))),
      fromuser: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      api_url: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['https://woocommerce-351439-1090797.cloudwaysapps.com/'] }),
        ),
      ),
      consumer_key: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['ck_59b23d313ae372feaf211652c318fbe4501abda2'] }),
        ),
      ),
      consumer_secret: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['cs_acc202d648bfa6b69efe553bb25086230ba116a7'] }),
        ),
      ),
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
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleRuleData1 = os
  .route({
    method: 'GET',
    path: '/api/rule/ruleData/1',
    tags: ['Pricing Rules'],
    summary: 'Rule Data',
    description: 'This resource lists all data that wa saved for pricing rules.',
  })
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleRuleData1Latest = os
  .route({
    method: 'GET',
    path: '/api/rule/ruleData/1/latest',
    tags: ['Pricing Rules'],
    summary: 'Rule Data Latest',
    description: 'This resource lists only the latest data point that wa saved for a pricing rule.',
  })
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSeoRankingLatest = os
  .route({
    method: 'GET',
    path: '/api/seo/ranking/latest',
    tags: ['SEO'],
    summary: 'SEO Latest Rankings',
    description: 'This resource lists all pricing rules that are currently saved in you account.',
  })
  .input(v.object({ '': v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
