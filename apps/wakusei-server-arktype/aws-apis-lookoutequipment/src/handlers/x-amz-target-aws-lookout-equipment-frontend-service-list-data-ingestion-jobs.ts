import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DatasetNameSchema,
  IngestionJobStatusSchema,
  ListDataIngestionJobsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs',
    description:
      'Provides a list of all data ingestion jobs, including dataset name and ARN, S3 location of the input data, status, and so on. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'DatasetName?': type(DatasetNameSchema).and(
        type('unknown').describe('The name of the dataset being used for the data ingestion job. '),
      ),
      'Status?': type(IngestionJobStatusSchema).and(
        type('unknown').describe('Indicates the status of the data ingestion job. '),
      ),
    }),
  )
  .output(ListDataIngestionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
