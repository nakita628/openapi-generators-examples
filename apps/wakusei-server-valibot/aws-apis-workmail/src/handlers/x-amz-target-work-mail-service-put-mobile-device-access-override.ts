import { os } from '@orpc/server'
import {
  PutMobileDeviceAccessOverrideRequestSchema,
  PutMobileDeviceAccessOverrideResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServicePutMobileDeviceAccessOverride = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
    description:
      'Creates or updates a mobile device access override for the given WorkMail organization, user, and device.',
    successDescription: 'Success',
  })
  .input(PutMobileDeviceAccessOverrideRequestSchema)
  .output(PutMobileDeviceAccessOverrideResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
