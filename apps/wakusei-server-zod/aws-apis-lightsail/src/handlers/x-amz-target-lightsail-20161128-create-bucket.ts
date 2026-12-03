import { os } from '@orpc/server'
import { CreateBucketRequestSchema, CreateBucketResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateBucket = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateBucket',
    description:
      '<p>Creates an Amazon Lightsail bucket.</p> <p>A bucket is a cloud storage resource available in the Lightsail object storage service. Use buckets to store objects such as data and its descriptive metadata. For more information about buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/buckets-in-amazon-lightsail">Buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateBucketRequestSchema)
  .output(CreateBucketResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
