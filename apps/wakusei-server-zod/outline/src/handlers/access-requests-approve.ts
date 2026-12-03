import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
      permission: z
        .enum(['read', 'read_write', 'admin'])
        .default('read')
        .meta({ description: 'The permission to grant the requesting user.' })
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
