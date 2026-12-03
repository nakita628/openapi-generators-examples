import { os } from '@orpc/server'
import {
  DetachManagedPolicyFromPermissionSetRequestSchema,
  DetachManagedPolicyFromPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    description: 'Detaches the attached AWS managed policy ARN from the specified permission set.',
    successDescription: 'Success',
  })
  .input(DetachManagedPolicyFromPermissionSetRequestSchema)
  .output(DetachManagedPolicyFromPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
