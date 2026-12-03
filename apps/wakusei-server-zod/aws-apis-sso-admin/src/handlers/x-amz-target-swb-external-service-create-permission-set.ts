import { os } from '@orpc/server'
import { CreatePermissionSetRequestSchema, CreatePermissionSetResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceCreatePermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.CreatePermissionSet',
    description:
      '<p>Creates a permission set within a specified IAM Identity Center instance.</p> <note> <p>To grant users and groups access to AWS account resources, use <code> <a>CreateAccountAssignment</a> </code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreatePermissionSetRequestSchema)
  .output(CreatePermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
