import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBridgeDeleteJson = os
  .route({
    method: 'POST',
    path: '/bridge.delete.json',
    tags: ['bridge'],
    description: 'Delete bridge from the store.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({ 'deleted?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
