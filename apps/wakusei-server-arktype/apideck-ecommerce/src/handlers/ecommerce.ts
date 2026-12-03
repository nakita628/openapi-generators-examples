import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EcommerceCustomersFilterSchema,
  EcommerceOrdersFilterSchema,
  GetEcommerceCustomerResponseSchema,
  GetEcommerceCustomersResponseSchema,
  GetEcommerceOrderResponseSchema,
  GetEcommerceOrdersResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
  GetStoreResponseSchema,
} from '../components'

export const getEcommerceCustomers = os
  .route({
    method: 'GET',
    path: '/ecommerce/customers',
    tags: ['Customers'],
    summary: 'List Customers',
    description: 'List Customers',
    successDescription: 'Customers',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': EcommerceCustomersFilterSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetEcommerceCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceCustomersId = os
  .route({
    method: 'GET',
    path: '/ecommerce/customers/{id}',
    tags: ['Customers'],
    summary: 'Get Customer',
    description: 'Get Customer',
    successDescription: 'Customers',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetEcommerceCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceOrders = os
  .route({
    method: 'GET',
    path: '/ecommerce/orders',
    tags: ['Orders'],
    summary: 'List Orders',
    description: 'List Orders',
    successDescription: 'Orders',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': EcommerceOrdersFilterSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetEcommerceOrdersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceOrdersId = os
  .route({
    method: 'GET',
    path: '/ecommerce/orders/{id}',
    tags: ['Orders'],
    summary: 'Get Order',
    description: 'Get Order',
    successDescription: 'Orders',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetEcommerceOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceProducts = os
  .route({
    method: 'GET',
    path: '/ecommerce/products',
    tags: ['Products'],
    summary: 'List Products',
    description: 'List Products',
    successDescription: 'Products',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
    }),
  )
  .output(GetProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceProductsId = os
  .route({
    method: 'GET',
    path: '/ecommerce/products/{id}',
    tags: ['Products'],
    summary: 'Get Product',
    description: 'Get Product',
    successDescription: 'Products',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEcommerceStore = os
  .route({
    method: 'GET',
    path: '/ecommerce/store',
    tags: ['Stores'],
    summary: 'Get Store',
    description: 'Get Store',
    successDescription: 'Stores',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetStoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
