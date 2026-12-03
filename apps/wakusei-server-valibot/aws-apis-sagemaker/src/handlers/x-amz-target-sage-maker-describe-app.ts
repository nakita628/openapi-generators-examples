import { os } from '@orpc/server'
import { DescribeAppRequestSchema, DescribeAppResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeApp',
    description: 'Describes the app.',
    successDescription: 'Success',
  })
  .input(DescribeAppRequestSchema)
  .output(DescribeAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
