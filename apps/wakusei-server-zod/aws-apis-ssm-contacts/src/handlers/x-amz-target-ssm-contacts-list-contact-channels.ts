import { os } from '@orpc/server'
import * as z from 'zod'
import { ListContactChannelsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListContactChannels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListContactChannels',
    description: 'Lists all contact channels for the specified contact.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ContactId: z.intersection(
        SsmContactsArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
      ),
    }),
  )
  .output(ListContactChannelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
