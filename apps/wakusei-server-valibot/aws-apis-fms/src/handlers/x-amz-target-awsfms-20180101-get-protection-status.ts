import { os } from '@orpc/server'
import { GetProtectionStatusRequestSchema, GetProtectionStatusResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetProtectionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
    description:
      'If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported.',
    successDescription: 'Success',
  })
  .input(GetProtectionStatusRequestSchema)
  .output(GetProtectionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
