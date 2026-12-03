import { os } from '@orpc/server'
import { DescribeModelCardRequestSchema, DescribeModelCardResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeModelCard = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelCard',
    description:
      'Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card.',
    successDescription: 'Success',
  })
  .input(DescribeModelCardRequestSchema)
  .output(DescribeModelCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
