import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AnalyticsEventCreateResponseSchema,
  AnalyticsEventSchema,
  AnalyticsEventsResponseSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleSchema,
  AnalyticsRuleTypeSchema,
  AnalyticsStatusSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          name: Schema.String,
          n: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsEvents: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsEventSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsEventCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsFlush: t.procedure
    .output(Schema.toStandardSchemaV1(AnalyticsEventCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsStatus: t.procedure
    .output(Schema.toStandardSchemaV1(AnalyticsStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rule_tag: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AnalyticsRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([AnalyticsRuleCreateSchema, Schema.Array(AnalyticsRuleCreateSchema)]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          AnalyticsRuleSchema,
          Schema.Array(
            Schema.Union([
              AnalyticsRuleSchema,
              Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
            ]),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRulesRuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnalyticsRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsRulesRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleName: Schema.String,
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(AnalyticsRuleTypeSchema),
          collection: Schema.optionalKey(
            Schema.String.annotate({
              description: "Required when creating the rule. Can't be changed on an existing rule.",
            }),
          ),
          event_type: Schema.optionalKey(
            Schema.String.annotate({
              description: "Required when creating the rule. Can't be changed on an existing rule.",
            }),
          ),
          rule_tag: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(
            Schema.Struct({
              destination_collection: Schema.optionalKey(Schema.String),
              limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              capture_search_requests: Schema.optionalKey(Schema.Boolean),
              meta_fields: Schema.optionalKey(Schema.Array(Schema.String)),
              expand_query: Schema.optionalKey(Schema.Boolean),
              counter_field: Schema.optionalKey(Schema.String),
              weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsRulesRuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnalyticsRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
