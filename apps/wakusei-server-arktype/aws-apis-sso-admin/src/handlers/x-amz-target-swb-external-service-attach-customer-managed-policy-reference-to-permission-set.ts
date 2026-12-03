import { os } from '@orpc/server'
import {
  AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
      description:
        'Attaches the specified customer managed policy to the specified <a>PermissionSet</a>.',
      successDescription: 'Success',
    })
    .input(AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema)
    .output(AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
