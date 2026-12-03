import { os } from '@orpc/server'
import {
  CreateNetworkProfileRequestSchema,
  CreateNetworkProfileResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessCreateNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
    description: 'Creates a network profile with the specified details.',
    successDescription: 'Success',
  })
  .input(CreateNetworkProfileRequestSchema)
  .output(CreateNetworkProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
