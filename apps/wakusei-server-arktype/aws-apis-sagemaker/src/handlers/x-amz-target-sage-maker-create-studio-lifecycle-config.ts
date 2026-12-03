import { os } from '@orpc/server'
import {
  CreateStudioLifecycleConfigRequestSchema,
  CreateStudioLifecycleConfigResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateStudioLifecycleConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
    description: 'Creates a new Studio Lifecycle Configuration.',
    successDescription: 'Success',
  })
  .input(CreateStudioLifecycleConfigRequestSchema)
  .output(CreateStudioLifecycleConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
