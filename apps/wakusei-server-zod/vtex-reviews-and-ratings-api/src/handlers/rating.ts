import { os } from '@orpc/server'
import * as z from 'zod'

export const getRatingProductId = os
  .route({
    method: 'GET',
    path: '/rating/{productId}',
    tags: ['Rating'],
    summary: 'Get Product Rating',
    description: 'Retrieves the rating of a specific product.',
  })
  .input(z.object({ productId: z.string().meta({ examples: ['1'] }) }))
  .output(
    z
      .object({
        average: z
          .number()
          .meta({ description: 'Avarage rating of the product.', examples: [3.86] })
          .exactOptional(),
        totalCount: z
          .number()
          .meta({ description: 'Total amount of ranting of the product.', examples: [7] })
          .exactOptional(),
      })
      .meta({ description: '', examples: [{ average: 3.86, totalCount: 7 }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
