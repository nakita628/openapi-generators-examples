import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPagesByEngagementResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPagesByEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    description: 'Lists the engagements to contact channels that occurred by engaging a contact.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      EngagementId: type(SsmContactsArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the engagement.'),
      ),
    }),
  )
  .output(ListPagesByEngagementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
