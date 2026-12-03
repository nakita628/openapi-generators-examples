import { os } from '@orpc/server'
import { DeleteBucketRequestSchema, DeleteBucketResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteBucket = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteBucket',
    description:
      '<p>Deletes a Amazon Lightsail bucket.</p> <note> <p>When you delete your bucket, the bucket name is released and can be reused for a new bucket in your account or another Amazon Web Services account.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteBucketRequestSchema)
  .output(DeleteBucketResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
