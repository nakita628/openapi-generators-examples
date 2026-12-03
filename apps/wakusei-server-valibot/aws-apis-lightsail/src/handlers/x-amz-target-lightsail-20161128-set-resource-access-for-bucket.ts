import { os } from '@orpc/server'
import {
  SetResourceAccessForBucketRequestSchema,
  SetResourceAccessForBucketResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128SetResourceAccessForBucket = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket',
    description:
      '<p>Sets the Amazon Lightsail resources that can access the specified Lightsail bucket.</p> <p>Lightsail buckets currently support setting access for Lightsail instances in the same Amazon Web Services Region.</p>',
    successDescription: 'Success',
  })
  .input(SetResourceAccessForBucketRequestSchema)
  .output(SetResourceAccessForBucketResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
