import { os } from '@orpc/server'
import { UpdateContactChannelRequestSchema, UpdateContactChannelResultSchema } from '../components'

export const postXAmzTargetSSMContactsUpdateContactChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.UpdateContactChannel',
    description: "Updates a contact's contact channel.",
    successDescription: 'Success',
  })
  .input(UpdateContactChannelRequestSchema)
  .output(UpdateContactChannelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
