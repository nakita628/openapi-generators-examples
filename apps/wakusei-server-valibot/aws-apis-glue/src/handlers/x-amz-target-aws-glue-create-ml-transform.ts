import { os } from '@orpc/server'
import { CreateMLTransformRequestSchema, CreateMLTransformResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateMLTransform = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateMLTransform',
    description:
      '<p>Creates an Glue machine learning transform. This operation creates the transform and all the necessary parameters to train it.</p> <p>Call this operation as the first step in the process of using a machine learning transform (such as the <code>FindMatches</code> transform) for deduplicating data. You can provide an optional <code>Description</code>, in addition to the parameters that you want to use for your algorithm.</p> <p>You must also specify certain parameters for the tasks that Glue runs on your behalf as part of learning from your data and creating a high-quality machine learning transform. These parameters include <code>Role</code>, and optionally, <code>AllocatedCapacity</code>, <code>Timeout</code>, and <code>MaxRetries</code>. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-job.html">Jobs</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateMLTransformRequestSchema)
  .output(CreateMLTransformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
