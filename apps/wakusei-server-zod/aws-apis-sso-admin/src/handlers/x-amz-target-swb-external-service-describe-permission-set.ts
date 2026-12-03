import { os } from '@orpc/server'
import {
  DescribePermissionSetRequestSchema,
  DescribePermissionSetResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDescribePermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DescribePermissionSet',
    description: 'Gets the details of the permission set.',
    successDescription: 'Success',
  })
  .input(DescribePermissionSetRequestSchema)
  .output(DescribePermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
