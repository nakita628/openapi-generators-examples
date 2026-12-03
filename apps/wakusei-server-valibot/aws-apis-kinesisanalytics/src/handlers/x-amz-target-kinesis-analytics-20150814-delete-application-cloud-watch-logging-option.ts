import { os } from '@orpc/server'
import {
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes a CloudWatch log stream from an application. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteApplicationCloudWatchLoggingOptionRequestSchema)
  .output(DeleteApplicationCloudWatchLoggingOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
