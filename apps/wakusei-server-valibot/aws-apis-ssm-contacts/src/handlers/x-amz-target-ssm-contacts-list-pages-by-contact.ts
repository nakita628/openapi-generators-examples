import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPagesByContactResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPagesByContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPagesByContact',
    description: "Lists the engagements to a contact's contact channels.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ContactId: v.intersect([
        SsmContactsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
          ),
        ),
      ]),
    }),
  )
  .output(ListPagesByContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
