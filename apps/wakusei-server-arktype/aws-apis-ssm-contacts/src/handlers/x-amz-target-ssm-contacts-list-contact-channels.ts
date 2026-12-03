import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListContactChannelsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListContactChannels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListContactChannels',
    description: 'Lists all contact channels for the specified contact.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ContactId: type(SsmContactsArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the contact.'),
      ),
    }),
  )
  .output(ListContactChannelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
