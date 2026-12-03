import { os } from '@orpc/server'
import {
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessUpdateNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
    description: 'Updates a network profile by the network profile ARN.',
    successDescription: 'Success',
  })
  .input(UpdateNetworkProfileRequestSchema)
  .output(UpdateNetworkProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
