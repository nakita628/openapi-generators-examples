import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListContactChannelsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListContactChannels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListContactChannels',
    description: 'Lists all contact channels for the specified contact.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ContactId: v.intersect([
        SsmContactsArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact.')),
      ]),
    }),
  )
  .output(ListContactChannelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
