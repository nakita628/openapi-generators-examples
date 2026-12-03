import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCartScriptDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.script.delete.json',
    tags: ['cart'],
    description: 'Remove script from the storefront',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string'), 'store_id?': type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
