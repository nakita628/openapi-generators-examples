import { os } from '@orpc/server'
import { DescribeJobRequestSchema, DescribeJobResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
    description:
      'Returns information about a specific job including shipping information, job status, and other important metadata. ',
    successDescription: 'Success',
  })
  .input(DescribeJobRequestSchema)
  .output(DescribeJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
