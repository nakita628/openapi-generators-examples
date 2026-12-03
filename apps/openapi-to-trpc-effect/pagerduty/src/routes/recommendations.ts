import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RecommendedRuleSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsEventOrchestrationsRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.optionalKey(Schema.String),
          'service_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'team_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'actions[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['suppress', 'severity', 'priority'])).check(
              Schema.isUnique(),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recommended_rules: Schema.optionalKey(Schema.Array(RecommendedRuleSchema)),
          next_cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor to retrieve the next page of results. Null if there are no more results.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          recommendation_id: Schema.String,
          decision: Schema.Struct({
            feedback: Schema.Literals(['positive', 'negative']).annotate({
              description:
                'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('ok')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, recommendation_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('ok')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, rule_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('ok')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
