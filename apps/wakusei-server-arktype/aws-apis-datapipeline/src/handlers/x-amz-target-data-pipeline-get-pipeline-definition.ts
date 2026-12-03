import { os } from '@orpc/server'
import { GetPipelineDefinitionInputSchema, GetPipelineDefinitionOutputSchema } from '../components'

export const postXAmzTargetDataPipelineGetPipelineDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.GetPipelineDefinition',
    description:
      'Gets the definition of the specified pipeline. You can call <code>GetPipelineDefinition</code> to retrieve the pipeline definition that you provided using <a>PutPipelineDefinition</a>.',
    successDescription: 'Success',
  })
  .input(GetPipelineDefinitionInputSchema)
  .output(GetPipelineDefinitionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
