import { os } from '@orpc/server'
import { RetryStageExecutionInputSchema, RetryStageExecutionOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709RetryStageExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.RetryStageExecution',
    description:
      'Resumes the pipeline execution by retrying the last failed actions in a stage. You can retry a stage immediately if any of the actions in the stage fail. When you retry, all actions that are still in progress continue working, and failed actions are triggered again.',
    successDescription: 'Success',
  })
  .input(RetryStageExecutionInputSchema)
  .output(RetryStageExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
