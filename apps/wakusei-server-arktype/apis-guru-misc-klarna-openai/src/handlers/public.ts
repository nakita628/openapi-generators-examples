import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductResponseSchema } from '../components'

export const getPublicOpenaiV0Products = os
  .route({
    method: 'GET',
    path: '/public/openai/v0/products',
    tags: ['open-ai-product-endpoint'],
    summary: 'API for fetching Klarna product information',
    successDescription: 'Products found',
  })
  .input(
    type({
      q: type('string'),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'budget?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
