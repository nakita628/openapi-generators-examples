import { os } from '@orpc/server'
import {
  DescribeEdgePackagingJobRequestSchema,
  DescribeEdgePackagingJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeEdgePackagingJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
    description: 'A description of edge packaging jobs.',
    successDescription: 'Success',
  })
  .input(DescribeEdgePackagingJobRequestSchema)
  .output(DescribeEdgePackagingJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
