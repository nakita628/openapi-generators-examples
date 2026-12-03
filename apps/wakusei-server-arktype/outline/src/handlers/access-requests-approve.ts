import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

export const postAccessRequestsApprove = os
  .route({
    method: 'POST',
    path: '/accessRequests.approve',
    tags: ['AccessRequests'],
    summary: 'Approve an access request',
    description:
      'Approve a pending access request, granting the requesting user a membership on the document with the specified permission.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the access request.'),
      'permission?': type("'read' | 'read_write' | 'admin'").describe(
        'The permission to grant the requesting user.',
      ),
    }),
  )
  .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
