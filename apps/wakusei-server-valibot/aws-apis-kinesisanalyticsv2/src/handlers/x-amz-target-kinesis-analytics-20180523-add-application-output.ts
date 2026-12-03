import { os } from '@orpc/server'
import {
  AddApplicationOutputRequestSchema,
  AddApplicationOutputResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523AddApplicationOutput = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput',
    description:
      '<p>Adds an external destination to your SQL-based Kinesis Data Analytics application.</p> <p>If you want Kinesis Data Analytics to deliver data from an in-application stream within your application to an external destination (such as an Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), you add the relevant configuration to your application using this operation. You can configure one or more outputs for your application. Each output configuration maps an in-application stream and an external destination.</p> <p> You can use one of the output configurations to deliver data from your in-application error stream to an external destination so that you can analyze the errors. </p> <p> Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version.</p>',
    successDescription: 'Success',
  })
  .input(AddApplicationOutputRequestSchema)
  .output(AddApplicationOutputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
