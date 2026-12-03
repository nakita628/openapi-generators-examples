import { os } from '@orpc/server'
import {
  DeleteMobileDeviceAccessRuleRequestSchema,
  DeleteMobileDeviceAccessRuleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
    description:
      '<p>Deletes a mobile device access rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteMobileDeviceAccessRuleRequestSchema)
  .output(DeleteMobileDeviceAccessRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
