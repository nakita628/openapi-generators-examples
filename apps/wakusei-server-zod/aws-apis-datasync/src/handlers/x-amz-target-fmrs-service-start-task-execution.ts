import { os } from '@orpc/server'
import { StartTaskExecutionRequestSchema, StartTaskExecutionResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceStartTaskExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.StartTaskExecution',
    description:
      '<p>Starts an DataSync task. For each task, you can only run one task execution at a time.</p> <p>There are several phases to a task execution. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/working-with-task-executions.html#understand-task-execution-statuses">Task execution statuses</a>.</p>',
    successDescription: 'Success',
  })
  .input(StartTaskExecutionRequestSchema)
  .output(StartTaskExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
