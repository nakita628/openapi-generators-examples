import { os } from '@orpc/server'
import { DescribeDRTAccessRequestSchema, DescribeDRTAccessResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616DescribeDRTAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
    description:
      'Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation.',
    successDescription: 'Success',
  })
  .input(DescribeDRTAccessRequestSchema)
  .output(DescribeDRTAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
