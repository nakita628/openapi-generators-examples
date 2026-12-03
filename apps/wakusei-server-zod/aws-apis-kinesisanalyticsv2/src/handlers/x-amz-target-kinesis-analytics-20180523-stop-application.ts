import { os } from '@orpc/server'
import { StopApplicationRequestSchema, StopApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523StopApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication',
    description:
      '<p>Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the <code>Force</code> parameter to <code>true</code>.</p> <p>You can use the <a>DescribeApplication</a> operation to find the application status. </p> <p>Kinesis Data Analytics takes a snapshot when the application is stopped, unless <code>Force</code> is set to <code>true</code>.</p>',
    successDescription: 'Success',
  })
  .input(StopApplicationRequestSchema)
  .output(StopApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
