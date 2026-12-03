import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    description: 'Returns a list of all pending aggregation requests.',
    successDescription: 'Success',
  })
  .input(v.object({ Limit: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(DescribePendingAggregationRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
