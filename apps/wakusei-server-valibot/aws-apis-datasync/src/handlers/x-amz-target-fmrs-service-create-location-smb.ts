import { os } from '@orpc/server'
import { CreateLocationSmbRequestSchema, CreateLocationSmbResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCreateLocationSmb = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationSmb',
    description:
      'Creates an endpoint for a Server Message Block (SMB) file server that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating an SMB location</a>.',
    successDescription: 'Success',
  })
  .input(CreateLocationSmbRequestSchema)
  .output(CreateLocationSmbResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
