import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountIdsSchema, GetRecommendationSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetRecommendationSummariesRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetRecommendationSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          accountIds: v.intersect([
            AccountIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(GetRecommendationSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
