import { os } from '@orpc/server'
import {
  DeleteImpersonationRoleRequestSchema,
  DeleteImpersonationRoleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteImpersonationRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
    description: 'Deletes an impersonation role for the given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(DeleteImpersonationRoleRequestSchema)
  .output(DeleteImpersonationRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
