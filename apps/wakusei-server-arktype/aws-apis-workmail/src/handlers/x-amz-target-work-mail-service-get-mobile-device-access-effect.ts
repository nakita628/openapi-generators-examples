import { os } from '@orpc/server'
import {
  GetMobileDeviceAccessEffectRequestSchema,
  GetMobileDeviceAccessEffectResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffect = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
    description:
      "Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes.",
    successDescription: 'Success',
  })
  .input(GetMobileDeviceAccessEffectRequestSchema)
  .output(GetMobileDeviceAccessEffectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
