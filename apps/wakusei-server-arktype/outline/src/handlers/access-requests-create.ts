import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

export const postAccessRequestsCreate = os
  .route({
    method: 'POST',
    path: '/accessRequests.create',
    tags: ['AccessRequests'],
    summary: 'Create an access request',
    description:
      'Request access to a document. The request will be sent to users with permission to share the document for approval or dismissal.',
  })
  .input(
    type({
      documentId: type('string.uuid').describe('Identifier for the document to request access to.'),
    }),
  )
  .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
