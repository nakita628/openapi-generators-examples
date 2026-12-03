import { os } from '@orpc/server'
import { GetContactPolicyRequestSchema, GetContactPolicyResultSchema } from '../components'

export const postXAmzTargetSSMContactsGetContactPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.GetContactPolicy',
    description:
      'Retrieves the resource policies attached to the specified contact or escalation plan.',
    successDescription: 'Success',
  })
  .input(GetContactPolicyRequestSchema)
  .output(GetContactPolicyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
