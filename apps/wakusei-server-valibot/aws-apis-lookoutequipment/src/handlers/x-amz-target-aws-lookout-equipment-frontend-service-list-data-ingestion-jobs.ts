import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DatasetName: v.optional(
        v.intersect([
          DatasetNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the dataset being used for the data ingestion job. '),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          IngestionJobStatusSchema,
          v.pipe(v.any(), v.description('Indicates the status of the data ingestion job. ')),
        ]),
      ),
    }),
  )
  .output(ListDataIngestionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
