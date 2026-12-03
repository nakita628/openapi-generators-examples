import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventRuleSchema, PaginationSchema, RulesetSchema } from '../components'

const t = initTRPC.create()

export const rulesetsRouter = t.router({
  getRulesets: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ rulesets: z.array(RulesetSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesets: t.procedure
    .input(
      z.object({
        ruleset: z.intersection(
          RulesetSchema,
          z.looseObject({}).refine((val) => ['name'].every((key) => key in val)),
        ),
      }),
    )
    .output(z.object({ ruleset: RulesetSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ruleset: RulesetSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsId: t.procedure
    .input(z.object({ id: z.string(), ruleset: RulesetSchema }))
    .output(z.object({ ruleset: RulesetSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRulesetsIdRules: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          rules: z
            .array(EventRuleSchema)
            .meta({ description: 'The paginated list of rules of the Ruleset.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesetsIdRules: t.procedure
    .input(z.object({ id: z.string(), rule: EventRuleSchema }))
    .output(z.object({ rule: EventRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsIdRulesRuleId: t.procedure
    .input(z.object({ id: z.string(), rule_id: z.string() }))
    .output(z.object({ rule: EventRuleSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsIdRulesRuleId: t.procedure
    .input(z.object({ id: z.string(), rule_id: z.string(), rule: EventRuleSchema.exactOptional() }))
    .output(z.object({ rule: EventRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsIdRulesRuleId: t.procedure
    .input(z.object({ id: z.string(), rule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
