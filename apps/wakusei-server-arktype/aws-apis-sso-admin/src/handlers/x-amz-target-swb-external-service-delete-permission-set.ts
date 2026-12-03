import { os } from '@orpc/server'
import { DeletePermissionSetRequestSchema, DeletePermissionSetResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceDeletePermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DeletePermissionSet',
    description: 'Deletes the specified permission set.',
    successDescription: 'Success',
  })
  .input(DeletePermissionSetRequestSchema)
  .output(DeletePermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
