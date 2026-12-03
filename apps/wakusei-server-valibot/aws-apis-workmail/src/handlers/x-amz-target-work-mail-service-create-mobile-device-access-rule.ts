import { os } from '@orpc/server'
import {
  CreateMobileDeviceAccessRuleRequestSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
    description: 'Creates a new mobile device access rule for the specified WorkMail organization.',
    successDescription: 'Success',
  })
  .input(CreateMobileDeviceAccessRuleRequestSchema)
  .output(CreateMobileDeviceAccessRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
