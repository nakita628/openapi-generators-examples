import { os } from '@orpc/server'
import {
  StartMLEvaluationTaskRunRequestSchema,
  StartMLEvaluationTaskRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueStartMLEvaluationTaskRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun',
    description:
      '<p>Starts a task to estimate the quality of the transform. </p> <p>When you provide label sets as examples of truth, Glue machine learning uses some of those examples to learn from them. The rest of the labels are used as a test to estimate quality.</p> <p>Returns a unique identifier for the run. You can call <code>GetMLTaskRun</code> to get more information about the stats of the <code>EvaluationTaskRun</code>.</p>',
    successDescription: 'Success',
  })
  .input(StartMLEvaluationTaskRunRequestSchema)
  .output(StartMLEvaluationTaskRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
