import { os } from '@orpc/server'
import {
  PutAccessControlRuleRequestSchema,
  PutAccessControlRuleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServicePutAccessControlRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.PutAccessControlRule',
    description:
      'Adds a new access control rule for the specified organization. The rule allows or denies access to the organization for the specified IPv4 addresses, access protocol actions, user IDs and impersonation IDs. Adding a new rule with the same name as an existing rule replaces the older rule.',
    successDescription: 'Success',
  })
  .input(PutAccessControlRuleRequestSchema)
  .output(PutAccessControlRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
