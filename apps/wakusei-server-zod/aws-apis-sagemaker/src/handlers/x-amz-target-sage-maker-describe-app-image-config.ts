import { os } from '@orpc/server'
import {
  DescribeAppImageConfigRequestSchema,
  DescribeAppImageConfigResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeAppImageConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
    description: 'Describes an AppImageConfig.',
    successDescription: 'Success',
  })
  .input(DescribeAppImageConfigRequestSchema)
  .output(DescribeAppImageConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
