import { os } from '@orpc/server'
import {
  ListAccessControlRulesRequestSchema,
  ListAccessControlRulesResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListAccessControlRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
    description: 'Lists the access control rules for the specified organization.',
    successDescription: 'Success',
  })
  .input(ListAccessControlRulesRequestSchema)
  .output(ListAccessControlRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
