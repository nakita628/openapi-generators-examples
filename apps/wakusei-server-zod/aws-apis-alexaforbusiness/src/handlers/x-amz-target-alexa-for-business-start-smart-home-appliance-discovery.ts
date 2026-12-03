import { os } from '@orpc/server'
import {
  StartSmartHomeApplianceDiscoveryRequestSchema,
  StartSmartHomeApplianceDiscoveryResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
    description: 'Initiates the discovery of any smart home appliances associated with the room.',
    successDescription: 'Success',
  })
  .input(StartSmartHomeApplianceDiscoveryRequestSchema)
  .output(StartSmartHomeApplianceDiscoveryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
