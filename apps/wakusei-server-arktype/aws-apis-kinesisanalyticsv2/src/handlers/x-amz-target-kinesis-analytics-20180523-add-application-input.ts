import { os } from '@orpc/server'
import { AddApplicationInputRequestSchema, AddApplicationInputResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523AddApplicationInput = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput',
    description:
      '<p> Adds a streaming source to your SQL-based Kinesis Data Analytics application. </p> <p>You can add a streaming source when you create an application, or you can use this operation to add a streaming source after you create an application. For more information, see <a>CreateApplication</a>.</p> <p>Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version. </p>',
    successDescription: 'Success',
  })
  .input(AddApplicationInputRequestSchema)
  .output(AddApplicationInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
