import { os } from '@orpc/server'
import { CreateProfileRequestSchema, CreateProfileResponseSchema } from '../components'

export const postXAmzTargetTransferServiceCreateProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.CreateProfile',
    description: 'Creates the local or partner profile to use for AS2 transfers.',
    successDescription: 'Success',
  })
  .input(CreateProfileRequestSchema)
  .output(CreateProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
