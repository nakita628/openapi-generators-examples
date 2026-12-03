import { os } from '@orpc/server'
import {
  StartDataIngestionJobRequestSchema,
  StartDataIngestionJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob',
    description:
      'Starts a data ingestion job. Amazon Lookout for Equipment returns the job status. ',
    successDescription: 'Success',
  })
  .input(StartDataIngestionJobRequestSchema)
  .output(StartDataIngestionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
