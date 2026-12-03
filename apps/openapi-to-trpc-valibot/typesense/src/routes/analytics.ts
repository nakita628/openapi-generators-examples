import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ user_id: v.string(), name: v.string(), n: v.pipe(v.number(), v.integer()) }))
    .output(AnalyticsEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsEvents: t.procedure
    .input(AnalyticsEventSchema)
    .output(AnalyticsEventCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsFlush: t.procedure.output(AnalyticsEventCreateResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnalyticsStatus: t.procedure.output(AnalyticsStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnalyticsRules: t.procedure
    .input(v.partial(v.object({ rule_tag: v.string() })))
    .output(v.array(AnalyticsRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRules: t.procedure
    .input(v.union([AnalyticsRuleCreateSchema, v.array(AnalyticsRuleCreateSchema)]))
    .output(
      v.union([
        AnalyticsRuleSchema,
        v.array(v.union([AnalyticsRuleSchema, v.partial(v.object({ error: v.string() }))])),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRulesRuleName: t.procedure
    .input(v.object({ ruleName: v.string() }))
    .output(AnalyticsRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsRulesRuleName: t.procedure
    .input(
      v.object({
        ruleName: v.string(),
        name: v.optional(v.string()),
        type: v.optional(AnalyticsRuleTypeSchema),
        collection: v.optional(
          v.pipe(
            v.string(),
            v.description("Required when creating the rule. Can't be changed on an existing rule."),
          ),
        ),
        event_type: v.optional(
          v.pipe(
            v.string(),
            v.description("Required when creating the rule. Can't be changed on an existing rule."),
          ),
        ),
        rule_tag: v.optional(v.string()),
        params: v.optional(
          v.partial(
            v.object({
              destination_collection: v.string(),
              limit: v.pipe(v.number(), v.integer()),
              capture_search_requests: v.boolean(),
              meta_fields: v.array(v.string()),
              expand_query: v.boolean(),
              counter_field: v.string(),
              weight: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
      }),
    )
    .output(AnalyticsRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsRulesRuleName: t.procedure
    .input(v.object({ ruleName: v.string() }))
    .output(AnalyticsRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
