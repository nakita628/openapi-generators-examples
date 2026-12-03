import { os } from '@orpc/server'
import { UpdatePipelineInputSchema, UpdatePipelineOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709UpdatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.UpdatePipeline',
    description:
      'Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and <code>UpdatePipeline</code> to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1.',
    successDescription: 'Success',
  })
  .input(UpdatePipelineInputSchema)
  .output(UpdatePipelineOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
