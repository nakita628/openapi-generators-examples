import { os } from '@orpc/server'
import { UpdateContactRequestSchema, UpdateContactResultSchema } from '../components'

export const postXAmzTargetSSMContactsUpdateContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.UpdateContact',
    description: 'Updates the contact or escalation plan specified.',
    successDescription: 'Success',
  })
  .input(UpdateContactRequestSchema)
  .output(UpdateContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
