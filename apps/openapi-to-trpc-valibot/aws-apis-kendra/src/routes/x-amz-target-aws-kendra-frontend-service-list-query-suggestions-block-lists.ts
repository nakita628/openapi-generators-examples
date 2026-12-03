import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListQuerySuggestionsBlockListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockLists: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identifier of the index for a list of all block lists that exist for that index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p>',
            ),
          ),
        ]),
      }),
    )
    .output(ListQuerySuggestionsBlockListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
