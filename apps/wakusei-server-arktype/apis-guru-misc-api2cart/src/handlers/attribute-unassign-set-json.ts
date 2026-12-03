import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAttributeUnassignSetJson = os
  .route({
    method: 'POST',
    path: '/attribute.unassign.set.json',
    tags: ['attribute'],
    description: 'Unassign attribute from attribute set',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string'), attribute_set_id: type('string') }))
  .output(
    type({
      'result?': type({ 'unassigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
