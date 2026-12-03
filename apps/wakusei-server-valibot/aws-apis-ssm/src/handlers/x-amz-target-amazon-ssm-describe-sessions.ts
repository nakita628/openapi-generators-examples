import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeSessionsResponseSchema,
  SessionFilterListSchema,
  SessionStateSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeSessions',
    description:
      'Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      State: v.intersect([
        SessionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session status to retrieve a list of sessions for. For example, "Active".',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          SessionFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more filters to limit the type of sessions returned by the request.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
