import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DatasetName: z
        .intersection(
          DatasetNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the dataset being used for the data ingestion job. ',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          IngestionJobStatusSchema,
          z.any().meta({ description: 'Indicates the status of the data ingestion job. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDataIngestionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
