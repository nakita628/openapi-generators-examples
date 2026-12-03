import { os } from '@orpc/server'
import { DescribeServerRequestSchema, DescribeServerResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeServer',
    description:
      "<p>Describes a file transfer protocol-enabled server that you specify by passing the <code>ServerId</code> parameter.</p> <p>The response contains a description of a server's properties. When you set <code>EndpointType</code> to VPC, the response will contain the <code>EndpointDetails</code>.</p>",
    successDescription: 'Success',
  })
  .input(DescribeServerRequestSchema)
  .output(DescribeServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
