import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  RuleCategorySchema,
  RuleNewSchema,
  RuleSchema,
  RuleTargetsSchema,
  RuleWithCategorySchema,
} from '../components'

export const getRules = os
  .route({
    method: 'GET',
    path: '/rules',
    tags: ['Rules'],
    summary: 'List all rules',
    description: 'List all rules',
    successDescription: 'Rules information',
  })
  .output(
    type({
      action: type("'listRules'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRules = os
  .route({
    method: 'PUT',
    path: '/rules',
    tags: ['Rules'],
    summary: 'Create a rule',
    description: 'Create a new rule. You can specify a source rule to clone it.',
    successDescription: 'Rules information',
  })
  .input(RuleNewSchema)
  .output(
    type({
      action: type("'createRule'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesCategories = os
  .route({
    method: 'PUT',
    path: '/rules/categories',
    tags: ['Rules'],
    summary: 'Create a rule category',
    description: 'Create a new rule category',
    successDescription: 'Rules category information',
  })
  .input(RuleCategorySchema)
  .output(
    type({
      action: type("'CreateRuleCategory'").describe('The id of the action'),
      data: type({ ruleCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesCategoriesRuleCategoryId = os
  .route({
    method: 'GET',
    path: '/rules/categories/{ruleCategoryId}',
    tags: ['Rules'],
    summary: 'Get rule category details',
    description: 'Get detailed information about a rule category',
    successDescription: 'Rules category information',
  })
  .input(type({ ruleCategoryId: type('string.uuid').describe('Rule category id') }))
  .output(
    type({
      action: type("'GetRuleCategoryDetails'").describe('The id of the action'),
      data: type({ rulesCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesCategoriesRuleCategoryId = os
  .route({
    method: 'POST',
    path: '/rules/categories/{ruleCategoryId}',
    tags: ['Rules'],
    summary: 'Update rule category details',
    description: 'Update detailed information about a rule category',
    successDescription: 'Rules category information',
  })
  .input(
    type({
      ruleCategoryId: type('string.uuid').describe('Rule category id'),
      'description?': type('string').describe('Rules category description'),
      name: type('string').describe('Name of the rule category'),
      parent: type('string.uuid').describe('The parent category of the rules'),
    }),
  )
  .output(
    type({
      action: type("'UpdateRuleCategory'").describe('The id of the action'),
      data: type({ ruleCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesCategoriesRuleCategoryId = os
  .route({
    method: 'DELETE',
    path: '/rules/categories/{ruleCategoryId}',
    tags: ['Rules'],
    summary: 'Delete group category',
    description:
      'Delete a group category. It must have no child groups and no children categories.',
    successDescription: 'Groups category information',
  })
  .input(type({ ruleCategoryId: type('string.uuid').describe('Rule category id') }))
  .output(
    type({
      action: type("'DeleteRuleCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesTree = os
  .route({
    method: 'GET',
    path: '/rules/tree',
    tags: ['Rules'],
    summary: 'Get rules tree',
    description: 'Get all available rules and their categories in a tree',
    successDescription: 'Rules information',
  })
  .output(
    type({
      action: type("'GetRuleTree'").describe('The id of the action'),
      data: type({ ruleCategories: type({}).describe('Rule tree') }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesRuleId = os
  .route({
    method: 'GET',
    path: '/rules/{ruleId}',
    tags: ['Rules'],
    summary: 'Get a rule details',
    description: 'Get the details of a rule',
    successDescription: 'Rules information',
  })
  .input(type({ ruleId: type('string.uuid') }))
  .output(
    type({
      action: type("'ruleDetails'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesRuleId = os
  .route({
    method: 'POST',
    path: '/rules/{ruleId}',
    tags: ['Rules'],
    summary: 'Update a rule details',
    description: 'Update the details of a rule',
    successDescription: 'Rules information',
  })
  .input(
    type({
      ruleId: type('string.uuid'),
      'category?': type('string.uuid').describe('The parent category id.'),
      'directives?': type(type('string').describe('Directive id'))
        .array()
        .describe('Directives linked to the rule'),
      'displayName?': type('string').describe('Rule name'),
      'enabled?': type('boolean').describe('Is the rule enabled'),
      'id?': type('string.uuid').describe('Rule id'),
      'longDescription?': type('string').describe('Rule documentation'),
      'shortDescription?': type('string').describe('One line rule description'),
      'system?': type('boolean').describe('If true it is an internal Rudder rule'),
      'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
      'targets?': RuleTargetsSchema,
    }),
  )
  .output(
    type({
      action: type("'updateRule'").describe('The id of the action'),
      data: type({ rules: type(RuleWithCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/rules/{ruleId}',
    tags: ['Rules'],
    summary: 'Delete a rule',
    description: 'Delete a rule.',
    successDescription: 'Rules information',
  })
  .input(type({ ruleId: type('string.uuid') }))
  .output(
    type({
      action: type("'deleteRule'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
