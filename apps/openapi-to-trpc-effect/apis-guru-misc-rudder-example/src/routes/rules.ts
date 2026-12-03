import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RuleCategorySchema,
  RuleNewSchema,
  RuleSchema,
  RuleTargetsSchema,
  RuleWithCategorySchema,
} from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRules: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listRules').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRules: t.procedure
    .input(Schema.toStandardSchemaV1(RuleNewSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('createRule').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesCategories: t.procedure
    .input(Schema.toStandardSchemaV1(RuleCategorySchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('CreateRuleCategory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ ruleCategories: Schema.Array(RuleCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesCategoriesRuleCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Rule category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('GetRuleCategoryDetails').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ rulesCategories: Schema.Array(RuleCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesCategoriesRuleCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Rule category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rules category description',
              jsonSchemaExamples: ['Baseline applying CIS guidelines'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the rule category',
            jsonSchemaExamples: ['Security policies'],
          }),
          parent: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The parent category of the rules',
            jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('UpdateRuleCategory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ ruleCategories: Schema.Array(RuleCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesCategoriesRuleCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Rule category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('DeleteRuleCategory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ groupCategories: Schema.Array(RuleCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesTree: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('GetRuleTree').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            ruleCategories: Schema.Struct({}).annotate({
              description: 'Rule tree',
              jsonSchemaExamples: [null],
            }),
          }).annotate({
            jsonSchemaExamples: [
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
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('ruleDetails').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          category: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The parent category id.',
              jsonSchemaExamples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
            }),
          ),
          directives: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'Directive id' })).annotate({
              description: 'Directives linked to the rule',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rule name',
              jsonSchemaExamples: ['Security policy'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Is the rule enabled',
              jsonSchemaExamples: [true],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Rule id',
              jsonSchemaExamples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
            }),
          ),
          longDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rule documentation',
              jsonSchemaExamples: [
                'This rules should be applied to all Linux nodes required basic hardening',
              ],
            }),
          ),
          shortDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One line rule description',
              jsonSchemaExamples: ['Baseline applying CIS guidelines'],
            }),
          ),
          system: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true it is an internal Rudder rule',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Value of the `name` key',
                    jsonSchemaExamples: ['value'],
                  }),
                ),
              }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
            ),
          ),
          targets: Schema.optionalKey(RuleTargetsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateRule').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ rules: Schema.Array(RuleWithCategorySchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteRule').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
