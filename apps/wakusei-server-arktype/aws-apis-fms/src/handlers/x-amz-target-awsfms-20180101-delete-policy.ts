import { os } from '@orpc/server'
import { DeletePolicyRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101DeletePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
    description: 'Permanently deletes an Firewall Manager policy. ',
    successDescription: 'Success',
  })
  .input(DeletePolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
