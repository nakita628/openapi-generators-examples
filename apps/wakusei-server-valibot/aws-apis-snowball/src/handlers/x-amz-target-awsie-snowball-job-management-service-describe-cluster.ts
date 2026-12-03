import { os } from '@orpc/server'
import { DescribeClusterRequestSchema, DescribeClusterResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
    description:
      'Returns information about a specific cluster including shipping information, cluster status, and other important metadata.',
    successDescription: 'Success',
  })
  .input(DescribeClusterRequestSchema)
  .output(DescribeClusterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
