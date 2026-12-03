import { os } from '@orpc/server'
import {
  UpdateMobileDeviceAccessRuleRequestSchema,
  UpdateMobileDeviceAccessRuleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
    description: 'Updates a mobile device access rule for the specified WorkMail organization.',
    successDescription: 'Success',
  })
  .input(UpdateMobileDeviceAccessRuleRequestSchema)
  .output(UpdateMobileDeviceAccessRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
