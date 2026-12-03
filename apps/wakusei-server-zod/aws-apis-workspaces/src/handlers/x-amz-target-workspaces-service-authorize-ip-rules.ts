import { os } from '@orpc/server'
import { AuthorizeIpRulesRequestSchema, AuthorizeIpRulesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceAuthorizeIpRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
    description:
      '<p>Adds one or more rules to the specified IP access control group.</p> <p>This action gives users permission to access their WorkSpaces from the CIDR address ranges specified in the rules.</p>',
    successDescription: 'Success',
  })
  .input(AuthorizeIpRulesRequestSchema)
  .output(AuthorizeIpRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
