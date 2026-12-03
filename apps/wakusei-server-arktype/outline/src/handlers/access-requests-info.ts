import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

export const postAccessRequestsInfo = os
  .route({
    method: 'POST',
    path: '/accessRequests.info',
    tags: ['AccessRequests'],
    summary: 'Retrieve an access request',
    description:
      "Retrieve information about an access request by `id`, or the current user's pending request for a document by `documentId`. At least one of these parameters must be provided.",
  })
  .input(
    type({
      'id?': type('string.uuid').describe('Unique identifier for the access request.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the document to find a pending request for the current user.',
      ),
    }),
  )
  .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
