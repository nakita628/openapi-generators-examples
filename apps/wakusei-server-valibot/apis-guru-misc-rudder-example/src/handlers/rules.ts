import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('listRules'), v.description('The id of the action')),
      data: v.object({ rules: v.array(RuleSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('createRule'), v.description('The id of the action')),
      data: v.object({ rules: v.array(RuleSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('CreateRuleCategory'), v.description('The id of the action')),
      data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      ruleCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Rule category id'),
        v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('GetRuleCategoryDetails'), v.description('The id of the action')),
      data: v.object({ rulesCategories: v.array(RuleCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      ruleCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Rule category id'),
        v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Rules category description'),
          v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the rule category'),
        v.metadata({ examples: ['Security policies'] }),
      ),
      parent: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The parent category of the rules'),
        v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('UpdateRuleCategory'), v.description('The id of the action')),
      data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      ruleCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Rule category id'),
        v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('DeleteRuleCategory'), v.description('The id of the action')),
      data: v.object({ groupCategories: v.array(RuleCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('GetRuleTree'), v.description('The id of the action')),
      data: v.pipe(
        v.object({
          ruleCategories: v.pipe(
            v.object({}),
            v.description('Rule tree'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({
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
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('ruleDetails'), v.description('The id of the action')),
      data: v.object({ rules: v.array(RuleSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
      category: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The parent category id.'),
          v.metadata({ examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'] }),
        ),
      ),
      directives: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Directive id'))),
          v.description('Directives linked to the rule'),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description('Rule name'),
          v.metadata({ examples: ['Security policy'] }),
        ),
      ),
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('Is the rule enabled'), v.metadata({ examples: [true] })),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule id'),
          v.metadata({ examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] }),
        ),
      ),
      longDescription: v.optional(
        v.pipe(
          v.string(),
          v.description('Rule documentation'),
          v.metadata({
            examples: ['This rules should be applied to all Linux nodes required basic hardening'],
          }),
        ),
      ),
      shortDescription: v.optional(
        v.pipe(
          v.string(),
          v.description('One line rule description'),
          v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
        ),
      ),
      system: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If true it is an internal Rudder rule'),
          v.metadata({ examples: [false] }),
        ),
      ),
      tags: v.optional(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Value of the `name` key'),
                  v.metadata({ examples: ['value'] }),
                ),
              }),
            ),
            v.metadata({ examples: [{ customer: 'MyCompany' }] }),
          ),
        ),
      ),
      targets: v.optional(RuleTargetsSchema),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateRule'), v.description('The id of the action')),
      data: v.object({ rules: v.array(RuleWithCategorySchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('deleteRule'), v.description('The id of the action')),
      data: v.object({ rules: v.array(RuleSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
