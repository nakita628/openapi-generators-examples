import { os } from '@orpc/server'
import { DescribeAttackRequestSchema, DescribeAttackResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616DescribeAttack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
    description: 'Describes the details of a DDoS attack. ',
    successDescription: 'Success',
  })
  .input(DescribeAttackRequestSchema)
  .output(DescribeAttackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
