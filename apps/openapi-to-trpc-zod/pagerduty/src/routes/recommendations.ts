import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RecommendedRuleSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsEventOrchestrationsRules: t.procedure
    .input(
      z.object({
        service_id: z.string().exactOptional(),
        'service_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'actions[]': z
          .array(z.enum(['suppress', 'severity', 'priority']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        limit: z.int().min(1).max(50).default(25).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        recommended_rules: z.array(RecommendedRuleSchema).exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor to retrieve the next page of results. Null if there are no more results.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        recommendation_id: z.string(),
        decision: z.object({
          feedback: z
            .enum(['positive', 'negative'])
            .meta({
              description:
                'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            }),
        }),
      }),
    )
    .output(z.object({ status: z.literal('ok').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept: t.procedure
    .input(z.object({ service_id: z.string(), recommendation_id: z.string() }))
    .output(z.object({ status: z.literal('ok').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId: t.procedure
    .input(z.object({ service_id: z.string(), rule_id: z.string() }))
    .output(z.object({ status: z.literal('ok').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
