import { os } from '@orpc/server'
import { GetBucketAccessKeysRequestSchema, GetBucketAccessKeysResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetBucketAccessKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys',
    description:
      '<p>Returns the existing access key IDs for the specified Amazon Lightsail bucket.</p> <important> <p>This action does not return the secret access key value of an access key. You can get a secret access key only when you create it from the response of the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If you lose the secret access key, you must create a new access key.</p> </important>',
    successDescription: 'Success',
  })
  .input(GetBucketAccessKeysRequestSchema)
  .output(GetBucketAccessKeysResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
