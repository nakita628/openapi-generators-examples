import { os } from '@orpc/server'
import {
  AttachManagedPolicyToPermissionSetRequestSchema,
  AttachManagedPolicyToPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    description:
      '<p>Attaches an AWS managed policy ARN to a permission set.</p> <note> <p>If the permission set is already referenced by one or more account assignments, you will need to call <code> <a>ProvisionPermissionSet</a> </code> after this operation. Calling <code>ProvisionPermissionSet</code> applies the corresponding IAM policy updates to all assigned accounts.</p> </note>',
    successDescription: 'Success',
  })
  .input(AttachManagedPolicyToPermissionSetRequestSchema)
  .output(AttachManagedPolicyToPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
