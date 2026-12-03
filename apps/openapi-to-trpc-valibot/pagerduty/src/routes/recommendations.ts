import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RecommendedRuleSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsEventOrchestrationsRules: t.procedure
    .input(
      v.object({
        service_id: v.optional(v.string()),
        'service_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'actions[]': v.optional(
          v.pipe(
            v.array(v.picklist(['suppress', 'severity', 'priority'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 25),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          recommended_rules: v.array(RecommendedRuleSchema),
          next_cursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor to retrieve the next page of results. Null if there are no more results.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        recommendation_id: v.string(),
        decision: v.object({
          feedback: v.pipe(
            v.picklist(['positive', 'negative']),
            v.description(
              'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            ),
          ),
        }),
      }),
    )
    .output(v.partial(v.object({ status: v.literal('ok') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept: t.procedure
    .input(v.object({ service_id: v.string(), recommendation_id: v.string() }))
    .output(v.partial(v.object({ status: v.literal('ok') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId: t.procedure
    .input(v.object({ service_id: v.string(), rule_id: v.string() }))
    .output(v.partial(v.object({ status: v.literal('ok') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
