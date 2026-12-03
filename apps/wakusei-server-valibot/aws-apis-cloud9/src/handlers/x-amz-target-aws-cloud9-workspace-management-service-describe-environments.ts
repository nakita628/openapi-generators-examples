import { os } from '@orpc/server'
import { DescribeEnvironmentsRequestSchema, DescribeEnvironmentsResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    description: 'Gets information about Cloud9 development environments.',
    successDescription: 'Success',
  })
  .input(DescribeEnvironmentsRequestSchema)
  .output(DescribeEnvironmentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
