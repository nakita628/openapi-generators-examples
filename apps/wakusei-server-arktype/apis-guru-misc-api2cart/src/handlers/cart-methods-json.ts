import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartMethodsJson = os
  .route({
    method: 'GET',
    path: '/cart.methods.json',
    tags: ['cart'],
    description: 'Get list of cart methods',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({ 'method?': 'string[]' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
