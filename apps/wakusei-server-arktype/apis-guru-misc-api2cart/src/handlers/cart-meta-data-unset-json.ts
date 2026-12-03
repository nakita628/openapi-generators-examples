import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCartMetaDataUnsetJson = os
  .route({
    method: 'DELETE',
    path: '/cart.meta_data.unset.json',
    tags: ['cart'],
    description: 'Unset meta data for a specific entity',
    successDescription: 'successful operation',
  })
  .input(
    type({
      entity_id: type('string'),
      'entity?': type('string'),
      'store_id?': type('string'),
      key: type('string'),
      id: type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'status?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
