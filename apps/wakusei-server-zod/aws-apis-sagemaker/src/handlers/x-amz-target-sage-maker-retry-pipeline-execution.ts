import { os } from '@orpc/server'
import {
  RetryPipelineExecutionRequestSchema,
  RetryPipelineExecutionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerRetryPipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
    description: 'Retry the execution of the pipeline.',
    successDescription: 'Success',
  })
  .input(RetryPipelineExecutionRequestSchema)
  .output(RetryPipelineExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
