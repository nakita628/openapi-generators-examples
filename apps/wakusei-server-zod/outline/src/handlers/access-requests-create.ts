import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the document to request access to.' }),
    }),
  )
  .output(
    z.object({
      data: AccessRequestSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
