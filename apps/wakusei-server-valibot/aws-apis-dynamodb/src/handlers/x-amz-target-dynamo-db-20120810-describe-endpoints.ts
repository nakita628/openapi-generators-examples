import { os } from '@orpc/server'
import { DescribeEndpointsRequestSchema, DescribeEndpointsResponseSchema } from '../components'

export const postXAmzTargetDynamoDB20120810DescribeEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
    description:
      'Returns the regional endpoint information. For more information on policy permissions, please see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html#inter-network-traffic-DescribeEndpoints">Internetwork traffic privacy</a>.',
    successDescription: 'Success',
  })
  .input(DescribeEndpointsRequestSchema)
  .output(DescribeEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
