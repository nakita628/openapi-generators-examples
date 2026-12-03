import { os } from '@orpc/server'
import * as v from 'valibot'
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
    }),
  )
  .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
