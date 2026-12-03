import { os } from '@orpc/server'
import { GetContactChannelRequestSchema, GetContactChannelResultSchema } from '../components'

export const postXAmzTargetSSMContactsGetContactChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.GetContactChannel',
    description: 'List details about a specific contact channel.',
    successDescription: 'Success',
  })
  .input(GetContactChannelRequestSchema)
  .output(GetContactChannelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
