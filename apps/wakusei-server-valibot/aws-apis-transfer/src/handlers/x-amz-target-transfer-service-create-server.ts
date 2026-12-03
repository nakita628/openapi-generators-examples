import { os } from '@orpc/server'
import { CreateServerRequestSchema, CreateServerResponseSchema } from '../components'

export const postXAmzTargetTransferServiceCreateServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.CreateServer',
    description:
      'Instantiates an auto-scaling virtual server based on the selected file transfer protocol in Amazon Web Services. When you make updates to your file transfer protocol-enabled server or when you work with users, use the service-generated <code>ServerId</code> property that is assigned to the newly created server.',
    successDescription: 'Success',
  })
  .input(CreateServerRequestSchema)
  .output(CreateServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
