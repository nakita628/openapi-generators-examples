import { os } from '@orpc/server'
import {
  AssociateDRTLogBucketRequestSchema,
  AssociateDRTLogBucketResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616AssociateDRTLogBucket = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
    description:
      '<p>Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription.</p> <p>To use the services of the SRT and make an <code>AssociateDRTLogBucket</code> request, you must be subscribed to the <a href="http://aws.amazon.com/premiumsupport/business-support/">Business Support plan</a> or the <a href="http://aws.amazon.com/premiumsupport/enterprise-support/">Enterprise Support plan</a>.</p>',
    successDescription: 'Success',
  })
  .input(AssociateDRTLogBucketRequestSchema)
  .output(AssociateDRTLogBucketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
