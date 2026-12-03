import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the access request.' }) }),
  )
  .output(
    z.object({
      data: AccessRequestSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
