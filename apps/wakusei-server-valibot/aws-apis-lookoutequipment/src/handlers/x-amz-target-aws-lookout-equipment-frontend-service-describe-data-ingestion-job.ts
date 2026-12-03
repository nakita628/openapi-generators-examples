import { os } from '@orpc/server'
import {
  DescribeDataIngestionJobRequestSchema,
  DescribeDataIngestionJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob',
    description:
      'Provides information on a specific data ingestion job such as creation time, dataset ARN, and status.',
    successDescription: 'Success',
  })
  .input(DescribeDataIngestionJobRequestSchema)
  .output(DescribeDataIngestionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
