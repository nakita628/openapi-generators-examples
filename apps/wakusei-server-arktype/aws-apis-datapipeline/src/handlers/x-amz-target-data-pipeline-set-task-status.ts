import { os } from '@orpc/server'
import { SetTaskStatusInputSchema, SetTaskStatusOutputSchema } from '../components'

export const postXAmzTargetDataPipelineSetTaskStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.SetTaskStatus',
    description:
      'Task runners call <code>SetTaskStatus</code> to notify AWS Data Pipeline that a task is completed and provide information about the final status. A task runner makes this call regardless of whether the task was sucessful. A task runner does not need to call <code>SetTaskStatus</code> for tasks that are canceled by the web service during a call to <a>ReportTaskProgress</a>.',
    successDescription: 'Success',
  })
  .input(SetTaskStatusInputSchema)
  .output(SetTaskStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
