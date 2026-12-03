import { os } from '@orpc/server'
import { GetNetworkProfileRequestSchema, GetNetworkProfileResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
    description: 'Gets the network profile details by the network profile ARN.',
    successDescription: 'Success',
  })
  .input(GetNetworkProfileRequestSchema)
  .output(GetNetworkProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
