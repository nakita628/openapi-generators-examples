import { os } from '@orpc/server'
import { DeleteContactChannelRequestSchema, DeleteContactChannelResultSchema } from '../components'

export const postXAmzTargetSSMContactsDeleteContactChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DeleteContactChannel',
    description:
      "To no longer receive engagements on a contact channel, you can delete the channel from a contact. Deleting the contact channel removes it from the contact's engagement plan. If you delete the only contact channel for a contact, you won't be able to engage that contact during an incident.",
    successDescription: 'Success',
  })
  .input(DeleteContactChannelRequestSchema)
  .output(DeleteContactChannelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
