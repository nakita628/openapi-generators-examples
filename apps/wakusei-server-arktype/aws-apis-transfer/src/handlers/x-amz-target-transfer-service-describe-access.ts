import { os } from '@orpc/server'
import { DescribeAccessRequestSchema, DescribeAccessResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeAccess',
    description:
      '<p>Describes the access that is assigned to the specific file transfer protocol-enabled server, as identified by its <code>ServerId</code> property and its <code>ExternalId</code>.</p> <p>The response from this call returns the properties of the access that is associated with the <code>ServerId</code> value that was specified.</p>',
    successDescription: 'Success',
  })
  .input(DescribeAccessRequestSchema)
  .output(DescribeAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
