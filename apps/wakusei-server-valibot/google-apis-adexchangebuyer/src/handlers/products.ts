import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetOffersResponseSchema, ProductSchema } from '../components'

export const getProductsSearch = os
  .route({
    method: 'GET',
    path: '/products/search',
    tags: ['products'],
    description: 'Gets the requested product.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      pqlQuery: v.optional(v.string()),
    }),
  )
  .output(GetOffersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsProductId = os
  .route({
    method: 'GET',
    path: '/products/{productId}',
    tags: ['products'],
    description: 'Gets the requested product by id.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      productId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
