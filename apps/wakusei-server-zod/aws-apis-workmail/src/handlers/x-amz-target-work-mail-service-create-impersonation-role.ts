import { os } from '@orpc/server'
import {
  CreateImpersonationRoleRequestSchema,
  CreateImpersonationRoleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceCreateImpersonationRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateImpersonationRole',
    description:
      '<p>Creates an impersonation role for the given WorkMail organization.</p> <p> <i>Idempotency</i> ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries also complete successfully without performing any further actions.</p>',
    successDescription: 'Success',
  })
  .input(CreateImpersonationRoleRequestSchema)
  .output(CreateImpersonationRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
