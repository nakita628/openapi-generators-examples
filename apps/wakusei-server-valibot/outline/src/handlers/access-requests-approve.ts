import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the access request.'),
      ),
      permission: v.pipe(
        v.optional(v.picklist(['read', 'read_write', 'admin']), 'read'),
        v.description('The permission to grant the requesting user.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
