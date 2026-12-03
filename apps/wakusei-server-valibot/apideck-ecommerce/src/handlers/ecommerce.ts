import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(EcommerceCustomersFilterSchema),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(EcommerceOrdersFilterSchema),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
    }),
  )
  .output(GetStoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
