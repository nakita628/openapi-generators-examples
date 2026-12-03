import { os } from '@orpc/server'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523DescribeApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication',
    description:
      '<p>Returns information about a specific Kinesis Data Analytics application.</p> <p>If you want to retrieve a list of all applications in your account, use the <a>ListApplications</a> operation.</p>',
    successDescription: 'Success',
  })
  .input(DescribeApplicationRequestSchema)
  .output(DescribeApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
