import { os } from '@orpc/server'
import { GetPipelineExecutionInputSchema, GetPipelineExecutionOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709GetPipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution',
    description:
      'Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline.',
    successDescription: 'Success',
  })
  .input(GetPipelineExecutionInputSchema)
  .output(GetPipelineExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
