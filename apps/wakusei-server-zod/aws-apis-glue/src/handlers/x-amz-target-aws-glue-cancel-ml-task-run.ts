import { os } from '@orpc/server'
import { CancelMLTaskRunRequestSchema, CancelMLTaskRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCancelMLTaskRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CancelMLTaskRun',
    description:
      "Cancels (stops) a task run. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can cancel a machine learning task run at any time by calling <code>CancelMLTaskRun</code> with a task run's parent transform's <code>TransformID</code> and the task run's <code>TaskRunId</code>. ",
    successDescription: 'Success',
  })
  .input(CancelMLTaskRunRequestSchema)
  .output(CancelMLTaskRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
