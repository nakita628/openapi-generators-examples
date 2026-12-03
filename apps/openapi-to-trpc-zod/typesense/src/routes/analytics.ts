import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ user_id: z.string(), name: z.string(), n: z.int() }))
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
    .input(z.object({ rule_tag: z.string().exactOptional() }))
    .output(z.array(AnalyticsRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsRules: t.procedure
    .input(z.xor([AnalyticsRuleCreateSchema, z.array(AnalyticsRuleCreateSchema)]))
    .output(
      z.xor([
        AnalyticsRuleSchema,
        z.array(z.xor([AnalyticsRuleSchema, z.object({ error: z.string().exactOptional() })])),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsRulesRuleName: t.procedure
    .input(z.object({ ruleName: z.string() }))
    .output(AnalyticsRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsRulesRuleName: t.procedure
    .input(
      z.object({
        ruleName: z.string(),
        name: z.string().exactOptional(),
        type: AnalyticsRuleTypeSchema.exactOptional(),
        collection: z
          .string()
          .meta({
            description: "Required when creating the rule. Can't be changed on an existing rule.",
          })
          .exactOptional(),
        event_type: z
          .string()
          .meta({
            description: "Required when creating the rule. Can't be changed on an existing rule.",
          })
          .exactOptional(),
        rule_tag: z.string().exactOptional(),
        params: z
          .object({
            destination_collection: z.string().exactOptional(),
            limit: z.int().exactOptional(),
            capture_search_requests: z.boolean().exactOptional(),
            meta_fields: z.array(z.string()).exactOptional(),
            expand_query: z.boolean().exactOptional(),
            counter_field: z.string().exactOptional(),
            weight: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(AnalyticsRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsRulesRuleName: t.procedure
    .input(z.object({ ruleName: z.string() }))
    .output(AnalyticsRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
