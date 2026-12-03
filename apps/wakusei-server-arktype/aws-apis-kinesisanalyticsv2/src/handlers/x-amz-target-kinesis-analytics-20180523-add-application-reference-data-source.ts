import { os } from '@orpc/server'
import {
  AddApplicationReferenceDataSourceRequestSchema,
  AddApplicationReferenceDataSourceResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource',
    description:
      '<p>Adds a reference data source to an existing SQL-based Kinesis Data Analytics application.</p> <p>Kinesis Data Analytics reads reference data (that is, an Amazon S3 object) and creates an in-application table within your application. In the request, you provide the source (S3 bucket name and object key name), name of the in-application table to create, and the necessary mapping information that describes how data in an Amazon S3 object maps to columns in the resulting in-application table.</p>',
    successDescription: 'Success',
  })
  .input(AddApplicationReferenceDataSourceRequestSchema)
  .output(AddApplicationReferenceDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
