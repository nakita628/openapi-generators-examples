import { os } from '@orpc/server'
import { DeleteProfileRequestSchema, DeleteProfileResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteProfile',
    description: 'Deletes a room profile by the profile ARN.',
    successDescription: 'Success',
  })
  .input(DeleteProfileRequestSchema)
  .output(DeleteProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
