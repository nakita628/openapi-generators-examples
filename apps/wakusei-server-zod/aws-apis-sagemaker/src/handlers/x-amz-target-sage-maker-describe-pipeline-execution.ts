import { os } from '@orpc/server'
import {
  DescribePipelineExecutionRequestSchema,
  DescribePipelineExecutionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribePipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
    description: 'Describes the details of a pipeline execution.',
    successDescription: 'Success',
  })
  .input(DescribePipelineExecutionRequestSchema)
  .output(DescribePipelineExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
