import { os } from '@orpc/server'
import {
  DescribePipelineDefinitionForExecutionRequestSchema,
  DescribePipelineDefinitionForExecutionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribePipelineDefinitionForExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
    description: "Describes the details of an execution's pipeline definition.",
    successDescription: 'Success',
  })
  .input(DescribePipelineDefinitionForExecutionRequestSchema)
  .output(DescribePipelineDefinitionForExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
