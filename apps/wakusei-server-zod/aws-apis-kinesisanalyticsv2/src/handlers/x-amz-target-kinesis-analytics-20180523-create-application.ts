import { os } from '@orpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523CreateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication',
    description:
      'Creates a Kinesis Data Analytics application. For information about creating a Kinesis Data Analytics application, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/getting-started.html">Creating an Application</a>.',
    successDescription: 'Success',
  })
  .input(CreateApplicationRequestSchema)
  .output(CreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
