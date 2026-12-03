import { os } from '@orpc/server'
import { CancelTaskExecutionRequestSchema, CancelTaskExecutionResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCancelTaskExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CancelTaskExecution',
    description:
      "<p>Stops an DataSync task execution that's in progress. The transfer of some files are abruptly interrupted. File contents that're transferred to the destination might be incomplete or inconsistent with the source files.</p> <p>However, if you start a new task execution using the same task and allow it to finish, file content on the destination will be complete and consistent. This applies to other unexpected failures that interrupt a task execution. In all of these cases, DataSync successfully completes the transfer when you start the next task execution.</p>",
    successDescription: 'Success',
  })
  .input(CancelTaskExecutionRequestSchema)
  .output(CancelTaskExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
