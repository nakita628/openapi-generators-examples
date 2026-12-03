import { os } from '@orpc/server'
import {
  GetInlinePolicyForPermissionSetRequestSchema,
  GetInlinePolicyForPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
    description: 'Obtains the inline policy assigned to the permission set.',
    successDescription: 'Success',
  })
  .input(GetInlinePolicyForPermissionSetRequestSchema)
  .output(GetInlinePolicyForPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
