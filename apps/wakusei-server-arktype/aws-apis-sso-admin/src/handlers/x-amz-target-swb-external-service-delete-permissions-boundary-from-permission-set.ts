import { os } from '@orpc/server'
import {
  DeletePermissionsBoundaryFromPermissionSetRequestSchema,
  DeletePermissionsBoundaryFromPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    description: 'Deletes the permissions boundary from a specified <a>PermissionSet</a>.',
    successDescription: 'Success',
  })
  .input(DeletePermissionsBoundaryFromPermissionSetRequestSchema)
  .output(DeletePermissionsBoundaryFromPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
