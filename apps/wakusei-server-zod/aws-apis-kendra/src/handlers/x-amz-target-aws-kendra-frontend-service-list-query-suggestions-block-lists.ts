import { os } from '@orpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListQuerySuggestionsBlockListsResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockLists = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists',
    description:
      '<p>Lists the block lists used for query suggestions for an index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p> <p> <code>ListQuerySuggestionsBlockLists</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IndexId: z.intersection(
        IndexIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
          }),
      ),
    }),
  )
  .output(ListQuerySuggestionsBlockListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
