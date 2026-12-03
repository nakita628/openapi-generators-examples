import { os } from '@orpc/server'
import * as z from 'zod'

export const getProducts = os
  .route({ method: 'GET', path: '/products', tags: ['Products'], summary: 'List all products' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsId = os
  .route({ method: 'GET', path: '/products/{id}', tags: ['Products'], summary: 'Get a Product' })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
