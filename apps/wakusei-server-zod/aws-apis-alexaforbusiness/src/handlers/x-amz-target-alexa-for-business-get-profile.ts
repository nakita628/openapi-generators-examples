import { os } from '@orpc/server'
import { GetProfileRequestSchema, GetProfileResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetProfile',
    description: 'Gets the details of a room profile by profile ARN.',
    successDescription: 'Success',
  })
  .input(GetProfileRequestSchema)
  .output(GetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
