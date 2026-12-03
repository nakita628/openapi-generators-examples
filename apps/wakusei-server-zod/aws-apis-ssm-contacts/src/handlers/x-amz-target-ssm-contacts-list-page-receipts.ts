import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPageReceiptsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPageReceipts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPageReceipts',
    description: 'Lists all of the engagements to contact channels that have been acknowledged.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      PageId: z.intersection(
        SsmContactsArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
          }),
      ),
    }),
  )
  .output(ListPageReceiptsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
