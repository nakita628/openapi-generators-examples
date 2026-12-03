import { os } from '@orpc/server'
import {
  AssumeImpersonationRoleRequestSchema,
  AssumeImpersonationRoleResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceAssumeImpersonationRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
    description:
      'Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls.',
    successDescription: 'Success',
  })
  .input(AssumeImpersonationRoleRequestSchema)
  .output(AssumeImpersonationRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
