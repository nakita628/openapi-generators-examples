import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

export const postAccessRequestsDismiss = os
  .route({
    method: 'POST',
    path: '/accessRequests.dismiss',
    tags: ['AccessRequests'],
    summary: 'Dismiss an access request',
    description:
      'Dismiss a pending access request without granting the requesting user access to the document.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the access request.') }))
  .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
