import { os } from '@orpc/server'
import * as z from 'zod'
import { ListScheduledQueriesResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListScheduledQueries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
    description:
      "Gets a list of all scheduled queries in the caller's Amazon account and Region. <code>ListScheduledQueries</code> is eventually consistent. ",
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListScheduledQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
