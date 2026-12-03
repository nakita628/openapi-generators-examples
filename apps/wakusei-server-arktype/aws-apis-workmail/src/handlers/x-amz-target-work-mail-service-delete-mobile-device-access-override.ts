import { os } from '@orpc/server'
import {
  DeleteMobileDeviceAccessOverrideRequestSchema,
  DeleteMobileDeviceAccessOverrideResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverride = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
    description:
      '<p>Deletes the mobile device access override for the given WorkMail organization, user, and device.</p> <note> <p>Deleting already deleted and non-existing overrides does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteMobileDeviceAccessOverrideRequestSchema)
  .output(DeleteMobileDeviceAccessOverrideResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
