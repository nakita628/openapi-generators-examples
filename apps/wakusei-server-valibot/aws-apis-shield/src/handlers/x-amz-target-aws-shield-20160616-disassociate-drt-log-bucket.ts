import { os } from '@orpc/server'
import {
  DisassociateDRTLogBucketRequestSchema,
  DisassociateDRTLogBucketResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DisassociateDRTLogBucket = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
    description:
      "Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously.",
    successDescription: 'Success',
  })
  .input(DisassociateDRTLogBucketRequestSchema)
  .output(DisassociateDRTLogBucketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
