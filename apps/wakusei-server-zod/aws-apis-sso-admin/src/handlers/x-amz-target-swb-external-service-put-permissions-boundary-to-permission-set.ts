import { os } from '@orpc/server'
import {
  PutPermissionsBoundaryToPermissionSetRequestSchema,
  PutPermissionsBoundaryToPermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    description:
      'Attaches an AWS managed or customer managed policy to the specified <a>PermissionSet</a> as a permissions boundary.',
    successDescription: 'Success',
  })
  .input(PutPermissionsBoundaryToPermissionSetRequestSchema)
  .output(PutPermissionsBoundaryToPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
