import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPageReceiptsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPageReceipts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPageReceipts',
    description: 'Lists all of the engagements to contact channels that have been acknowledged.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      PageId: type(SsmContactsArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
        ),
      ),
    }),
  )
  .output(ListPageReceiptsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
