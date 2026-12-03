import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPagesByContactResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPagesByContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPagesByContact',
    description: "Lists the engagements to a contact's contact channels.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ContactId: type(SsmContactsArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
        ),
      ),
    }),
  )
  .output(ListPagesByContactResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
