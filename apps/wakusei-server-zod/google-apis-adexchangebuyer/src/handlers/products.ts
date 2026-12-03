import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      pqlQuery: z.string().exactOptional(),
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
    z.object({
      productId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
