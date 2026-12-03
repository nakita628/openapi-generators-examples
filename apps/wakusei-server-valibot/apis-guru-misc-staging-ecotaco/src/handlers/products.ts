import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProducts = os
  .route({ method: 'GET', path: '/products', tags: ['Products'], summary: 'List all products' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsId = os
  .route({ method: 'GET', path: '/products/{id}', tags: ['Products'], summary: 'Get a Product' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
