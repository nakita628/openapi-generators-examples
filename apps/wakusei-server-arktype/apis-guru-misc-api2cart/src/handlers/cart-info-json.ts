import { os } from '@orpc/server'
import { type } from 'arktype'
import { CartSchema } from '../components'

export const getCartInfoJson = os
  .route({
    method: 'GET',
    path: '/cart.info.json',
    tags: ['cart'],
    description: 'Get cart information',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({ 'result?': CartSchema, 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
