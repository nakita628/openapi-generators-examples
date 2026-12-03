import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      State: type(SessionStateSchema).and(
        type('unknown').describe(
          'The session status to retrieve a list of sessions for. For example, "Active".',
        ),
      ),
      'Filters?': type(SessionFilterListSchema).and(
        type('unknown').describe(
          'One or more filters to limit the type of sessions returned by the request.',
        ),
      ),
    }),
  )
  .output(DescribeSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
