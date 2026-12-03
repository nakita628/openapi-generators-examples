import { os } from '@orpc/server'
import {
  ValidatePipelineDefinitionInputSchema,
  ValidatePipelineDefinitionOutputSchema,
} from '../components'

export const postXAmzTargetDataPipelineValidatePipelineDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
    description:
      'Validates the specified pipeline definition to ensure that it is well formed and can be run without error.',
    successDescription: 'Success',
  })
  .input(ValidatePipelineDefinitionInputSchema)
  .output(ValidatePipelineDefinitionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
