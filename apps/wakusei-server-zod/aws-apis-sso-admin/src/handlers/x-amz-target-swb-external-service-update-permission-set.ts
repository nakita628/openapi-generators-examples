import { os } from '@orpc/server'
import { UpdatePermissionSetRequestSchema, UpdatePermissionSetResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceUpdatePermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
    description: 'Updates an existing permission set.',
    successDescription: 'Success',
  })
  .input(UpdatePermissionSetRequestSchema)
  .output(UpdatePermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
