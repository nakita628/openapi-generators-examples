import { os } from '@orpc/server'
import {
  DescribeTransformJobRequestSchema,
  DescribeTransformJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeTransformJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeTransformJob',
    description: 'Returns information about a transform job.',
    successDescription: 'Success',
  })
  .input(DescribeTransformJobRequestSchema)
  .output(DescribeTransformJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
