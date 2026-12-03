import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRatingProductId = os
  .route({
    method: 'GET',
    path: '/rating/{productId}',
    tags: ['Rating'],
    summary: 'Get Product Rating',
    description: 'Retrieves the rating of a specific product.',
  })
  .input(type({ productId: type('string') }))
  .output(
    type({
      'average?': type('number').describe('Avarage rating of the product.'),
      'totalCount?': type('number').describe('Total amount of ranting of the product.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
