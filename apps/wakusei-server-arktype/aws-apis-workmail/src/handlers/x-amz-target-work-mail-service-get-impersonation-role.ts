import { os } from '@orpc/server'
import {
  GetImpersonationRoleRequestSchema,
  GetImpersonationRoleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceGetImpersonationRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
    description: 'Gets the impersonation role details for the given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(GetImpersonationRoleRequestSchema)
  .output(GetImpersonationRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
