import { os } from '@orpc/server'
import { DescribeProfileRequestSchema, DescribeProfileResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeProfile',
    description:
      "Returns the details of the profile that's specified by the <code>ProfileId</code>.",
    successDescription: 'Success',
  })
  .input(DescribeProfileRequestSchema)
  .output(DescribeProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
