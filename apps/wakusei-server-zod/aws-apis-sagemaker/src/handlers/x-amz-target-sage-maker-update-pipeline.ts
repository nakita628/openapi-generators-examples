import { os } from '@orpc/server'
import { UpdatePipelineRequestSchema, UpdatePipelineResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdatePipeline',
    description: 'Updates a pipeline.',
    successDescription: 'Success',
  })
  .input(UpdatePipelineRequestSchema)
  .output(UpdatePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
