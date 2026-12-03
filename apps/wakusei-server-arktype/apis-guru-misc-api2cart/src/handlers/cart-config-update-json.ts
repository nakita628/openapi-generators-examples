import { os } from '@orpc/server'
import { type } from 'arktype'
import { CartConfigUpdateSchema } from '../components'

export const putCartConfigUpdateJson = os
  .route({
    method: 'PUT',
    path: '/cart.config.update.json',
    tags: ['cart'],
    description: 'Use this API method to update custom data in client database.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(CartConfigUpdateSchema)
  .output(
    type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
