import { os } from '@orpc/server'
import { DescribeEndpointRequestSchema, DescribeEndpointResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DescribeEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeEndpoint',
    description:
      'Gets the properties associated with a specific endpoint. Use this operation to get the status of an endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
    successDescription: 'Success',
  })
  .input(DescribeEndpointRequestSchema)
  .output(DescribeEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
