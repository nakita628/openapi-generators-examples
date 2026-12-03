import { os } from '@orpc/server'
import {
  GetDataProtectionPolicyRequestSchema,
  GetDataProtectionPolicyResponseSchema,
} from '../components'

export const postXAmzTargetLogs20140328GetDataProtectionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
    description: 'Returns information about a log group data protection policy.',
    successDescription: 'Success',
  })
  .input(GetDataProtectionPolicyRequestSchema)
  .output(GetDataProtectionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
