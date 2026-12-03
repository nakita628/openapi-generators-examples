import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPagesByContactResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPagesByContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPagesByContact',
    description: "Lists the engagements to a contact's contact channels.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ContactId: z.intersection(
        SsmContactsArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
          }),
      ),
    }),
  )
  .output(ListPagesByContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
