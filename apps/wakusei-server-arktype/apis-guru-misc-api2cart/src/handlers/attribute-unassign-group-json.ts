import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAttributeUnassignGroupJson = os
  .route({
    method: 'POST',
    path: '/attribute.unassign.group.json',
    tags: ['attribute'],
    description: 'Unassign attribute from group',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string'), group_id: type('string') }))
  .output(
    type({
      'result?': type({ 'unassigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
