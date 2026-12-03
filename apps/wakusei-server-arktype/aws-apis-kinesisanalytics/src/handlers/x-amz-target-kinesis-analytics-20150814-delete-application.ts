import { os } from '@orpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20150814DeleteApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication',
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Deletes the specified application. Amazon Kinesis Analytics halts application execution and deletes the application, including any application artifacts (such as in-application streams, reference table, and application code).</p> <p>This operation requires permissions to perform the <code>kinesisanalytics:DeleteApplication</code> action.</p>',
    successDescription: 'Success',
  })
  .input(DeleteApplicationRequestSchema)
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
