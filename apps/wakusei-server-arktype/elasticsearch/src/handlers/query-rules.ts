import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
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
    type({
      ruleset_id: TypesIdSchema,
      rule_id: TypesIdSchema,
      type: QueryRulesTypesQueryRuleTypeSchema.describe('The type of rule.'),
      criteria: type(QueryRulesTypesQueryRuleCriteriaSchema)
        .or(type(QueryRulesTypesQueryRuleCriteriaSchema).array())
        .describe(
          'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
        ),
      actions: QueryRulesTypesQueryRuleActionsSchema.describe(
        'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
      ),
      'priority?': type('number'),
    }),
  )
  .output(type({ result: TypesResultSchema }))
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
  .input(type({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }))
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
  .input(type({ ruleset_id: TypesIdSchema }))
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
    type({
      ruleset_id: TypesIdSchema,
      rules: type(QueryRulesTypesQueryRuleSchema).or(type(QueryRulesTypesQueryRuleSchema).array()),
    }),
  )
  .output(type({ result: TypesResultSchema }))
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
  .input(type({ ruleset_id: TypesIdSchema }))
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
    type({
      'from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      count: 'number',
      results: type(QueryRulesListRulesetsQueryRulesetListItemSchema).array(),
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
    type({
      ruleset_id: TypesIdSchema,
      match_criteria: type({ '[string]': type({}) }).describe(
        'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
      ),
    }),
  )
  .output(
    type({
      total_matched_rules: 'number',
      matched_rules: type(QueryRulesTestQueryRulesetMatchedRuleSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
