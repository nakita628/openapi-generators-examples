import { os } from '@orpc/server'
import { UpdateLocationSmbRequestSchema, UpdateLocationSmbResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUpdateLocationSmb = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateLocationSmb',
    description:
      'Updates some of the parameters of a previously created location for Server Message Block (SMB) file system access. For information about creating an SMB location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating a location for SMB</a>.',
    successDescription: 'Success',
  })
  .input(UpdateLocationSmbRequestSchema)
  .output(UpdateLocationSmbResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
