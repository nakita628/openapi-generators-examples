import { os } from '@orpc/server'
import {
  AssociateDeviceWithNetworkProfileRequestSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
    description: 'Associates a device with the specified network profile.',
    successDescription: 'Success',
  })
  .input(AssociateDeviceWithNetworkProfileRequestSchema)
  .output(AssociateDeviceWithNetworkProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
