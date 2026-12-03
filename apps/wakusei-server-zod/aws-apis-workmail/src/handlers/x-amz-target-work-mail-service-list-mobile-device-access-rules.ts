import { os } from '@orpc/server'
import {
  ListMobileDeviceAccessRulesRequestSchema,
  ListMobileDeviceAccessRulesResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListMobileDeviceAccessRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
    description: 'Lists the mobile device access rules for the specified WorkMail organization.',
    successDescription: 'Success',
  })
  .input(ListMobileDeviceAccessRulesRequestSchema)
  .output(ListMobileDeviceAccessRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
