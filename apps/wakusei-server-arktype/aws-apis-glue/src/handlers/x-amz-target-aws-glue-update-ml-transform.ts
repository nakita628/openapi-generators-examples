import { os } from '@orpc/server'
import { UpdateMLTransformRequestSchema, UpdateMLTransformResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateMLTransform = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateMLTransform',
    description:
      '<p>Updates an existing machine learning transform. Call this operation to tune the algorithm parameters to achieve better results.</p> <p>After calling this operation, you can call the <code>StartMLEvaluationTaskRun</code> operation to assess how well your new parameters achieved your goals (such as improving the quality of your machine learning transform, or making it more cost-effective).</p>',
    successDescription: 'Success',
  })
  .input(UpdateMLTransformRequestSchema)
  .output(UpdateMLTransformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
