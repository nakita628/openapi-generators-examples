import { os } from '@orpc/server'
import { GetAdminScopeRequestSchema, GetAdminScopeResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetAdminScope = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
    description:
      "Returns information about the specified account's administrative scope. The admistrative scope defines the resources that an Firewall Manager administrator can manage.",
    successDescription: 'Success',
  })
  .input(GetAdminScopeRequestSchema)
  .output(GetAdminScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
