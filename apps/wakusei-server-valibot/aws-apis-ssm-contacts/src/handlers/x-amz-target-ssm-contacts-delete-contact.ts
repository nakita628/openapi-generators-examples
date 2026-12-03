import { os } from '@orpc/server'
import { DeleteContactRequestSchema, DeleteContactResultSchema } from '../components'

export const postXAmzTargetSSMContactsDeleteContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DeleteContact',
    description:
      'To remove a contact from Incident Manager, you can delete the contact. Deleting a contact removes them from all escalation plans and related response plans. Deleting an escalation plan removes it from all related response plans. You will have to recreate the contact and its contact channels before you can use it again.',
    successDescription: 'Success',
  })
  .input(DeleteContactRequestSchema)
  .output(DeleteContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
