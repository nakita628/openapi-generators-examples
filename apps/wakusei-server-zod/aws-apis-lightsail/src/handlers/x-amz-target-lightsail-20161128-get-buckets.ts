import { os } from '@orpc/server'
import { GetBucketsRequestSchema, GetBucketsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetBuckets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetBuckets',
    description:
      '<p>Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets.</p> <p>For more information about buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/buckets-in-amazon-lightsail">Buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetBucketsRequestSchema)
  .output(GetBucketsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
