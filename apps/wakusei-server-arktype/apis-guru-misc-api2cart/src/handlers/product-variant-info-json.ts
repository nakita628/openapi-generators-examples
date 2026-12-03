import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

export const getProductVariantInfoJson = os
  .route({
    method: 'GET',
    path: '/product.variant.info.json',
    tags: ['product'],
    description: 'Get variant info.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'params?': type('string'),
      'exclude?': type('string'),
      id: type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': ProductSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
