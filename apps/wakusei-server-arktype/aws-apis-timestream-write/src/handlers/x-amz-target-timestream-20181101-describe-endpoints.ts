import { os } from '@orpc/server'
import { DescribeEndpointsRequestSchema, DescribeEndpointsResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101DescribeEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    description:
      '<p>Returns a list of available endpoints to make Timestream API calls against. This API operation is available through both the Write and Query APIs.</p> <p>Because the Timestream SDKs are designed to transparently work with the service’s architecture, including the management and mapping of the service endpoints, <i>we don\'t recommend that you use this API operation unless</i>:</p> <ul> <li> <p>You are using <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/VPCEndpoints">VPC endpoints (Amazon Web Services PrivateLink) with Timestream</a> </p> </li> <li> <p>Your application uses a programming language that does not yet have SDK support</p> </li> <li> <p>You require better control over the client-side implementation</p> </li> </ul> <p>For detailed information on how and when to use and implement DescribeEndpoints, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/Using.API.html#Using-API.endpoint-discovery">The Endpoint Discovery Pattern</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeEndpointsRequestSchema)
  .output(DescribeEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
