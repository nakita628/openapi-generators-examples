import { os } from '@orpc/server'
import { CreateAppRequestSchema, CreateAppResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateApp',
    description:
      'Creates a running app for the specified UserProfile. This operation is automatically invoked by Amazon SageMaker Studio upon access to the associated Domain, and when new kernel configurations are selected by the user. A user may have multiple Apps active simultaneously.',
    successDescription: 'Success',
  })
  .input(CreateAppRequestSchema)
  .output(CreateAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
