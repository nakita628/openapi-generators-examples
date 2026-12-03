import { os } from '@orpc/server'
import { GetConnectionStatusRequestSchema, GetConnectionStatusResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMGetConnectionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
    description:
      'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
    successDescription: 'Success',
  })
  .input(GetConnectionStatusRequestSchema)
  .output(GetConnectionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
