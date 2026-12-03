import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListScheduledQueriesResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListScheduledQueries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
    description:
      "Gets a list of all scheduled queries in the caller's Amazon account and Region. <code>ListScheduledQueries</code> is eventually consistent. ",
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListScheduledQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
