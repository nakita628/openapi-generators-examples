import { os } from '@orpc/server'
import {
  DescribeDatasetExportJobRequestSchema,
  DescribeDatasetExportJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeDatasetExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob',
    description:
      'Describes the dataset export job created by <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>, including the export job status.',
    successDescription: 'Success',
  })
  .input(DescribeDatasetExportJobRequestSchema)
  .output(DescribeDatasetExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
