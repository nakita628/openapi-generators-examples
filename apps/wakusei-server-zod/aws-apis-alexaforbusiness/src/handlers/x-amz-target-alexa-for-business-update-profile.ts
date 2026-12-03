import { os } from '@orpc/server'
import { UpdateProfileRequestSchema, UpdateProfileResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateProfile',
    description: 'Updates an existing room profile by room profile ARN.',
    successDescription: 'Success',
  })
  .input(UpdateProfileRequestSchema)
  .output(UpdateProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
