import { os } from '@orpc/server'
import {
  DescribePermissionSetProvisioningStatusRequestSchema,
  DescribePermissionSetProvisioningStatusResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    description: 'Describes the status for the given permission set provisioning request.',
    successDescription: 'Success',
  })
  .input(DescribePermissionSetProvisioningStatusRequestSchema)
  .output(DescribePermissionSetProvisioningStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
