import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCartMetaDataSetJson = os
  .route({
    method: 'POST',
    path: '/cart.meta_data.set.json',
    tags: ['cart'],
    description: 'Set meta data for a specific entity',
    successDescription: 'successful operation',
  })
  .input(
    type({
      entity_id: type('string'),
      'entity?': type('string'),
      'store_id?': type('string'),
      key: type('string'),
      value: type('string'),
      namespace: type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
