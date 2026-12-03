import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProducts = os
  .route({ method: 'GET', path: '/products', tags: ['Products'], summary: 'List all products' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsId = os
  .route({ method: 'GET', path: '/products/{id}', tags: ['Products'], summary: 'Get a Product' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
