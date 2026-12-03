import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRatingProductId = os
  .route({
    method: 'GET',
    path: '/rating/{productId}',
    tags: ['Rating'],
    summary: 'Get Product Rating',
    description: 'Retrieves the rating of a specific product.',
  })
  .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          average: v.pipe(
            v.number(),
            v.description('Avarage rating of the product.'),
            v.metadata({ examples: [3.86] }),
          ),
          totalCount: v.pipe(
            v.number(),
            v.description('Total amount of ranting of the product.'),
            v.metadata({ examples: [7] }),
          ),
        }),
      ),
      v.description(''),
      v.metadata({ examples: [{ average: 3.86, totalCount: 7 }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
