import { os } from '@orpc/server'
import { GetPipelineInputSchema, GetPipelineOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709GetPipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.GetPipeline',
    description:
      'Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with <a>UpdatePipeline</a>.',
    successDescription: 'Success',
  })
  .input(GetPipelineInputSchema)
  .output(GetPipelineOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
