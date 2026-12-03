import { os } from '@orpc/server'
import {
  DescribeDatasetImportJobRequestSchema,
  DescribeDatasetImportJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeDatasetImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob',
    description:
      'Describes the dataset import job created by <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>, including the import job status.',
    successDescription: 'Success',
  })
  .input(DescribeDatasetImportJobRequestSchema)
  .output(DescribeDatasetImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
