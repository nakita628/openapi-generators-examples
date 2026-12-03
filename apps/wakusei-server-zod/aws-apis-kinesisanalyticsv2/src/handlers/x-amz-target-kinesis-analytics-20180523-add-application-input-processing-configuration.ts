import { os } from '@orpc/server'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
    description:
      'Adds an <a>InputProcessingConfiguration</a> to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application\'s SQL code executes. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
    successDescription: 'Success',
  })
  .input(AddApplicationInputProcessingConfigurationRequestSchema)
  .output(AddApplicationInputProcessingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
