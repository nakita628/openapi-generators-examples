import { os } from '@orpc/server'
import { CreatePipelineInputSchema, CreatePipelineOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709CreatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.CreatePipeline',
    description:
      '<p>Creates a pipeline.</p> <note> <p>In the pipeline structure, you must include either <code>artifactStore</code> or <code>artifactStores</code> in your pipeline, but you cannot use both. If you create a cross-region action in your pipeline, you must use <code>artifactStores</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreatePipelineInputSchema)
  .output(CreatePipelineOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
