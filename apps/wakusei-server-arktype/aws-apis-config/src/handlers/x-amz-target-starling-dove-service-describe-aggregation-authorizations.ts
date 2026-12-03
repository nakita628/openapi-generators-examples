import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    description:
      'Returns a list of authorizations granted to various aggregator accounts and regions.',
    successDescription: 'Success',
  })
  .input(type({ 'Limit?': type('string'), 'NextToken?': type('string') }))
  .output(DescribeAggregationAuthorizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
