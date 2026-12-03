import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      documentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the document to request access to.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
