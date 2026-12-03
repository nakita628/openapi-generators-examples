import { os } from '@orpc/server'
import {
  PutInlinePolicyToPermissionSetRequestSchema,
  PutInlinePolicyToPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
    description:
      '<p>Attaches an inline policy to a permission set.</p> <note> <p>If the permission set is already referenced by one or more account assignments, you will need to call <code> <a>ProvisionPermissionSet</a> </code> after this action to apply the corresponding IAM policy updates to all assigned accounts.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutInlinePolicyToPermissionSetRequestSchema)
  .output(PutInlinePolicyToPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
