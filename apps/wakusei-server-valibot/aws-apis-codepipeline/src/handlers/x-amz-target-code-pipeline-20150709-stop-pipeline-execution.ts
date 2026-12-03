import { os } from '@orpc/server'
import { StopPipelineExecutionInputSchema, StopPipelineExecutionOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709StopPipelineExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution',
    description:
      'Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a <code>Stopping</code> state. After all in-progress actions are completed or abandoned, the pipeline execution is in a <code>Stopped</code> state.',
    successDescription: 'Success',
  })
  .input(StopPipelineExecutionInputSchema)
  .output(StopPipelineExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
