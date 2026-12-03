import { os } from '@orpc/server'
import {
  GetMobileDeviceAccessOverrideRequestSchema,
  GetMobileDeviceAccessOverrideResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverride = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
    description:
      'Gets the mobile device access override for the given WorkMail organization, user, and device.',
    successDescription: 'Success',
  })
  .input(GetMobileDeviceAccessOverrideRequestSchema)
  .output(GetMobileDeviceAccessOverrideResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
