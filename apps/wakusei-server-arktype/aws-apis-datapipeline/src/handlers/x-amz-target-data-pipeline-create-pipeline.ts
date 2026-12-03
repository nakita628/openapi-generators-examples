import { os } from '@orpc/server'
import { CreatePipelineInputSchema, CreatePipelineOutputSchema } from '../components'

export const postXAmzTargetDataPipelineCreatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.CreatePipeline',
    description:
      'Creates a new, empty pipeline. Use <a>PutPipelineDefinition</a> to populate the pipeline.',
    successDescription: 'Success',
  })
  .input(CreatePipelineInputSchema)
  .output(CreatePipelineOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
