import { os } from '@orpc/server'
import { GetMLTransformRequestSchema, GetMLTransformResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetMLTransform = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetMLTransform',
    description:
      'Gets an Glue machine learning transform artifact and all its corresponding metadata. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. You can retrieve their metadata by calling <code>GetMLTransform</code>.',
    successDescription: 'Success',
  })
  .input(GetMLTransformRequestSchema)
  .output(GetMLTransformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
