import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(QueryRulesTypesQueryRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(
      z.object({
        ruleset_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        type: QueryRulesTypesQueryRuleTypeSchema.meta({ description: 'The type of rule.' }),
        criteria: z
          .xor([
            QueryRulesTypesQueryRuleCriteriaSchema,
            z.array(QueryRulesTypesQueryRuleCriteriaSchema),
          ])
          .meta({
            description:
              'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          }),
        actions: QueryRulesTypesQueryRuleActionsSchema.meta({
          description:
            'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
        }),
        priority: z.number().exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(z.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRulesRulesetId: t.procedure
    .input(z.object({ ruleset_id: TypesIdSchema }))
    .output(QueryRulesTypesQueryRulesetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetId: t.procedure
    .input(
      z.object({
        ruleset_id: TypesIdSchema,
        rules: z.xor([QueryRulesTypesQueryRuleSchema, z.array(QueryRulesTypesQueryRuleSchema)]),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetId: t.procedure
    .input(z.object({ ruleset_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRules: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        results: z.array(QueryRulesListRulesetsQueryRulesetListItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryRulesRulesetIdTest: t.procedure
    .input(
      z.object({
        ruleset_id: TypesIdSchema,
        match_criteria: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          }),
      }),
    )
    .output(
      z.object({
        total_matched_rules: z.number(),
        matched_rules: z.array(QueryRulesTestQueryRulesetMatchedRuleSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
