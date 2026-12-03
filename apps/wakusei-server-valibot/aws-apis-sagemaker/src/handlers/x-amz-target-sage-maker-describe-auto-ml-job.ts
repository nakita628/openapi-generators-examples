import { os } from '@orpc/server'
import { DescribeAutoMLJobRequestSchema, DescribeAutoMLJobResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeAutoMLJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeAutoMLJob',
    description: 'Returns information about an Amazon SageMaker AutoML job.',
    successDescription: 'Success',
  })
  .input(DescribeAutoMLJobRequestSchema)
  .output(DescribeAutoMLJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
