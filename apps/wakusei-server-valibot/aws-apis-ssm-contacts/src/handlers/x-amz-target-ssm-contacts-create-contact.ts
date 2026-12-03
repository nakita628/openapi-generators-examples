import { os } from '@orpc/server'
import { CreateContactRequestSchema, CreateContactResultSchema } from '../components'

export const postXAmzTargetSSMContactsCreateContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.CreateContact',
    description:
      'Contacts are either the contacts that Incident Manager engages during an incident or the escalation plans that Incident Manager uses to engage contacts in phases during an incident.',
    successDescription: 'Success',
  })
  .input(CreateContactRequestSchema)
  .output(CreateContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
