import { os } from '@orpc/server'
import {
  UpdateImpersonationRoleRequestSchema,
  UpdateImpersonationRoleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceUpdateImpersonationRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
    description: 'Updates an impersonation role for the given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(UpdateImpersonationRoleRequestSchema)
  .output(UpdateImpersonationRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
