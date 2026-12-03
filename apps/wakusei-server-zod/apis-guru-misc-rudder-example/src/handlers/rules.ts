import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      action: z.literal('listRules').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(RuleSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('createRule').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(RuleSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('CreateRuleCategory').meta({ description: 'The id of the action' }),
      data: z.object({ ruleCategories: z.array(RuleCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({
      ruleCategoryId: z
        .uuid()
        .meta({
          description: 'Rule category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
    }),
  )
  .output(
    z.object({
      action: z.literal('GetRuleCategoryDetails').meta({ description: 'The id of the action' }),
      data: z.object({ rulesCategories: z.array(RuleCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      ruleCategoryId: z
        .uuid()
        .meta({
          description: 'Rule category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
      description: z
        .string()
        .meta({
          description: 'Rules category description',
          examples: ['Baseline applying CIS guidelines'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the rule category', examples: ['Security policies'] }),
      parent: z
        .uuid()
        .meta({
          description: 'The parent category of the rules',
          examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
        }),
    }),
  )
  .output(
    z.object({
      action: z.literal('UpdateRuleCategory').meta({ description: 'The id of the action' }),
      data: z.object({ ruleCategories: z.array(RuleCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({
      ruleCategoryId: z
        .uuid()
        .meta({
          description: 'Rule category id',
          examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
        }),
    }),
  )
  .output(
    z.object({
      action: z.literal('DeleteRuleCategory').meta({ description: 'The id of the action' }),
      data: z.object({ groupCategories: z.array(RuleCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      action: z.literal('GetRuleTree').meta({ description: 'The id of the action' }),
      data: z
        .object({
          ruleCategories: z.object({}).meta({ description: 'Rule tree', examples: [null] }),
        })
        .meta({
          examples: [
            {
              categories: [
                {
                  categories: [
                    {
                      categories: [],
                      description: '',
                      id: 'f45ec2fd-69f4-4669-9c22-1af3abe2a107',
                      name: 'Specific dev category',
                      parent: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                      rules: [
                        {
                          directives: [],
                          displayName: 'my specific Rule',
                          enabled: true,
                          id: 'b7fda4e7-3616-4e99-89b0-8ffadaf6b0f0',
                          longDescription: '',
                          shortDescription: '',
                          system: false,
                          targets: [],
                        },
                      ],
                    },
                  ],
                  description: '',
                  id: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                  name: 'Dev category',
                  parent: 'rootRuleCategory',
                  rules: [
                    {
                      directives: [],
                      displayName: 'dev Rule',
                      enabled: true,
                      id: 'f2aa50a9-961c-4cce-a266-380cffcdce32',
                      longDescription: '',
                      shortDescription: '',
                      system: false,
                      targets: [],
                    },
                  ],
                },
              ],
              description: 'This is the main category of Rules',
              id: 'rootRuleCategory',
              name: 'Rules',
              parent: 'rootRuleCategory',
              rules: [
                {
                  directives: [],
                  displayName: 'Global security policy',
                  enabled: true,
                  id: '43cde273-5bb0-466f-8850-7d3fdde03253',
                  longDescription: '',
                  shortDescription: '',
                  system: false,
                  targets: [],
                },
                {
                  directives: ['bff45fe2-8233-4d28-96aa-78b0390b548b'],
                  displayName: 'Global configuration for all nodes',
                  enabled: false,
                  id: '32377fd7-02fd-43d0-aab7-28460a91347b',
                  longDescription:
                    'This Rule was created automatically when Rudder was installed. It can be used to target Directives to all nodes (including the Rudder root server itself), or deleted if you would rather create your own set of Rules (it will never be created again).',
                  shortDescription: '',
                  system: false,
                  targets: [
                    {
                      exclude: { or: [] },
                      include: {
                        or: [
                          'special:all',
                          'special:all_exceptPolicyServers',
                          'special:all_policyServers',
                        ],
                      },
                    },
                  ],
                },
              ],
            },
          ],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('ruleDetails').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(RuleSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    z.object({
      ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      category: z
        .uuid()
        .meta({
          description: 'The parent category id.',
          examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
        })
        .exactOptional(),
      directives: z
        .array(z.string().meta({ description: 'Directive id' }))
        .meta({ description: 'Directives linked to the rule' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'Rule name', examples: ['Security policy'] })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Is the rule enabled', examples: [true] })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ description: 'Rule id', examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] })
        .exactOptional(),
      longDescription: z
        .string()
        .meta({
          description: 'Rule documentation',
          examples: ['This rules should be applied to all Linux nodes required basic hardening'],
        })
        .exactOptional(),
      shortDescription: z
        .string()
        .meta({
          description: 'One line rule description',
          examples: ['Baseline applying CIS guidelines'],
        })
        .exactOptional(),
      system: z
        .boolean()
        .meta({ description: 'If true it is an internal Rudder rule', examples: [false] })
        .exactOptional(),
      tags: z
        .array(
          z
            .object({
              name: z
                .string()
                .meta({ description: 'Value of the `name` key', examples: ['value'] })
                .exactOptional(),
            })
            .meta({ examples: [{ customer: 'MyCompany' }] }),
        )
        .exactOptional(),
      targets: RuleTargetsSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      action: z.literal('updateRule').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(RuleWithCategorySchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
  .input(
    z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
  )
  .output(
    z.object({
      action: z.literal('deleteRule').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(RuleSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
