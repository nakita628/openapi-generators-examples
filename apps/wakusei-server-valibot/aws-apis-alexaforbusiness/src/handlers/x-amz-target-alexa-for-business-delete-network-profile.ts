import { os } from '@orpc/server'
import {
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDeleteNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
    description: 'Deletes a network profile by the network profile ARN.',
    successDescription: 'Success',
  })
  .input(DeleteNetworkProfileRequestSchema)
  .output(DeleteNetworkProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
