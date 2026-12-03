import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      State: z.intersection(
        SessionStateSchema,
        z
          .any()
          .meta({
            description:
              'The session status to retrieve a list of sessions for. For example, "Active".',
          }),
      ),
      Filters: z
        .intersection(
          SessionFilterListSchema,
          z
            .any()
            .meta({
              description:
                'One or more filters to limit the type of sessions returned by the request.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
