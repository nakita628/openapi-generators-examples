import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  QueryRulesListRulesetsQueryRulesetListItemSchema,
  QueryRulesTestQueryRulesetMatchedRuleSchema,
  QueryRulesTypesQueryRuleActionsSchema,
  QueryRulesTypesQueryRuleCriteriaSchema,
  QueryRulesTypesQueryRuleSchema,
  QueryRulesTypesQueryRuleTypeSchema,
  QueryRulesTypesQueryRulesetSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIdSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const queryRulesRouter = t.router({
  getQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(QueryRulesTypesQueryRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(
      v.object({
        ruleset_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        type: v.pipe(QueryRulesTypesQueryRuleTypeSchema, v.description('The type of rule.')),
        criteria: v.pipe(
          v.union([
            QueryRulesTypesQueryRuleCriteriaSchema,
            v.array(QueryRulesTypesQueryRuleCriteriaSchema),
          ]),
          v.description(
            'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          ),
        ),
        actions: v.pipe(
          QueryRulesTypesQueryRuleActionsSchema,
          v.description(
            'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
          ),
        ),
        priority: v.optional(v.number()),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRulesRulesetId: t.procedure
    .input(v.object({ ruleset_id: TypesIdSchema }))
    .output(QueryRulesTypesQueryRulesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetId: t.procedure
    .input(
      v.object({
        ruleset_id: TypesIdSchema,
        rules: v.union([QueryRulesTypesQueryRuleSchema, v.array(QueryRulesTypesQueryRuleSchema)]),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetId: t.procedure
    .input(v.object({ ruleset_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRules: t.procedure
    .input(v.object({ from: v.optional(v.number(), 0), size: v.optional(v.number(), 100) }))
    .output(
      v.object({
        count: v.number(),
        results: v.array(QueryRulesListRulesetsQueryRulesetListItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryRulesRulesetIdTest: t.procedure
    .input(
      v.object({
        ruleset_id: TypesIdSchema,
        match_criteria: v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        total_matched_rules: v.number(),
        matched_rules: v.array(QueryRulesTestQueryRulesetMatchedRuleSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
