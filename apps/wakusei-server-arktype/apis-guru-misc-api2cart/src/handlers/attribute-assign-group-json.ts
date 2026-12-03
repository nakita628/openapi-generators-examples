import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAttributeAssignGroupJson = os
  .route({
    method: 'POST',
    path: '/attribute.assign.group.json',
    tags: ['attribute'],
    description: 'Assign attribute to the group',
    successDescription: 'successful operation',
  })
  .input(
    type({ id: type('string'), group_id: type('string'), 'attribute_set_id?': type('string') }),
  )
  .output(
    type({
      'result?': type({ 'assigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
