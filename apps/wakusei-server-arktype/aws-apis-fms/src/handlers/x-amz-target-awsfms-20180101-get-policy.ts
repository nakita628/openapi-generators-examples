import { os } from '@orpc/server'
import { GetPolicyRequestSchema, GetPolicyResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetPolicy',
    description: 'Returns information about the specified Firewall Manager policy.',
    successDescription: 'Success',
  })
  .input(GetPolicyRequestSchema)
  .output(GetPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
