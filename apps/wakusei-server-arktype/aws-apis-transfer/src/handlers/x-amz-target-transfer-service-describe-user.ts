import { os } from '@orpc/server'
import { DescribeUserRequestSchema, DescribeUserResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeUser',
    description:
      '<p>Describes the user assigned to the specific file transfer protocol-enabled server, as identified by its <code>ServerId</code> property.</p> <p>The response from this call returns the properties of the user associated with the <code>ServerId</code> value that was specified.</p>',
    successDescription: 'Success',
  })
  .input(DescribeUserRequestSchema)
  .output(DescribeUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
