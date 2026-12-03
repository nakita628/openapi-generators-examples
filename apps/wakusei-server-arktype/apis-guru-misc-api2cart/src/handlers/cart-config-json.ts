import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartConfigJson = os
  .route({
    method: 'GET',
    path: '/cart.config.json',
    tags: ['cart'],
    description: 'Get list of cart configs',
    successDescription: 'successful operation',
  })
  .input(type({ 'params?': type('string'), 'exclude?': type('string') }))
  .output(
    type({
      'result?': type({ 'db_prefix?': 'string', 'store_name?': 'string', 'store_url?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
