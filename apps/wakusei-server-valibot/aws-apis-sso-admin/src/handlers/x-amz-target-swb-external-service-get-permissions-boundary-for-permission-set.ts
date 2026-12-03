import { os } from '@orpc/server'
import {
  GetPermissionsBoundaryForPermissionSetRequestSchema,
  GetPermissionsBoundaryForPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    description: 'Obtains the permissions boundary for a specified <a>PermissionSet</a>.',
    successDescription: 'Success',
  })
  .input(GetPermissionsBoundaryForPermissionSetRequestSchema)
  .output(GetPermissionsBoundaryForPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
