import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductListSchema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Products'],
    summary: 'Product Types',
    description:
      'The Products endpoint returns information about the Uber products offered at a given location. The response includes the display name and other details about each product, and lists the products in the proper display order.',
    successDescription: 'An array of products',
  })
  .input(
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(ProductListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
