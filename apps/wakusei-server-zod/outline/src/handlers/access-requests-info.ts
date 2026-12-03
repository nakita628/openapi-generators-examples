import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .uuid()
        .meta({ description: 'Unique identifier for the access request.' })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description:
            'Identifier for the document to find a pending request for the current user.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: AccessRequestSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
