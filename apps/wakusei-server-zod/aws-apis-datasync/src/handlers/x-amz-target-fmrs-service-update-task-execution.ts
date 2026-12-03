import { os } from '@orpc/server'
import { UpdateTaskExecutionRequestSchema, UpdateTaskExecutionResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUpdateTaskExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateTaskExecution',
    description:
      '<p>Updates execution of a task.</p> <p>You can modify bandwidth throttling for a task execution that is running or queued. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/working-with-task-executions.html#adjust-bandwidth-throttling">Adjusting Bandwidth Throttling for a Task Execution</a>.</p> <note> <p>The only <code>Option</code> that can be modified by <code>UpdateTaskExecution</code> is <code> <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Options.html#DataSync-Type-Options-BytesPerSecond">BytesPerSecond</a> </code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateTaskExecutionRequestSchema)
  .output(UpdateTaskExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
