import { os } from '@orpc/server'
import {
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutput = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationOutput',
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes output destination configuration from your application configuration. Amazon Kinesis Analytics will no longer write data from the corresponding in-application stream to the external output destination.</p> <p>This operation requires permissions to perform the <code>kinesisanalytics:DeleteApplicationOutput</code> action.</p>',
    successDescription: 'Success',
  })
  .input(DeleteApplicationOutputRequestSchema)
  .output(DeleteApplicationOutputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
