import { os } from '@orpc/server'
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

export const getQueryRulesRulesetIdRuleRuleId = os
  .route({
    method: 'GET',
    path: '/_query_rules/{ruleset_id}/_rule/{rule_id}',
    tags: ['query_rules'],
    summary: 'Get a query rule',
    description:
      'Get details about a query rule within a query ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
  .input(v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
  .output(QueryRulesTypesQueryRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueryRulesRulesetIdRuleRuleId = os
  .route({
    method: 'PUT',
    path: '/_query_rules/{ruleset_id}/_rule/{rule_id}',
    tags: ['query_rules'],
    summary: 'Create or update a query rule',
    description:
      'Create or update a query rule within a query ruleset.\n\nIMPORTANT: Due to limitations within pinned queries, you can only pin documents using ids or docs, but cannot use both in single rule.\nIt is advised to use one or the other in query rulesets, to avoid errors.\nAdditionally, pinned queries have a maximum limit of 100 pinned hits.\nIf multiple matching rules pin more than 100 documents, only the first 100 documents are pinned in the order they are specified in the ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryRulesRulesetIdRuleRuleId = os
  .route({
    method: 'DELETE',
    path: '/_query_rules/{ruleset_id}/_rule/{rule_id}',
    tags: ['query_rules'],
    summary: 'Delete a query rule',
    description:
      'Delete a query rule within a query ruleset.\nThis is a destructive action that is only recoverable by re-adding the same rule with the create or update query rule API.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
  .input(v.object({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryRulesRulesetId = os
  .route({
    method: 'GET',
    path: '/_query_rules/{ruleset_id}',
    tags: ['query_rules'],
    summary: 'Get a query ruleset',
    description:
      'Get details about a query ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
  .input(v.object({ ruleset_id: TypesIdSchema }))
  .output(QueryRulesTypesQueryRulesetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueryRulesRulesetId = os
  .route({
    method: 'PUT',
    path: '/_query_rules/{ruleset_id}',
    tags: ['query_rules'],
    summary: 'Create or update a query ruleset',
    description:
      'There is a limit of 100 rules per ruleset.\nThis limit can be increased by using the `xpack.applications.rules.max_rules_per_ruleset` cluster setting.\n\nIMPORTANT: Due to limitations within pinned queries, you can only select documents using `ids` or `docs`, but cannot use both in single rule.\nIt is advised to use one or the other in query rulesets, to avoid errors.\nAdditionally, pinned queries have a maximum limit of 100 pinned hits.\nIf multiple matching rules pin more than 100 documents, only the first 100 documents are pinned in the order they are specified in the ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
  .input(
    v.object({
      ruleset_id: TypesIdSchema,
      rules: v.union([QueryRulesTypesQueryRuleSchema, v.array(QueryRulesTypesQueryRuleSchema)]),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryRulesRulesetId = os
  .route({
    method: 'DELETE',
    path: '/_query_rules/{ruleset_id}',
    tags: ['query_rules'],
    summary: 'Delete a query ruleset',
    description:
      'Remove a query ruleset and its associated data.\nThis is a destructive action that is not recoverable.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
  .input(v.object({ ruleset_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryRules = os
  .route({
    method: 'GET',
    path: '/_query_rules',
    tags: ['query_rules'],
    summary: 'Get all query rulesets',
    description:
      'Get summarized information about the query rulesets.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.number(),
      results: v.array(QueryRulesListRulesetsQueryRulesetListItemSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryRulesRulesetIdTest = os
  .route({
    method: 'POST',
    path: '/_query_rules/{ruleset_id}/_test',
    tags: ['query_rules'],
    summary: 'Test a query ruleset',
    description:
      'Evaluate match criteria against a query ruleset to identify the rules that would match that criteria.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
