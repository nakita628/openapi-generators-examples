import { os } from '@orpc/server'
import {
  DescribeProtectionGroupRequestSchema,
  DescribeProtectionGroupResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DescribeProtectionGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
    description: 'Returns the specification for the specified protection group.',
    successDescription: 'Success',
  })
  .input(DescribeProtectionGroupRequestSchema)
  .output(DescribeProtectionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
