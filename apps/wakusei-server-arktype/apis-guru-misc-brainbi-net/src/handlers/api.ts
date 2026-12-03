import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiAnalyzePricing = os
  .route({
    method: 'GET',
    path: '/api/analyze/pricing',
    tags: ['Products'],
    summary: '[BETA] Scrape Product Copy',
    description: 'To update a product, please use the listed attributes listed underneath. ',
  })
  .input(type({ 'url?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomers = os
  .route({
    method: 'GET',
    path: '/api/customers',
    tags: ['Customers'],
    summary: 'Customers',
    description: 'This resource lists all cusomters that are currently saved in your account.',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogin = os
  .route({
    method: 'POST',
    path: '/api/login',
    summary: 'Login and get bearer token',
    description:
      'Use this endpoint to make the initial call with your email and password (same as on brainbi.net) and get your bearer token in response.',
  })
  .input(type({ 'email?': type('string'), 'password?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogout = os
  .route({
    method: 'POST',
    path: '/api/logout',
    summary: 'Logout',
    description: 'Once you are done, call this endpoint to lock your account!',
  })
  .input(type({ 'email?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrders = os
  .route({
    method: 'GET',
    path: '/api/orders',
    tags: ['Orders'],
    summary: 'Orders',
    description: 'This resource lists all orders that are currently saved in your account.',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrders1137 = os
  .route({
    method: 'DELETE',
    path: '/api/orders/1137',
    tags: ['Orders'],
    summary: 'Orders',
    description: 'Orders',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProducts = os
  .route({
    method: 'GET',
    path: '/api/products',
    tags: ['Products'],
    summary: 'Products',
    description: 'This resource lists all products that are currently saved in you account.',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiProducts1137 = os
  .route({
    method: 'DELETE',
    path: '/api/products/1137',
    tags: ['Products'],
    summary: 'Products',
    description: 'Products',
  })
  .input(type({ '?': type('string') }))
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
    type({
      'first_name?': type('string'),
      'last_name?': type('string'),
      'company_name?': type('string'),
      'shop_url?': type('string'),
      'email?': type('string'),
      'store_name?': type('string'),
      'store_url?': type('string'),
      'password?': type('string'),
      'fromuser?': type('string'),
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
    type({
      'first_name?': type('string'),
      'last_name?': type('string'),
      'company_name?': type('string'),
      'shop_url?': type('string'),
      'email?': type('string'),
      'store_name?': type('string'),
      'store_url?': type('string'),
      'password?': type('string'),
      'fromuser?': type('string'),
      'api_url?': type('string'),
      'consumer_key?': type('string'),
      'consumer_secret?': type('string'),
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
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleRuleData1 = os
  .route({
    method: 'GET',
    path: '/api/rule/ruleData/1',
    tags: ['Pricing Rules'],
    summary: 'Rule Data',
    description: 'This resource lists all data that wa saved for pricing rules.',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRuleRuleData1Latest = os
  .route({
    method: 'GET',
    path: '/api/rule/ruleData/1/latest',
    tags: ['Pricing Rules'],
    summary: 'Rule Data Latest',
    description: 'This resource lists only the latest data point that wa saved for a pricing rule.',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSeoRankingLatest = os
  .route({
    method: 'GET',
    path: '/api/seo/ranking/latest',
    tags: ['SEO'],
    summary: 'SEO Latest Rankings',
    description: 'This resource lists all pricing rules that are currently saved in you account.',
  })
  .input(type({ '?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
