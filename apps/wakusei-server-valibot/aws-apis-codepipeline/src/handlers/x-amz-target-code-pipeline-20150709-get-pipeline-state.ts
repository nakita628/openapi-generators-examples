import { os } from '@orpc/server'
import { GetPipelineStateInputSchema, GetPipelineStateOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709GetPipelineState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.GetPipelineState',
    description:
      '<p>Returns information about the state of a pipeline, including the stages and actions.</p> <note> <p>Values returned in the <code>revisionId</code> and <code>revisionUrl</code> fields indicate the source revision information, such as the commit ID, for the current state.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetPipelineStateInputSchema)
  .output(GetPipelineStateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
