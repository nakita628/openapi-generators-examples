import { os } from '@orpc/server'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Adds an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to an application. An input processor preprocesses records on the input stream before the application\'s SQL code executes. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.</p>',
    successDescription: 'Success',
  })
  .input(AddApplicationInputProcessingConfigurationRequestSchema)
  .output(AddApplicationInputProcessingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
