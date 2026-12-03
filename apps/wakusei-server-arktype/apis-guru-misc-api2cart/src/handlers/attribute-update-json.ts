import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAttributeUpdateJson = os
  .route({
    method: 'POST',
    path: '/attribute.update.json',
    tags: ['attribute'],
    description: 'Update attribute data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      name: type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'updated?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
