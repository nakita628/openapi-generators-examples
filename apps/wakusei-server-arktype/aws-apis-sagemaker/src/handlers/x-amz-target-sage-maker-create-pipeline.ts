import { os } from '@orpc/server'
import { CreatePipelineRequestSchema, CreatePipelineResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreatePipeline',
    description: 'Creates a pipeline using a JSON pipeline definition.',
    successDescription: 'Success',
  })
  .input(CreatePipelineRequestSchema)
  .output(CreatePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
