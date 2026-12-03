import { os } from '@orpc/server'
import { GetContactRequestSchema, GetContactResultSchema } from '../components'

export const postXAmzTargetSSMContactsGetContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.GetContact',
    description: 'Retrieves information about the specified contact or escalation plan.',
    successDescription: 'Success',
  })
  .input(GetContactRequestSchema)
  .output(GetContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
