import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    description:
      'Returns a list of authorizations granted to various aggregator accounts and regions.',
    successDescription: 'Success',
  })
  .input(v.object({ Limit: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(DescribeAggregationAuthorizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
