import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryRulesTypesQueryRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleset_id: TypesIdSchema,
          rule_id: TypesIdSchema,
          type: QueryRulesTypesQueryRuleTypeSchema.annotate({ description: 'The type of rule.' }),
          criteria: Schema.Union([
            QueryRulesTypesQueryRuleCriteriaSchema,
            Schema.Array(QueryRulesTypesQueryRuleCriteriaSchema),
          ]).annotate({
            description:
              'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          }),
          actions: QueryRulesTypesQueryRuleActionsSchema.annotate({
            description:
              'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
          }),
          priority: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetIdRuleRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRulesRulesetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(QueryRulesTypesQueryRulesetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueryRulesRulesetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleset_id: TypesIdSchema,
          rules: Schema.Union([
            QueryRulesTypesQueryRuleSchema,
            Schema.Array(QueryRulesTypesQueryRuleSchema),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryRulesRulesetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          results: Schema.Array(QueryRulesListRulesetsQueryRulesetListItemSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryRulesRulesetIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleset_id: TypesIdSchema,
          match_criteria: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description:
              'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total_matched_rules: Schema.Number,
          matched_rules: Schema.Array(QueryRulesTestQueryRulesetMatchedRuleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
