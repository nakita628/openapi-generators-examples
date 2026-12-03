import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPageReceiptsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPageReceipts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPageReceipts',
    description: 'Lists all of the engagements to contact channels that have been acknowledged.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      PageId: v.intersect([
        SsmContactsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
          ),
        ),
      ]),
    }),
  )
  .output(ListPageReceiptsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
