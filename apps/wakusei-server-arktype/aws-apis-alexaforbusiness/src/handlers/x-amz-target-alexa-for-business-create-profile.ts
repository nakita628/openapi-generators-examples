import { os } from '@orpc/server'
import { CreateProfileRequestSchema, CreateProfileResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateProfile',
    description: 'Creates a new room profile with the specified details.',
    successDescription: 'Success',
  })
  .input(CreateProfileRequestSchema)
  .output(CreateProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
