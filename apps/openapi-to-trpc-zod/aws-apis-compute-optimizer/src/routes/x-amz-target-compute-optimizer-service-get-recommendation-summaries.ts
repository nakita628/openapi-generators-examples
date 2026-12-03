import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountIdsSchema, GetRecommendationSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetRecommendationSummariesRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetRecommendationSummaries: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        accountIds: z
          .intersection(
            AccountIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetRecommendationSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
