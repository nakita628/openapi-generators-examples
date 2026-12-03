import { os } from '@orpc/server'
import { CreateContactChannelRequestSchema, CreateContactChannelResultSchema } from '../components'

export const postXAmzTargetSSMContactsCreateContactChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.CreateContactChannel',
    description:
      'A contact channel is the method that Incident Manager uses to engage your contact.',
    successDescription: 'Success',
  })
  .input(CreateContactChannelRequestSchema)
  .output(CreateContactChannelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
