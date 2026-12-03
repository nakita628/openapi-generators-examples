import { os } from '@orpc/server'
import { DescribeProtectionRequestSchema, DescribeProtectionResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616DescribeProtection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeProtection',
    description: 'Lists the details of a <a>Protection</a> object.',
    successDescription: 'Success',
  })
  .input(DescribeProtectionRequestSchema)
  .output(DescribeProtectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
