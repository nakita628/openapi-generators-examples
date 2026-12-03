import { os } from '@orpc/server'
import {
  DescribeProcessingJobRequestSchema,
  DescribeProcessingJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeProcessingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
    description: 'Returns a description of a processing job.',
    successDescription: 'Success',
  })
  .input(DescribeProcessingJobRequestSchema)
  .output(DescribeProcessingJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
