import { os } from '@orpc/server'
import { StartApplicationRequestSchema, StartApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523StartApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication',
    description:
      'Starts the specified Kinesis Data Analytics application. After creating an application, you must exclusively call this operation to start your application.',
    successDescription: 'Success',
  })
  .input(StartApplicationRequestSchema)
  .output(StartApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
