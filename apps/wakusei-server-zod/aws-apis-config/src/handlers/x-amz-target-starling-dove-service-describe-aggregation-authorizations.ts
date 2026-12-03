import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    description:
      'Returns a list of authorizations granted to various aggregator accounts and regions.',
    successDescription: 'Success',
  })
  .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
  .output(DescribeAggregationAuthorizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
