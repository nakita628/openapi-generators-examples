import { os } from '@orpc/server'
import {
  UpdatePipelineExecutionRequestSchema,
  UpdatePipelineExecutionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdatePipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdatePipelineExecution',
    description: 'Updates a pipeline execution.',
    successDescription: 'Success',
  })
  .input(UpdatePipelineExecutionRequestSchema)
  .output(UpdatePipelineExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
