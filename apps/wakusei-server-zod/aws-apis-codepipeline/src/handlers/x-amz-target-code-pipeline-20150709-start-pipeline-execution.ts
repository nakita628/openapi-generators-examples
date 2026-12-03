import { os } from '@orpc/server'
import {
  StartPipelineExecutionInputSchema,
  StartPipelineExecutionOutputSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709StartPipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution',
    description:
      'Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline.',
    successDescription: 'Success',
  })
  .input(StartPipelineExecutionInputSchema)
  .output(StartPipelineExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
