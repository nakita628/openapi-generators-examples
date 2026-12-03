import { os } from '@orpc/server'
import {
  StartPipelineExecutionRequestSchema,
  StartPipelineExecutionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerStartPipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StartPipelineExecution',
    description: 'Starts a pipeline execution.',
    successDescription: 'Success',
  })
  .input(StartPipelineExecutionRequestSchema)
  .output(StartPipelineExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
