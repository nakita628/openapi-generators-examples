import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    description: 'Returns a list of all pending aggregation requests.',
    successDescription: 'Success',
  })
  .input(type({ 'Limit?': type('string'), 'NextToken?': type('string') }))
  .output(DescribePendingAggregationRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
