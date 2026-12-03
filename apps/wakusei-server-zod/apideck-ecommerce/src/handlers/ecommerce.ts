import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: EcommerceCustomersFilterSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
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
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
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
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: EcommerceOrdersFilterSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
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
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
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
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      fields: z.string().nullable().exactOptional(),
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
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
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
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetStoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
