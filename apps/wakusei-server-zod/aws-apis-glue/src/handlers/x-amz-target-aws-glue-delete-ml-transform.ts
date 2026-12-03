import { os } from '@orpc/server'
import { DeleteMLTransformRequestSchema, DeleteMLTransformResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteMLTransform = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteMLTransform',
    description:
      'Deletes an Glue machine learning transform. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue. If you no longer need a transform, you can delete it by calling <code>DeleteMLTransforms</code>. However, any Glue jobs that still reference the deleted transform will no longer succeed.',
    successDescription: 'Success',
  })
  .input(DeleteMLTransformRequestSchema)
  .output(DeleteMLTransformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
