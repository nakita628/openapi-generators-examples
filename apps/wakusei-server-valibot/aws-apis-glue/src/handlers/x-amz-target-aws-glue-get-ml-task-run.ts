import { os } from '@orpc/server'
import { GetMLTaskRunRequestSchema, GetMLTaskRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetMLTaskRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetMLTaskRun',
    description:
      "Gets details for a specific task run on a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can check the stats of any task run by calling <code>GetMLTaskRun</code> with the <code>TaskRunID</code> and its parent transform's <code>TransformID</code>.",
    successDescription: 'Success',
  })
  .input(GetMLTaskRunRequestSchema)
  .output(GetMLTaskRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
