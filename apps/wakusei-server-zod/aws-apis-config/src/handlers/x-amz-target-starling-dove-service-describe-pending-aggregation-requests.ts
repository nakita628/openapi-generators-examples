import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    description: 'Returns a list of all pending aggregation requests.',
    successDescription: 'Success',
  })
  .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
  .output(DescribePendingAggregationRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
