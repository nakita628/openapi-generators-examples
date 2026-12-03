import { os } from '@orpc/server'
import {
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource',
    description:
      "<p>Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration.</p> <p>If the application is running, Kinesis Data Analytics immediately removes the in-application table that you created using the <a>AddApplicationReferenceDataSource</a> operation. </p>",
    successDescription: 'Success',
  })
  .input(DeleteApplicationReferenceDataSourceRequestSchema)
  .output(DeleteApplicationReferenceDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
