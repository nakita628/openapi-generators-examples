import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListStoredQueriesResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceListStoredQueries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListStoredQueries',
    description:
      'Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. ',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListStoredQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
