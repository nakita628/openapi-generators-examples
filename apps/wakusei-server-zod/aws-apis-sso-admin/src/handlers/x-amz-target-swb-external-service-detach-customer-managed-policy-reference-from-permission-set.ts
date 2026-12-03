import { os } from '@orpc/server'
import {
  DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
      description:
        'Detaches the specified customer managed policy from the specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
    .input(DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema)
    .output(DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
