import { os } from '@orpc/server'
import { ListApplicationsRequestSchema, ListApplicationsResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523ListApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications',
    description:
      '<p>Returns a list of Kinesis Data Analytics applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. </p> <p>If you want detailed information about a specific application, use <a>DescribeApplication</a>.</p>',
    successDescription: 'Success',
  })
  .input(ListApplicationsRequestSchema)
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
