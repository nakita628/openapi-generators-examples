import { os } from '@orpc/server'
import { UpdateBucketRequestSchema, UpdateBucketResultSchema } from '../components'

export const postXAmzTargetLightsail20161128UpdateBucket = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateBucket',
    description:
      '<p>Updates an existing Amazon Lightsail bucket.</p> <p>Use this action to update the configuration of an existing bucket, such as versioning, public accessibility, and the Amazon Web Services accounts that can access the bucket.</p>',
    successDescription: 'Success',
  })
  .input(UpdateBucketRequestSchema)
  .output(UpdateBucketResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
