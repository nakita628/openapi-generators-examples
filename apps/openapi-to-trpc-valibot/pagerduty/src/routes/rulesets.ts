import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventRuleSchema, PaginationSchema, RulesetSchema } from '../components'

const t = initTRPC.create()

export const rulesetsRouter = t.router({
  getRulesets: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([PaginationSchema, v.partial(v.object({ rulesets: v.array(RulesetSchema) }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesets: t.procedure
    .input(
      v.object({
        ruleset: v.intersect([
          RulesetSchema,
          v.pipe(
            v.looseObject({}),
            v.check((input) => ['name'].every((key) => key in input)),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ ruleset: RulesetSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ ruleset: RulesetSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsId: t.procedure
    .input(v.object({ id: v.string(), ruleset: RulesetSchema }))
    .output(v.partial(v.object({ ruleset: RulesetSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRulesetsIdRules: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        id: v.string(),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            rules: v.pipe(
              v.array(EventRuleSchema),
              v.description('The paginated list of rules of the Ruleset.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesetsIdRules: t.procedure
    .input(v.object({ id: v.string(), rule: EventRuleSchema }))
    .output(v.partial(v.object({ rule: EventRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsIdRulesRuleId: t.procedure
    .input(v.object({ id: v.string(), rule_id: v.string() }))
    .output(v.partial(v.object({ rule: EventRuleSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsIdRulesRuleId: t.procedure
    .input(v.object({ id: v.string(), rule_id: v.string(), rule: v.optional(EventRuleSchema) }))
    .output(v.partial(v.object({ rule: EventRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsIdRulesRuleId: t.procedure
    .input(v.object({ id: v.string(), rule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
