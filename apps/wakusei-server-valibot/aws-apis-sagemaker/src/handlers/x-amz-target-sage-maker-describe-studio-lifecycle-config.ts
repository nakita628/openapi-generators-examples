import { os } from '@orpc/server'
import {
  DescribeStudioLifecycleConfigRequestSchema,
  DescribeStudioLifecycleConfigResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeStudioLifecycleConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
    description: 'Describes the Studio Lifecycle Configuration.',
    successDescription: 'Success',
  })
  .input(DescribeStudioLifecycleConfigRequestSchema)
  .output(DescribeStudioLifecycleConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
