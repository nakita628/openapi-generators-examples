import { os } from '@orpc/server'
import {
  ForgetSmartHomeAppliancesRequestSchema,
  ForgetSmartHomeAppliancesResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessForgetSmartHomeAppliances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
    description: 'Forgets smart home appliances associated to a room.',
    successDescription: 'Success',
  })
  .input(ForgetSmartHomeAppliancesRequestSchema)
  .output(ForgetSmartHomeAppliancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
