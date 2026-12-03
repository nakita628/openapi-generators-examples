import { os } from '@orpc/server'
import { UpdateProfileRequestSchema, UpdateProfileResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateProfile',
    description:
      'Updates some of the parameters for an existing profile. Provide the <code>ProfileId</code> for the profile that you want to update, along with the new values for the parameters to update.',
    successDescription: 'Success',
  })
  .input(UpdateProfileRequestSchema)
  .output(UpdateProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
