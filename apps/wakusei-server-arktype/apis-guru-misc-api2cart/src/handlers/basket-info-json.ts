import { os } from '@orpc/server'
import { type } from 'arktype'
import { BasketSchema } from '../components'

export const getBasketInfoJson = os
  .route({
    method: 'GET',
    path: '/basket.info.json',
    tags: ['basket'],
    description: 'Retrieve basket information.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'store_id?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(
    type({
      'result?': BasketSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
