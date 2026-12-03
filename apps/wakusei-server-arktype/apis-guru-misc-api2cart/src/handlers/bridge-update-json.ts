import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBridgeUpdateJson = os
  .route({
    method: 'POST',
    path: '/bridge.update.json',
    tags: ['bridge'],
    description: 'Update bridge in the store.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({ 'updated?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
