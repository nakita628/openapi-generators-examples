import { os } from '@orpc/server'
import {
  DescribeEnvironmentStatusRequestSchema,
  DescribeEnvironmentStatusResultSchema,
} from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    description: 'Gets status information for an Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(DescribeEnvironmentStatusRequestSchema)
  .output(DescribeEnvironmentStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
