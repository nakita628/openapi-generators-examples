import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteAttributeDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/attribute.delete.json',
    tags: ['attribute'],
    description: 'Delete attribute from store',
    successDescription: 'successful operation',
  })
  .input(type({ 'store_id?': type('string'), id: type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
