import { os } from '@orpc/server'
import { RevokeIpRulesRequestSchema, RevokeIpRulesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceRevokeIpRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.RevokeIpRules',
    description: 'Removes one or more rules from the specified IP access control group.',
    successDescription: 'Success',
  })
  .input(RevokeIpRulesRequestSchema)
  .output(RevokeIpRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
