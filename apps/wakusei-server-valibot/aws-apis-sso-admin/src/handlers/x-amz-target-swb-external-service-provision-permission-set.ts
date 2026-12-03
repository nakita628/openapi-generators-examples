import { os } from '@orpc/server'
import {
  ProvisionPermissionSetRequestSchema,
  ProvisionPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceProvisionPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
    description:
      'The process by which a specified permission set is provisioned to the specified target.',
    successDescription: 'Success',
  })
  .input(ProvisionPermissionSetRequestSchema)
  .output(ProvisionPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
