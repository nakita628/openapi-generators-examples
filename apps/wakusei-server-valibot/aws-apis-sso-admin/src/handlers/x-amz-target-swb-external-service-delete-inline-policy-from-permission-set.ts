import { os } from '@orpc/server'
import {
  DeleteInlinePolicyFromPermissionSetRequestSchema,
  DeleteInlinePolicyFromPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    description: 'Deletes the inline policy from a specified permission set.',
    successDescription: 'Success',
  })
  .input(DeleteInlinePolicyFromPermissionSetRequestSchema)
  .output(DeleteInlinePolicyFromPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
