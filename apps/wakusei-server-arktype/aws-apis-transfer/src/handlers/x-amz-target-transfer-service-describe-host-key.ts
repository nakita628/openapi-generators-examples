import { os } from '@orpc/server'
import { DescribeHostKeyRequestSchema, DescribeHostKeyResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeHostKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeHostKey',
    description:
      "Returns the details of the host key that's specified by the <code>HostKeyId</code> and <code>ServerId</code>.",
    successDescription: 'Success',
  })
  .input(DescribeHostKeyRequestSchema)
  .output(DescribeHostKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
