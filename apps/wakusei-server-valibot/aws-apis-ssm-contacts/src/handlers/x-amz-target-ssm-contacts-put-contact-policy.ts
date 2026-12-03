import { os } from '@orpc/server'
import { PutContactPolicyRequestSchema, PutContactPolicyResultSchema } from '../components'

export const postXAmzTargetSSMContactsPutContactPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.PutContactPolicy',
    description:
      'Adds a resource policy to the specified contact or escalation plan. The resource policy is used to share the contact or escalation plan using Resource Access Manager (RAM). For more information about cross-account sharing, see <a href="https://docs.aws.amazon.com/incident-manager/latest/userguide/xa.html">Setting up cross-account functionality</a>.',
    successDescription: 'Success',
  })
  .input(PutContactPolicyRequestSchema)
  .output(PutContactPolicyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
