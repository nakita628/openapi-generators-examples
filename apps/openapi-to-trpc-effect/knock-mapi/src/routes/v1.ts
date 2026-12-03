import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssetCreateRequestSchema,
  AssetSchema,
  AssetUploadRequestSchema,
  AssetUploadSchema,
  AudienceRequestSchema,
  AudienceSchema,
  AuditLogSchema,
  BillingSummarySchema,
  BranchSchema,
  BroadcastRequestSchema,
  BroadcastRunResponseSchema,
  BroadcastSchema,
  ChannelGroupRequestSchema,
  ChannelGroupSchema,
  ChannelProviderSchema,
  ChannelProvidersResponseSchema,
  ChannelSchema,
  ChatTemplateSchema,
  CloneGoalRequestSchema,
  CommitSchema,
  CreateEnvironmentRequestSchema,
  EmailLayoutRequestSchema,
  EmailLayoutSchema,
  EmailTemplateSchema,
  EnvironmentDefaultsPreferenceSetSchema,
  EnvironmentDefaultsSchema,
  EnvironmentSchema,
  FeedbackRequestSchema,
  FeedbackSchema,
  GoalAttachmentRequestSchema,
  GoalRequestSchema,
  GoalResourceAttachmentSchema,
  GoalSchema,
  GuideActivationParamsSchema,
  GuideRequestSchema,
  GuideSchema,
  HeadlessAccountChallengeSchema,
  HeadlessAccountClaimRequestSchema,
  HeadlessAccountClaimSchema,
  HeadlessAccountCreateRequestSchema,
  HeadlessAccountSchema,
  HeadlessAccountStatusSchema,
  InAppFeedTemplateSchema,
  InlineIdentifyUserRequestSchema,
  ItemSchemaSchema,
  MemberSchema,
  MessageTypeRequestSchema,
  MessageTypeSchema,
  PageInfoSchema,
  PartialRequestSchema,
  PartialSchema,
  PreferenceCategoriesResponseSchema,
  PreferenceCategorySchema,
  PreviewEmailLayoutResponseSchema,
  PreviewPartialResponseSchema,
  PreviewTemplateResponseSchema,
  PreviewWorkflowTemplateResponseSchema,
  PromoteGroupSchema,
  PushTemplateSchema,
  RecipientReferenceSchema,
  ReusableRequestRequestSchema,
  ReusableRequestSchema,
  RunWorkflowResponseSchema,
  ShowWorkflowResponseSchema,
  SmsTemplateSchema,
  SourceEventsResponseSchema,
  SourceLogsResponseSchema,
  SourceProviderResponseSchema,
  SourceProvidersResponseSchema,
  SourceRehearseResponseSchema,
  SourceRequestSchema,
  SourceSchema,
  SourceStatusResponseSchema,
  SourcesResponseSchema,
  TagRequestSchema,
  TagSchema,
  TagsResponseSchema,
  TranslationRequestSchema,
  TranslationSchema,
  VariableSchema,
  WarehouseSchema,
  WarehouseSyncRequestSchema,
  WarehouseSyncRunSchema,
  WarehouseSyncSchema,
  WebhookRequestSchema,
  WebhookSchema,
  WhoamiResponseSchema,
  WorkflowRequestSchema,
  WorkflowSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1VariablesKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1VariablesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
            }),
          ),
          environment_values: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
              description:
                'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
            }),
          ),
          type: Schema.Literals(['public', 'secret']).annotate({
            description:
              'The type of the variable. Required, and it cannot be changed after the variable is created.',
          }),
          value: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VariablesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Goals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          annotate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(GoalSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description: 'A paginated list of Goal. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  condition: {
                    event: {
                      event_key: 'order.completed',
                      event_type: 'integration_source',
                      integration_source_key: 'stripe',
                      recipient_path: 'body.userId',
                    },
                    match_conditions: [
                      {
                        conditions: [
                          { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                        ],
                        operator: 'and',
                      },
                    ],
                  },
                  created_at: '2024-06-01T00:00:00Z',
                  description: 'Tracks when a trial user converts to paid',
                  environment: 'development',
                  key: 'trial-conversion',
                  name: 'Trial Conversion',
                  sha: 'abc123def456',
                  updated_at: '2024-06-01T00:00:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShowWorkflowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          workflow: WorkflowRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowSchema }).annotate({
          description: 'Wraps the Workflow response under the `workflow` key.',
          jsonSchemaExamples: [
            {
              workflow: {
                active: false,
                categories: ['marketing', 'black-friday'],
                conditions: {
                  all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                },
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'This is a dummy workflow for demo purposes.',
                environment: 'development',
                key: 'december-16-demo',
                name: 'december-16-demo',
                settings: { override_preferences: true },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    channel_type: 'in_app_feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ data.onboarding_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                    },
                    type: 'channel',
                  },
                  {
                    ref: 'delay_1',
                    settings: { delay_for: { unit: 'hours', value: 1 } },
                    type: 'delay',
                  },
                  {
                    channel_key: 'postmark',
                    channel_type: 'email',
                    ref: 'email_1',
                    template: {
                      html_body:
                        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                      settings: { layout_key: 'default' },
                      subject: 'Welcome to {{ vars.app_name }}!',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['onboarding', 'growth'],
                trigger_data_json_schema: {
                  properties: { onboarding_url: { type: 'string' } },
                  required: ['onboarding_url'],
                  type: 'object',
                },
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
                trigger_frequency: 'every_trigger',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsWorkflowKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
          workflow: WorkflowSchema,
        }).annotate({
          description: 'The response from archiving a workflow.',
          jsonSchemaExamples: [
            {
              result: 'success',
              workflow: {
                active: false,
                categories: ['marketing', 'black-friday'],
                conditions: {
                  all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                },
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'This is a dummy workflow for demo purposes.',
                environment: 'development',
                key: 'december-16-demo',
                name: 'december-16-demo',
                settings: { override_preferences: true },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    channel_type: 'in_app_feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ data.onboarding_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                    },
                    type: 'channel',
                  },
                  {
                    ref: 'delay_1',
                    settings: { delay_for: { unit: 'hours', value: 1 } },
                    type: 'delay',
                  },
                  {
                    channel_key: 'postmark',
                    channel_type: 'email',
                    ref: 'email_1',
                    template: {
                      html_body:
                        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                      settings: { layout_key: 'default' },
                      subject: 'Welcome to {{ vars.app_name }}!',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['onboarding', 'growth'],
                trigger_data_json_schema: {
                  properties: { onboarding_url: { type: 'string' } },
                  required: ['onboarding_url'],
                  type: 'object',
                },
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
                trigger_frequency: 'every_trigger',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CommitsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          partial_key: Schema.String,
          partial: PartialRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialSchema }).annotate({
          description: 'Wraps the Partial response under the `partial` key.',
          jsonSchemaExamples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                environment: 'development',
                icon_name: 'icon-name',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                inserted_at: '2021-01-01T00:00:00Z',
                key: 'my-partial',
                name: 'My Partial',
                type: 'html',
                updated_at: '2021-01-01T00:00:00Z',
                valid: true,
                visual_block_enabled: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelProviders: t.procedure
    .output(Schema.toStandardSchemaV1(ChannelProvidersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Whoami: t.procedure.output(Schema.toStandardSchemaV1(WhoamiResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Sources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('environment_settings'))),
          annotate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailLayoutsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          actor: Schema.optionalKey(
            Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'The actor to reference in the preview.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The data to pass to the layout for rendering.',
            }),
          ),
          email_layout: EmailLayoutRequestSchema,
          recipient: RecipientReferenceSchema,
          tenant: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The tenant to associate with the preview. Must not contain whitespace.',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                categories: Schema.optionalKey(
                  Schema.NullOr(Schema.Array(Schema.String)).annotate({
                    description: 'Workflow categories.',
                  }),
                ),
                key: Schema.String.annotate({ description: 'The workflow key.' }),
              }),
            ).annotate({
              description:
                'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreviewEmailLayoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          workflow: WorkflowRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowSchema }).annotate({
          description: 'Wraps the Workflow response under the `workflow` key.',
          jsonSchemaExamples: [
            {
              workflow: {
                active: false,
                categories: ['marketing', 'black-friday'],
                conditions: {
                  all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                },
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'This is a dummy workflow for demo purposes.',
                environment: 'development',
                key: 'december-16-demo',
                name: 'december-16-demo',
                settings: { override_preferences: true },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    channel_type: 'in_app_feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ data.onboarding_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                    },
                    type: 'channel',
                  },
                  {
                    ref: 'delay_1',
                    settings: { delay_for: { unit: 'hours', value: 1 } },
                    type: 'delay',
                  },
                  {
                    channel_key: 'postmark',
                    channel_type: 'email',
                    ref: 'email_1',
                    template: {
                      html_body:
                        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                      settings: { layout_key: 'default' },
                      subject: 'Welcome to {{ vars.app_name }}!',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['onboarding', 'growth'],
                trigger_data_json_schema: {
                  properties: { onboarding_url: { type: 'string' } },
                  required: ['onboarding_url'],
                  type: 'object',
                },
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
                trigger_frequency: 'every_trigger',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessageTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(MessageTypeSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of MessageType. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  archived_at: null,
                  created_at: '2021-01-01T00:00:00Z',
                  deleted_at: null,
                  description: 'Email message type',
                  environment: 'development',
                  icon_name: 'email',
                  key: 'email',
                  name: 'Email',
                  owner: 'user',
                  preview: '<div>Hello, world!</div>',
                  semver: '1.0.0',
                  sha: '1234567890',
                  updated_at: '2021-01-01T00:00:00Z',
                  valid: true,
                  variants: [
                    {
                      fields: [
                        {
                          key: 'text_field',
                          label: 'My text field',
                          settings: {
                            description: 'A description of the text field',
                            max_length: 100,
                            min_length: 10,
                            required: true,
                          },
                          type: 'text',
                        },
                      ],
                      key: 'default',
                      name: 'Default',
                    },
                  ],
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GoalsGoalKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          goal_key: Schema.String,
          annotate: Schema.optionalKey(Schema.Boolean),
          goal: GoalRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalSchema }).annotate({
          description: 'Wraps the Goal response under the `goal` key.',
          jsonSchemaExamples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                created_at: '2024-06-01T00:00:00Z',
                description: 'Tracks when a trial user converts to paid',
                environment: 'development',
                key: 'trial-conversion',
                name: 'Trial Conversion',
                sha: 'abc123def456',
                updated_at: '2024-06-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GoalsGoalKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving a goal.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Environments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(EnvironmentSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Environment. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  created_at: '2022-10-31T19:59:03Z',
                  deleted_at: null,
                  hide_pii_data: false,
                  label_color: '#000000',
                  last_commit_at: '2022-10-31T19:59:03Z',
                  name: 'Development',
                  order: 0,
                  owner: 'system',
                  slug: 'development',
                  updated_at: '2022-10-31T19:59:03Z',
                  visibility: 'visible',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Environments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentRequestSchema))
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving an asset.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(AssetSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Asset. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  asset_type: 'library_asset',
                  created_at: '2021-01-01T00:00:00Z',
                  filename: 'logo.png',
                  id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
                  mime_type: 'image/png',
                  updated_at: '2021-01-01T00:00:00Z',
                  url: 'https://assets.example.com/acc_123/proj_123/asset.png',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Assets: t.procedure
    .input(Schema.toStandardSchemaV1(AssetCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BroadcastsBroadcastKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          broadcast: BroadcastRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastSchema }).annotate({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['marketing', 'promotions'],
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'Holiday promotion broadcast for December',
                environment: 'development',
                key: 'december-promotion',
                name: 'December Promotion',
                scheduled_at: null,
                sent_at: null,
                settings: { is_commercial: true, override_preferences: false },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                status: 'draft',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'premium-users',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BroadcastsBroadcastKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving a broadcast.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Feedback: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedback: FeedbackSchema }).annotate({
          description: 'Wraps the Feedback response under the `feedback` key.',
          jsonSchemaExamples: [
            {
              feedback: {
                created_at: '2021-01-01T00:00:00Z',
                id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TemplatesPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          actor: Schema.optionalKey(
            Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'The actor to reference in the preview.',
            }),
          ),
          channel_type: Schema.Literals(['email', 'sms', 'push', 'chat', 'in_app_feed']).annotate({
            description: 'The channel type of the template to preview.',
          }),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The data to pass to the template for rendering.',
            }),
          ),
          layout: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                html_content: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
                  }),
                ),
                key: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The key of an existing email layout to use.',
                  }),
                ),
                text_content: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Inline text content for the layout.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
            }),
          ),
          recipient: RecipientReferenceSchema,
          template: Schema.Union([
            EmailTemplateSchema,
            SmsTemplateSchema,
            PushTemplateSchema,
            ChatTemplateSchema,
            InAppFeedTemplateSchema,
          ]).annotate({
            description: 'The template content to preview. Structure depends on channel_type.',
          }),
          tenant: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The tenant to associate with the preview. Must not contain whitespace.',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                categories: Schema.optionalKey(
                  Schema.NullOr(Schema.Array(Schema.String)).annotate({
                    description: 'Workflow categories.',
                  }),
                ),
                commercial: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Whether the workflow is marked as commercial messaging.',
                  }),
                ),
                key: Schema.String.annotate({ description: 'The workflow key.' }),
                override_preferences: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreviewTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guide_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          body: GuideActivationParamsSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideSchema }).annotate({
          description: 'Wraps the Guide response under the `guide` key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                active: true,
                archived_at: null,
                channel_key: 'in-app-guide',
                created_at: '2024-01-01T00:00:00Z',
                description: 'A guide to help users get started with the application',
                environment: 'development',
                key: 'getting-started',
                name: 'Getting Started Guide',
                semver: '0.0.1',
                sha: '1234567890',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                tags: ['onboarding', 'growth'],
                target_audience_key: null,
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
                type: 'banner',
                updated_at: '2024-01-01T00:00:00Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKeyDiscard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceSchema }).annotate({
          description: 'Wraps the Audience response under the `audience` key.',
          jsonSchemaExamples: [
            {
              audience: {
                created_at: '2024-01-15T10:30:00Z',
                description: 'Customers who signed up in the last 30 days.',
                environment: 'development',
                key: 'new-customers',
                name: 'New customers',
                segments: [
                  {
                    conditions: [
                      {
                        argument: '30_days_ago',
                        operator: 'greater_than',
                        property: 'recipient.created_at',
                      },
                    ],
                  },
                ],
                sha: 'a1b2c3d4e5f6',
                type: 'dynamic',
                updated_at: '2024-06-20T14:45:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsPromote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to_environment: Schema.String,
          branch: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Array(
                Schema.Literals([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promote_group: Schema.NullOr(PromoteGroupSchema).annotate({
            description: 'A summary of the promote, or null if there were no changes to promote.',
          }),
          result: Schema.String.annotate({
            description: 'The result of the promote operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from promoting all changes.',
          jsonSchemaExamples: [
            {
              promote_group: {
                actor: { email: 'john.doe@example.com', name: 'John Doe' },
                commit_count: 3,
                created_at: '2021-01-01T00:00:00Z',
                id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
                source: 'development',
                source_type: 'environment',
                to_environment: 'production',
              },
              result: 'success',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeyRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_sync_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
          description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
          jsonSchemaExamples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                created_at: '2026-10-01T12:00:00Z',
                description: 'Syncs users from the analytics warehouse',
                enabled: true,
                environment: 'development',
                frequency_minutes: 60,
                has_unpublished_changes: false,
                key: 'users',
                last_failure: null,
                last_published_at: '2026-11-01T12:00:00Z',
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                  { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                publish_error: null,
                sha: 'abc123def456',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                status: 'live',
                target: null,
                target_type: 'user',
                updated_at: '2026-11-01T12:00:00Z',
                version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                warehouse_key: 'analytics',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Guides: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(GuideSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Guide. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                  active: true,
                  archived_at: null,
                  channel_key: 'in-app-guide',
                  created_at: '2024-01-01T00:00:00Z',
                  description: 'A guide to help users get started with the application',
                  environment: 'development',
                  key: 'getting-started',
                  name: 'Getting Started Guide',
                  semver: '0.0.1',
                  sha: '1234567890',
                  steps: [
                    {
                      name: 'Welcome to the App',
                      ref: 'welcome-step',
                      schema_key: 'tooltip',
                      schema_semver: '1.0.0',
                      schema_variant_key: 'default',
                      values: { text_field: 'value' },
                    },
                  ],
                  tags: ['onboarding', 'growth'],
                  target_audience_key: null,
                  target_property_conditions: {
                    all: [
                      {
                        argument: 'some_property',
                        operator: 'equal_to',
                        variable: 'recipient.property',
                      },
                    ],
                  },
                  type: 'banner',
                  updated_at: '2024-01-01T00:00:00Z',
                  valid: true,
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(HeadlessAccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(HeadlessAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Audiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(AudienceSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Audience. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  created_at: '2024-01-15T10:30:00Z',
                  description: 'Customers who signed up in the last 30 days.',
                  environment: 'development',
                  key: 'new-customers',
                  name: 'New customers',
                  segments: [
                    {
                      conditions: [
                        {
                          argument: '30_days_ago',
                          operator: 'greater_than',
                          property: 'recipient.created_at',
                        },
                      ],
                    },
                  ],
                  sha: 'a1b2c3d4e5f6',
                  type: 'dynamic',
                  updated_at: '2024-06-20T14:45:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccountsChallenge: t.procedure
    .output(Schema.toStandardSchemaV1(HeadlessAccountChallengeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyDiscard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          jsonSchemaExamples: [
            {
              reusable_request: {
                created_at: '2021-01-01T00:00:00Z',
                description: 'Loads a user from the API.',
                environment: 'development',
                key: 'fetch-user',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                sha: 'abc123',
                type: 'http_fetch',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Translations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale_code: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(TranslationSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Translation. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  content: '{"hello":"Hello, world!"}',
                  format: 'json',
                  inserted_at: '2021-01-01T00:00:00Z',
                  locale_code: 'en',
                  namespace: 'my_app',
                  updated_at: '2021-01-01T00:00:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TranslationsLocaleCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale_code: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          namespace: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationSchema }).annotate({
          description: 'Wraps the Translation response under the `translation` key.',
          jsonSchemaExamples: [
            {
              translation: {
                content: '{"hello":"Hello, world!"}',
                format: 'json',
                inserted_at: '2021-01-01T00:00:00Z',
                locale_code: 'en',
                namespace: 'my_app',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TranslationsLocaleCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale_code: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          namespace: Schema.String,
          tenant: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          translation: TranslationRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationSchema }).annotate({
          description: 'Wraps the Translation response under the `translation` key.',
          jsonSchemaExamples: [
            {
              translation: {
                content: '{"hello":"Hello, world!"}',
                format: 'json',
                inserted_at: '2021-01-01T00:00:00Z',
                locale_code: 'en',
                namespace: 'my_app',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastSchema }).annotate({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['marketing', 'promotions'],
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'Holiday promotion broadcast for December',
                environment: 'development',
                key: 'december-promotion',
                name: 'December Promotion',
                scheduled_at: null,
                sent_at: null,
                settings: { is_commercial: true, override_preferences: false },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                status: 'draft',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'premium-users',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          goal_key: Schema.String,
          goal: GoalRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalSchema }).annotate({
          description: 'Wraps the Goal response under the `goal` key.',
          jsonSchemaExamples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                created_at: '2024-06-01T00:00:00Z',
                description: 'Tracks when a trial user converts to paid',
                environment: 'development',
                key: 'trial-conversion',
                name: 'Trial Conversion',
                sha: 'abc123def456',
                updated_at: '2024-06-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, tag: TagRequestSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: TagSchema }).annotate({
          description: 'Wraps the Tag response under the `tag` key.',
          jsonSchemaExamples: [
            {
              tag: {
                color: '#3B82F6',
                created_at: '2021-01-01T00:00:00Z',
                description: 'Billing-related workflows',
                name: 'billing',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesKeyRehearse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          payload: Schema.Unknown.annotate({
            description:
              "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceRehearseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Schemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(ItemSchemaSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of ItemSchema. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  item_id: 'accounts',
                  item_type: 'object',
                  properties: [
                    {
                      description: "The user's current billing plan.",
                      item_type: null,
                      key: 'plan',
                      preview_text: 'Enterprise',
                      type: 'string',
                      visible: true,
                    },
                  ],
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(ChannelGroupSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of ChannelGroup. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  channel_rules: [
                    {
                      channel: {
                        archived_at: null,
                        created_at: '2021-01-01T00:00:00Z',
                        custom_icon_url: null,
                        id: '01234567-89ab-cdef-0123-456789abcdef',
                        key: 'my-sendgrid-channel',
                        name: 'My Sendgrid Channel',
                        provider: 'sendgrid',
                        type: 'email',
                        updated_at: '2021-01-01T00:00:00Z',
                        visible_in: ['workflow', 'broadcast'],
                      },
                      created_at: '2021-01-01T00:00:00Z',
                      index: 0,
                      rule_type: 'always',
                      updated_at: '2021-01-01T00:00:00Z',
                    },
                  ],
                  channel_type: 'push',
                  created_at: '2021-01-01T00:00:00Z',
                  key: 'push-group',
                  name: 'Push Notification Group',
                  operator: 'any',
                  source: 'user',
                  updated_at: '2021-01-01T00:00:00Z',
                  visible_in: ['workflow', 'broadcast'],
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PartialsPartialKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          partial_key: Schema.String,
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          partial_key: Schema.String,
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          partial: PartialRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialSchema }).annotate({
          description: 'Wraps the Partial response under the `partial` key.',
          jsonSchemaExamples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                environment: 'development',
                icon_name: 'icon-name',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                inserted_at: '2021-01-01T00:00:00Z',
                key: 'my-partial',
                name: 'My Partial',
                type: 'html',
                updated_at: '2021-01-01T00:00:00Z',
                valid: true,
                visual_block_enabled: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PartialsPartialKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          partial_key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving a partial.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Variables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          type: Schema.optionalKey(Schema.Literals(['public', 'secret'])),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(VariableSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Variable. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  description: 'This is a description of my variable.',
                  environment_values: { development: 'dev_value', production: 'prod_value' },
                  inserted_at: '2021-01-01T00:00:00Z',
                  key: 'my_variable',
                  type: 'public',
                  updated_at: '2021-01-01T00:00:00Z',
                  value: 'my_value',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuidesGuideKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          guide_key: Schema.String,
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          guide_key: Schema.String,
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          guide: GuideRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideSchema }).annotate({
          description: 'Wraps the Guide response under the `guide` key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                active: true,
                archived_at: null,
                channel_key: 'in-app-guide',
                created_at: '2024-01-01T00:00:00Z',
                description: 'A guide to help users get started with the application',
                environment: 'development',
                key: 'getting-started',
                name: 'Getting Started Guide',
                semver: '0.0.1',
                sha: '1234567890',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                tags: ['onboarding', 'growth'],
                target_audience_key: null,
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
                type: 'banner',
                updated_at: '2024-01-01T00:00:00Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuidesGuideKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          guide_key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving a guide.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SourcesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          source: SourceRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: SourceSchema }).annotate({
          description: 'Wraps the Source response under the `source` key.',
          jsonSchemaExamples: [
            {
              source: {
                created_at: '2021-01-01T00:00:00Z',
                custom_image_url: null,
                description: 'Receives events from Segment.',
                environment_settings: {
                  development: {
                    mappings: [],
                    settings: {
                      endpoint: 'https://api.knock.app/integrations/receive/src_123',
                      enforce_idempotency: true,
                      enforce_verification: false,
                      event_type_path: 'body.event',
                      handle_identifies: true,
                      idempotency_key_path: 'body.messageId',
                      preprocess_script: { language: 'javascript', source: 'return event;' },
                      timestamp_path: 'body.timestamp',
                    },
                    updated_at: '2021-01-01T00:00:00Z',
                  },
                },
                key: 'segment-source',
                name: 'Segment Source',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SourcesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
          reusable_request: ReusableRequestRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          jsonSchemaExamples: [
            {
              reusable_request: {
                created_at: '2021-01-01T00:00:00Z',
                description: 'Loads a user from the API.',
                environment: 'development',
                key: 'fetch-user',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                sha: 'abc123',
                type: 'http_fetch',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsIdPromote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commit: CommitSchema, promote_group: PromoteGroupSchema }).annotate({
          description: 'Wraps the Commit response under the `commit` key.',
          jsonSchemaExamples: [
            {
              commit: {
                author: { email: 'john.doe@example.com', name: 'John Doe' },
                commit_message: 'This is a commit message',
                created_at: '2021-01-01T00:00:00Z',
                environment: 'development',
                id: '123e4567-e89b-12d3-a456-426614174000',
                promote_group_id: null,
                promoted_from_commit_id: null,
                resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
              },
              promote_group: {
                actor: { email: 'john.doe@example.com', name: 'John Doe' },
                commit_count: 3,
                created_at: '2021-01-01T00:00:00Z',
                id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
                source: 'development',
                source_type: 'environment',
                to_environment: 'production',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HeadlessAccountsStatus: t.procedure
    .output(Schema.toStandardSchemaV1(HeadlessAccountStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessageTypesMessageTypeKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          message_type: MessageTypeRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_type: MessageTypeSchema }).annotate({
          description: 'Wraps the MessageType response under the `message_type` key.',
          jsonSchemaExamples: [
            {
              message_type: {
                archived_at: null,
                created_at: '2021-01-01T00:00:00Z',
                deleted_at: null,
                description: 'Email message type',
                environment: 'development',
                icon_name: 'email',
                key: 'email',
                name: 'Email',
                owner: 'user',
                preview: '<div>Hello, world!</div>',
                semver: '1.0.0',
                sha: '1234567890',
                updated_at: '2021-01-01T00:00:00Z',
                valid: true,
                variants: [
                  {
                    fields: [
                      {
                        key: 'text_field',
                        label: 'My text field',
                        settings: {
                          description: 'A description of the text field',
                          max_length: 100,
                          min_length: 10,
                          required: true,
                        },
                        type: 'text',
                      },
                    ],
                    key: 'default',
                    name: 'Default',
                  },
                ],
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowSchema }).annotate({
          description: 'Wraps the Workflow response under the `workflow` key.',
          jsonSchemaExamples: [
            {
              workflow: {
                active: false,
                categories: ['marketing', 'black-friday'],
                conditions: {
                  all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                },
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'This is a dummy workflow for demo purposes.',
                environment: 'development',
                key: 'december-16-demo',
                name: 'december-16-demo',
                settings: { override_preferences: true },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    channel_type: 'in_app_feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ data.onboarding_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                    },
                    type: 'channel',
                  },
                  {
                    ref: 'delay_1',
                    settings: { delay_for: { unit: 'hours', value: 1 } },
                    type: 'delay',
                  },
                  {
                    channel_key: 'postmark',
                    channel_type: 'email',
                    ref: 'email_1',
                    template: {
                      html_body:
                        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                      settings: { layout_key: 'default' },
                      subject: 'Welcome to {{ vars.app_name }}!',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['onboarding', 'growth'],
                trigger_data_json_schema: {
                  properties: { onboarding_url: { type: 'string' } },
                  required: ['onboarding_url'],
                  type: 'object',
                },
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
                trigger_frequency: 'every_trigger',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Channels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('environment_settings'))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(ChannelSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Channel. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  archived_at: null,
                  created_at: '2021-01-01T00:00:00Z',
                  custom_icon_url: null,
                  id: '01234567-89ab-cdef-0123-456789abcdef',
                  key: 'my-sendgrid-channel',
                  name: 'My Sendgrid Channel',
                  provider: 'sendgrid',
                  type: 'email',
                  updated_at: '2021-01-01T00:00:00Z',
                  visible_in: ['workflow', 'broadcast'],
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
          hide_pii_data: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
            }),
          ),
          label_color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A 3- or 6-digit hex color code for the environment label in the dashboard.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentsEnvironmentSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Partials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(PartialSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Partial. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  content: '<p>Hello, world!</p>',
                  description: 'This is a test partial',
                  environment: 'development',
                  icon_name: 'icon-name',
                  input_schema: [
                    {
                      key: 'text_field',
                      label: 'My text field',
                      settings: {
                        description: 'A description of the text field',
                        max_length: 100,
                        min_length: 10,
                        required: true,
                      },
                      type: 'text',
                    },
                  ],
                  inserted_at: '2021-01-01T00:00:00Z',
                  key: 'my-partial',
                  name: 'My Partial',
                  type: 'html',
                  updated_at: '2021-01-01T00:00:00Z',
                  valid: true,
                  visual_block_enabled: true,
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelProvidersProviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ChannelProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_sync_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the sync runs on its schedule.' }),
          ),
          frequency_minutes: Schema.optionalKey(
            Schema.Literals([10, 15, 60, 360, 720, 1440]).annotate({
              description: 'How often the sync runs, in minutes.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
          description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
          jsonSchemaExamples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                created_at: '2026-10-01T12:00:00Z',
                description: 'Syncs users from the analytics warehouse',
                enabled: true,
                environment: 'development',
                frequency_minutes: 60,
                has_unpublished_changes: false,
                key: 'users',
                last_failure: null,
                last_published_at: '2026-11-01T12:00:00Z',
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                  { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                publish_error: null,
                sha: 'abc123def456',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                status: 'live',
                target: null,
                target_type: 'user',
                updated_at: '2026-11-01T12:00:00Z',
                version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                warehouse_key: 'analytics',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessageTypesMessageTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessageTypesMessageTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          message_type: MessageTypeRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_type: MessageTypeSchema }).annotate({
          description: 'Wraps the MessageType response under the `message_type` key.',
          jsonSchemaExamples: [
            {
              message_type: {
                archived_at: null,
                created_at: '2021-01-01T00:00:00Z',
                deleted_at: null,
                description: 'Email message type',
                environment: 'development',
                icon_name: 'email',
                key: 'email',
                name: 'Email',
                owner: 'user',
                preview: '<div>Hello, world!</div>',
                semver: '1.0.0',
                sha: '1234567890',
                updated_at: '2021-01-01T00:00:00Z',
                valid: true,
                variants: [
                  {
                    fields: [
                      {
                        key: 'text_field',
                        label: 'My text field',
                        settings: {
                          description: 'A description of the text field',
                          max_length: 100,
                          min_length: 10,
                          required: true,
                        },
                        type: 'text',
                      },
                    ],
                    key: 'default',
                    name: 'Default',
                  },
                ],
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MembersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MembersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudiencesAudienceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudienceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          audience_key: Schema.String,
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          audience: AudienceRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceSchema }).annotate({
          description: 'Wraps the Audience response under the `audience` key.',
          jsonSchemaExamples: [
            {
              audience: {
                created_at: '2024-01-15T10:30:00Z',
                description: 'Customers who signed up in the last 30 days.',
                environment: 'development',
                key: 'new-customers',
                name: 'New customers',
                segments: [
                  {
                    conditions: [
                      {
                        argument: '30_days_ago',
                        operator: 'greater_than',
                        property: 'recipient.created_at',
                      },
                    ],
                  },
                ],
                sha: 'a1b2c3d4e5f6',
                type: 'dynamic',
                updated_at: '2024-06-20T14:45:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesAudienceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving an audience.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          event_type: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(WebhookSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Webhook. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  active: true,
                  created_at: '2021-01-01T00:00:00Z',
                  description: 'My webhook endpoint',
                  event_types: ['message.sent', 'message.delivered'],
                  id: '01234567-89ab-cdef-0123-456789abcdef',
                  updated_at: '2021-01-01T00:00:00Z',
                  url: 'https://example.com/webhooks',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          webhook: WebhookRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook: WebhookSchema }).annotate({
          description: 'Wraps the Webhook response under the `webhook` key.',
          jsonSchemaExamples: [
            {
              webhook: {
                active: true,
                created_at: '2021-01-01T00:00:00Z',
                description: 'My webhook endpoint',
                event_types: ['message.sent', 'message.delivered'],
                id: '01234567-89ab-cdef-0123-456789abcdef',
                updated_at: '2021-01-01T00:00:00Z',
                url: 'https://example.com/webhooks',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyDiscard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          partial_key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialSchema }).annotate({
          description: 'Wraps the Partial response under the `partial` key.',
          jsonSchemaExamples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                environment: 'development',
                icon_name: 'icon-name',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                inserted_at: '2021-01-01T00:00:00Z',
                key: 'my-partial',
                name: 'My Partial',
                type: 'html',
                updated_at: '2021-01-01T00:00:00Z',
                valid: true,
                visual_block_enabled: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreferenceCenter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The preference center configuration document.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        }).annotate({
          description: 'The preference center configuration for a single environment.',
          jsonSchemaExamples: [
            {
              config: {
                body: 'Select which communications you’d like to receive from us.',
                rows: [
                  {
                    description: 'Receive promotional and non-essential notifications.',
                    name: 'Commercial messages',
                    type: 'commercial_subscribed',
                  },
                ],
                show_account_name: true,
                title: 'Manage preferences',
              },
              enabled: true,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PreferenceCenter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          config: Schema.Struct({}).annotate({
            description: 'The preference center configuration document.',
          }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The preference center configuration document.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        }).annotate({
          description: 'The preference center configuration for a single environment.',
          jsonSchemaExamples: [
            {
              config: {
                body: 'Select which communications you’d like to receive from us.',
                rows: [
                  {
                    description: 'Receive promotional and non-essential notifications.',
                    name: 'Commercial messages',
                    type: 'commercial_subscribed',
                  },
                ],
                show_account_name: true,
                title: 'Manage preferences',
              },
              enabled: true,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsIdRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commit: CommitSchema }).annotate({
          description: 'The response from reverting a commit, with the new commit under `commit`.',
          jsonSchemaExamples: [
            {
              commit: {
                author: { email: 'john.doe@example.com', name: 'John Doe' },
                commit_message: 'This is a commit message',
                created_at: '2021-01-01T00:00:00Z',
                environment: 'development',
                id: '123e4567-e89b-12d3-a456-426614174000',
                promote_group_id: null,
                promoted_from_commit_id: null,
                resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Commits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          promoted: Schema.optionalKey(Schema.Boolean),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Array(
                Schema.Literals([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
          promote_group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          promoted_from_environment: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(CommitSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Commit. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  author: { email: 'john.doe@example.com', name: 'John Doe' },
                  commit_message: 'This is a commit message',
                  created_at: '2021-01-01T00:00:00Z',
                  environment: 'development',
                  id: '123e4567-e89b-12d3-a456-426614174000',
                  promote_group_id: null,
                  promoted_from_commit_id: null,
                  resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Commits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Array(
                Schema.Literals([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the commit operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from committing all changes.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccountsClaim: t.procedure
    .input(Schema.toStandardSchemaV1(HeadlessAccountClaimRequestSchema))
    .output(Schema.toStandardSchemaV1(HeadlessAccountClaimSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehousesWarehouseKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WarehouseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSummary: t.procedure
    .output(Schema.toStandardSchemaV1(BillingSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(WarehouseSyncSchema).annotate({
            description: 'A list of entries.',
          }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of WarehouseSync. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  change_tracking: { last_modified_column: 'updated_at' },
                  created_at: '2026-10-01T12:00:00Z',
                  description: 'Syncs users from the analytics warehouse',
                  enabled: true,
                  environment: 'development',
                  frequency_minutes: 60,
                  has_unpublished_changes: false,
                  key: 'users',
                  last_failure: null,
                  last_published_at: '2026-11-01T12:00:00Z',
                  mappings: [
                    { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                    { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                    { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                  ],
                  name: 'Users',
                  primary_key_column: 'id',
                  publish_error: null,
                  sha: 'abc123def456',
                  source: {
                    mode: 'sql',
                    query: 'SELECT id, email, name, updated_at FROM analytics.users',
                  },
                  status: 'live',
                  target: null,
                  target_type: 'user',
                  updated_at: '2026-11-01T12:00:00Z',
                  version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                  warehouse_key: 'analytics',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SchemasItemType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.String,
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SchemasItemType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.String,
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastSchema }).annotate({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['marketing', 'promotions'],
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'Holiday promotion broadcast for December',
                environment: 'development',
                key: 'december-promotion',
                name: 'December Promotion',
                scheduled_at: null,
                sent_at: null,
                settings: { is_commercial: true, override_preferences: false },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                status: 'draft',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'premium-users',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReusableRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(ReusableRequestSchema).annotate({
            description: 'A list of entries.',
          }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of ReusableRequest. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  created_at: '2021-01-01T00:00:00Z',
                  description: 'Loads a user from the API.',
                  environment: 'development',
                  key: 'fetch-user',
                  name: 'Fetch user',
                  settings: {
                    body: null,
                    headers: [{ key: 'X-API-Key', value: '1234567890' }],
                    method: 'get',
                    query_params: [{ key: 'key', value: 'value' }],
                    response_path: null,
                    signing_key: null,
                    url: 'https://example.com',
                  },
                  sha: 'abc123',
                  type: 'http_fetch',
                  updated_at: '2021-01-01T00:00:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentSlugDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentDefaultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentSlugDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
          preference_set: EnvironmentDefaultsPreferenceSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentDefaultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Branches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(BranchSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Branch. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  created_at: '2022-10-31T19:59:03Z',
                  deleted_at: null,
                  last_commit_at: '2022-10-31T19:59:03Z',
                  slug: 'feature-branch',
                  updated_at: '2022-10-31T19:59:03Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          partial_key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialSchema }).annotate({
          description: 'Wraps the Partial response under the `partial` key.',
          jsonSchemaExamples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                environment: 'development',
                icon_name: 'icon-name',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                inserted_at: '2021-01-01T00:00:00Z',
                key: 'my-partial',
                name: 'My Partial',
                type: 'html',
                updated_at: '2021-01-01T00:00:00Z',
                valid: true,
                visual_block_enabled: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReusableRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          reusable_request: ReusableRequestRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          jsonSchemaExamples: [
            {
              reusable_request: {
                created_at: '2021-01-01T00:00:00Z',
                description: 'Loads a user from the API.',
                environment: 'development',
                key: 'fetch-user',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                sha: 'abc123',
                type: 'http_fetch',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving a reusable request.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreferenceCategories: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          action: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          actor_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Array(Schema.String.check(Schema.isUUID())),
            ]),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'account',
                'account_user',
                'api_key',
                'asset',
                'audience',
                'broadcast',
                'channel',
                'channel_group',
                'email_layout',
                'environment',
                'environment_defaults',
                'event_action_mapping',
                'external_audience',
                'goal',
                'guide',
                'guide_group',
                'invite',
                'member',
                'message_type',
                'object',
                'partial',
                'permission_group',
                'preference_category',
                'preference_center',
                'preference_center_domain',
                'reusable_request',
                'service_token',
                'signing_key',
                'source',
                'subscription',
                'tag',
                'translation',
                'user',
                'variable',
                'view',
                'webhook',
                'workflow',
              ]),
              Schema.Array(
                Schema.Literals([
                  'account',
                  'account_user',
                  'api_key',
                  'asset',
                  'audience',
                  'broadcast',
                  'channel',
                  'channel_group',
                  'email_layout',
                  'environment',
                  'environment_defaults',
                  'event_action_mapping',
                  'external_audience',
                  'goal',
                  'guide',
                  'guide_group',
                  'invite',
                  'member',
                  'message_type',
                  'object',
                  'partial',
                  'permission_group',
                  'preference_category',
                  'preference_center',
                  'preference_center_domain',
                  'reusable_request',
                  'service_token',
                  'signing_key',
                  'source',
                  'subscription',
                  'tag',
                  'translation',
                  'user',
                  'variable',
                  'view',
                  'webhook',
                  'workflow',
                ]),
              ),
            ]),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(AuditLogSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of AuditLog. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  action: 'workflow.updated',
                  actor: {
                    email: 'ada@example.com',
                    id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
                    name: 'Ada Lovelace',
                  },
                  agent_session_id: null,
                  environment: 'development',
                  id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
                  inserted_at: '2026-10-15T18:04:00Z',
                  ip_address: '203.0.113.10',
                  location: { city: 'New York', country_code: 'US', region_code: 'NY' },
                  project_id: '11111111-2222-3333-4444-555555555555',
                  request_id: 'req_01HZX',
                  request_source: 'dashboard',
                  resource: {
                    id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
                    identifier: 'welcome',
                    type: 'workflow',
                  },
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailLayoutsEmailLayoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_layout_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailLayoutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailLayoutsEmailLayoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_layout_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(Schema.Boolean),
          email_layout: EmailLayoutRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_layout: EmailLayoutSchema }).annotate({
          description: 'Wraps the EmailLayout response under the `email_layout` key.',
          jsonSchemaExamples: [
            {
              email_layout: {
                branding_overrides: {
                  dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                  dark_primary_color: '#1A1A2E',
                  dark_primary_color_contrast: '#FFFFFF',
                  primary_color: '#4F46E5',
                  primary_color_contrast: '#FFFFFF',
                },
                created_at: '2021-01-01T00:00:00Z',
                environment: 'development',
                footer_links: [{ text: 'Example', url: 'http://example.com' }],
                html_layout: '<html><body>Hello, world!</body></html>',
                key: 'transactional',
                name: 'Transactional',
                sha: '1234567890',
                text_layout: 'Hello, world!',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
          resource_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          attachment: GoalAttachmentRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attachment: GoalResourceAttachmentSchema }).annotate({
          description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
          jsonSchemaExamples: [
            {
              attachment: {
                attribution_window_days: 7,
                goal_key: 'trial-conversion',
                resource_key: 'trial-onboarding',
                resource_type: 'workflow',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
          resource_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the detach operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from detaching a goal.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          recipient: Schema.StructWithRest(
            Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the user.' }) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))),
            )
            .annotate({ description: 'The user to run the broadcast for.' }),
          settings: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                sandbox_mode: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
                  }),
                ),
                skip_delay: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether to skip delay steps during the run.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['sandbox_mode', 'skip_delay'].includes(key)),
                ),
              )
              .annotate({ description: 'Settings that control how the broadcast run executes.' }),
          ),
          step_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
            }),
          ),
          tenant: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The tenant to associate the broadcast run with. Must not contain whitespace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BroadcastRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PartialsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
            }),
          ),
          layout: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The key of an existing email layout to use.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
            }),
          ),
          partial: PartialRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreviewPartialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssetsUploads: t.procedure
    .input(Schema.toStandardSchemaV1(AssetUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetUploadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Warehouses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(WarehouseSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Warehouse. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  connection_error: null,
                  connection_settings: {
                    database: 'ANALYTICS',
                    host: 'acme.snowflakecomputing.com',
                    port: 443,
                    username: 'KNOCK',
                  },
                  connection_status: 'connected',
                  created_at: '2026-10-01T12:00:00Z',
                  key: 'analytics',
                  last_tested_at: '2026-11-01T12:00:00Z',
                  name: 'Analytics',
                  type: 'snowflake',
                  updated_at: '2026-11-01T12:00:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailLayoutsEmailLayoutKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_layout_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          email_layout: EmailLayoutRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_layout: EmailLayoutSchema }).annotate({
          description: 'Wraps the EmailLayout response under the `email_layout` key.',
          jsonSchemaExamples: [
            {
              email_layout: {
                branding_overrides: {
                  dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                  dark_primary_color: '#1A1A2E',
                  dark_primary_color_contrast: '#FFFFFF',
                  primary_color: '#4F46E5',
                  primary_color_contrast: '#FFFFFF',
                },
                created_at: '2021-01-01T00:00:00Z',
                environment: 'development',
                footer_links: [{ text: 'Example', url: 'http://example.com' }],
                html_layout: '<html><body>Hello, world!</body></html>',
                key: 'transactional',
                name: 'Transactional',
                sha: '1234567890',
                text_layout: 'Hello, world!',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestSchema }).annotate({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          jsonSchemaExamples: [
            {
              reusable_request: {
                created_at: '2021-01-01T00:00:00Z',
                description: 'Loads a user from the API.',
                environment: 'development',
                key: 'fetch-user',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                sha: 'abc123',
                type: 'http_fetch',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Members: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(MemberSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Member. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  created_at: '2024-01-15T10:30:00Z',
                  id: 'd4b8e8e0-1234-5678-9abc-def012345678',
                  role: 'admin',
                  updated_at: '2024-06-20T14:45:00Z',
                  user: {
                    avatar_url: 'https://www.gravatar.com/avatar/abc123',
                    created_at: '2024-01-10T08:00:00Z',
                    email: 'jane@example.com',
                    id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
                    name: 'Jane Doe',
                    updated_at: '2024-06-18T12:00:00Z',
                  },
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          step_ref: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          actor: Schema.optionalKey(
            Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'The actor to reference in the the workflow run.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The data to pass to the workflow template for rendering.',
            }),
          ),
          recipient: RecipientReferenceSchema,
          tenant: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The tenant to associate the workflow with. Must not contain whitespace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreviewWorkflowTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TranslationsLocaleCodeValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale_code: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          translation: TranslationRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationSchema }).annotate({
          description: 'Wraps the Translation response under the `translation` key.',
          jsonSchemaExamples: [
            {
              translation: {
                content: '{"hello":"Hello, world!"}',
                format: 'json',
                inserted_at: '2021-01-01T00:00:00Z',
                locale_code: 'en',
                namespace: 'my_app',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncsWarehouseSyncKeyRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_sync_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(WarehouseSyncRunSchema).annotate({
            description: 'A list of entries.',
          }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  ended_at: '2026-11-01T12:02:30Z',
                  error: null,
                  id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
                  load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
                  records_errored: 0,
                  records_processed: 1200,
                  rows_applied: 1200,
                  rows_failed: 0,
                  started_at: '2026-11-01T12:00:05Z',
                  status: 'completed',
                  submitted_at: '2026-11-01T12:00:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PreferenceCategoriesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ preference_category: PreferenceCategorySchema }).annotate({
          description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
          jsonSchemaExamples: [
            {
              preference_category: {
                created_at: '2021-01-01T00:00:00Z',
                name: 'billing',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PreferenceCategoriesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BranchesBranchSlugRebase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Broadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(BroadcastSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Broadcast. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  categories: ['marketing', 'promotions'],
                  created_at: '2022-12-16T19:07:50.027113Z',
                  description: 'Holiday promotion broadcast for December',
                  environment: 'development',
                  key: 'december-promotion',
                  name: 'December Promotion',
                  scheduled_at: null,
                  sent_at: null,
                  settings: { is_commercial: true, override_preferences: false },
                  sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                  status: 'draft',
                  steps: [
                    {
                      channel_key: 'in-app-feed',
                      description: 'Main in-app feed',
                      name: 'In-app step',
                      ref: 'in_app_feed_1',
                      template: {
                        action_url: '{{ vars.app_url }}',
                        markdown_body: 'Hello **{{ recipient.name }}**',
                      },
                      type: 'channel',
                    },
                  ],
                  tags: ['in-review'],
                  target_audience_key: 'premium-users',
                  updated_at: '2023-02-08T22:15:19.846681Z',
                  valid: true,
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(WorkflowSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of Workflow. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  active: false,
                  categories: ['marketing', 'black-friday'],
                  conditions: {
                    all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                  },
                  created_at: '2022-12-16T19:07:50.027113Z',
                  description: 'This is a dummy workflow for demo purposes.',
                  environment: 'development',
                  key: 'december-16-demo',
                  name: 'december-16-demo',
                  settings: { override_preferences: true },
                  sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                  steps: [
                    {
                      channel_key: 'in-app-feed',
                      channel_type: 'in_app_feed',
                      description: 'Main in-app feed',
                      name: 'In-app step',
                      ref: 'in_app_feed_1',
                      template: {
                        action_url: '{{ data.onboarding_url }}',
                        markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                      },
                      type: 'channel',
                    },
                    {
                      ref: 'delay_1',
                      settings: { delay_for: { unit: 'hours', value: 1 } },
                      type: 'delay',
                    },
                    {
                      channel_key: 'postmark',
                      channel_type: 'email',
                      ref: 'email_1',
                      template: {
                        html_body:
                          "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                        settings: { layout_key: 'default' },
                        subject: 'Welcome to {{ vars.app_name }}!',
                      },
                      type: 'channel',
                    },
                  ],
                  tags: ['onboarding', 'growth'],
                  trigger_data_json_schema: {
                    properties: { onboarding_url: { type: 'string' } },
                    required: ['onboarding_url'],
                    type: 'object',
                  },
                  trigger_events: [
                    {
                      audience_action_type: 'member_added',
                      audience_key: 'pro-users',
                      type: 'audience',
                    },
                  ],
                  trigger_frequency: 'every_trigger',
                  updated_at: '2023-02-08T22:15:19.846681Z',
                  valid: true,
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyDiscard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowSchema }).annotate({
          description: 'Wraps the Workflow response under the `workflow` key.',
          jsonSchemaExamples: [
            {
              workflow: {
                active: false,
                categories: ['marketing', 'black-friday'],
                conditions: {
                  all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                },
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'This is a dummy workflow for demo purposes.',
                environment: 'development',
                key: 'december-16-demo',
                name: 'december-16-demo',
                settings: { override_preferences: true },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    channel_type: 'in_app_feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ data.onboarding_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                    },
                    type: 'channel',
                  },
                  {
                    ref: 'delay_1',
                    settings: { delay_for: { unit: 'hours', value: 1 } },
                    type: 'delay',
                  },
                  {
                    channel_key: 'postmark',
                    channel_type: 'email',
                    ref: 'email_1',
                    template: {
                      html_body:
                        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                      settings: { layout_key: 'default' },
                      subject: 'Welcome to {{ vars.app_name }}!',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['onboarding', 'growth'],
                trigger_data_json_schema: {
                  properties: { onboarding_url: { type: 'string' } },
                  required: ['onboarding_url'],
                  type: 'object',
                },
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
                trigger_frequency: 'every_trigger',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guide_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          guide: GuideRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideSchema }).annotate({
          description: 'Wraps the Guide response under the `guide` key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                active: true,
                archived_at: null,
                channel_key: 'in-app-guide',
                created_at: '2024-01-01T00:00:00Z',
                description: 'A guide to help users get started with the application',
                environment: 'development',
                key: 'getting-started',
                name: 'Getting Started Guide',
                semver: '0.0.1',
                sha: '1234567890',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                tags: ['onboarding', 'growth'],
                target_audience_key: null,
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
                type: 'banner',
                updated_at: '2024-01-01T00:00:00Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          actor: Schema.optionalKey(
            Schema.Union([
              RecipientReferenceSchema,
              InlineIdentifyUserRequestSchema,
              Schema.NullOr(Schema.Unknown),
            ]).annotate({ description: 'The actor to reference in the the workflow run.' }),
          ),
          cancellation_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A key to cancel the workflow run.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
            }),
          ),
          recipients: Schema.Array(
            Schema.Union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema]),
          ).annotate({
            description:
              'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
          }),
          step_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
            }),
          ),
          tenant: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tenant to associate the workflow run with. Must not contain whitespace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeySend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          send_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
              jsonSchemaExamples: ['2024-03-20T10:00:00Z'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastSchema }).annotate({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['marketing', 'promotions'],
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'Holiday promotion broadcast for December',
                environment: 'development',
                key: 'december-promotion',
                name: 'December Promotion',
                scheduled_at: null,
                sent_at: null,
                settings: { is_commercial: true, override_preferences: false },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                status: 'draft',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'premium-users',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyDiscard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          guide_key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideSchema }).annotate({
          description: 'Wraps the Guide response under the `guide` key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                active: true,
                archived_at: null,
                channel_key: 'in-app-guide',
                created_at: '2024-01-01T00:00:00Z',
                description: 'A guide to help users get started with the application',
                environment: 'development',
                key: 'getting-started',
                name: 'Getting Started Guide',
                semver: '0.0.1',
                sha: '1234567890',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                tags: ['onboarding', 'growth'],
                target_audience_key: null,
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
                type: 'banner',
                updated_at: '2024-01-01T00:00:00Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          broadcast: BroadcastRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastSchema }).annotate({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          jsonSchemaExamples: [
            {
              broadcast: {
                categories: ['marketing', 'promotions'],
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'Holiday promotion broadcast for December',
                environment: 'development',
                key: 'december-promotion',
                name: 'December Promotion',
                scheduled_at: null,
                sent_at: null,
                settings: { is_commercial: true, override_preferences: false },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                status: 'draft',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'premium-users',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          guide_key: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideSchema }).annotate({
          description: 'Wraps the Guide response under the `guide` key.',
          jsonSchemaExamples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                active: true,
                archived_at: null,
                channel_key: 'in-app-guide',
                created_at: '2024-01-01T00:00:00Z',
                description: 'A guide to help users get started with the application',
                environment: 'development',
                key: 'getting-started',
                name: 'Getting Started Guide',
                semver: '0.0.1',
                sha: '1234567890',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                tags: ['onboarding', 'growth'],
                target_audience_key: null,
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
                type: 'banner',
                updated_at: '2024-01-01T00:00:00Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SchemasItemTypeValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.String,
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelGroupsChannelGroupKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ChannelGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ChannelGroupsChannelGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_group_key: Schema.String,
          channel_group: ChannelGroupRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_group: ChannelGroupSchema }).annotate({
          description: 'Wraps the ChannelGroup response under the `channel_group` key.',
          jsonSchemaExamples: [
            {
              channel_group: {
                channel_rules: [
                  {
                    channel: {
                      archived_at: null,
                      created_at: '2021-01-01T00:00:00Z',
                      custom_icon_url: null,
                      id: '01234567-89ab-cdef-0123-456789abcdef',
                      key: 'my-sendgrid-channel',
                      name: 'My Sendgrid Channel',
                      provider: 'sendgrid',
                      type: 'email',
                      updated_at: '2021-01-01T00:00:00Z',
                      visible_in: ['workflow', 'broadcast'],
                    },
                    created_at: '2021-01-01T00:00:00Z',
                    index: 0,
                    rule_type: 'always',
                    updated_at: '2021-01-01T00:00:00Z',
                  },
                ],
                channel_type: 'push',
                created_at: '2021-01-01T00:00:00Z',
                key: 'push-group',
                name: 'Push Notification Group',
                operator: 'any',
                source: 'user',
                updated_at: '2021-01-01T00:00:00Z',
                visible_in: ['workflow', 'broadcast'],
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ChannelGroupsChannelGroupKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_sync_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          warehouse_sync: WarehouseSyncRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
          description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
          jsonSchemaExamples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                target_type: 'user',
                warehouse_key: 'analytics',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceProviders: t.procedure
    .output(Schema.toStandardSchemaV1(SourceProvidersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          audience_key: Schema.String,
          audience: AudienceRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceSchema }).annotate({
          description: 'Wraps the Audience response under the `audience` key.',
          jsonSchemaExamples: [
            {
              audience: {
                created_at: '2024-01-15T10:30:00Z',
                description: 'Customers who signed up in the last 30 days.',
                environment: 'development',
                key: 'new-customers',
                name: 'New customers',
                segments: [
                  {
                    conditions: [
                      {
                        argument: '30_days_ago',
                        operator: 'greater_than',
                        property: 'recipient.created_at',
                      },
                    ],
                  },
                ],
                sha: 'a1b2c3d4e5f6',
                type: 'dynamic',
                updated_at: '2024-06-20T14:45:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tags: t.procedure.output(Schema.toStandardSchemaV1(TagsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PreferenceCenterReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The preference center configuration document.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        }).annotate({
          description: 'The preference center configuration for a single environment.',
          jsonSchemaExamples: [
            {
              config: {
                body: 'Select which communications you’d like to receive from us.',
                rows: [
                  {
                    description: 'Receive promotional and non-essential notifications.',
                    name: 'Commercial messages',
                    type: 'commercial_subscribed',
                  },
                ],
                show_account_name: true,
                title: 'Manage preferences',
              },
              enabled: true,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiKeysExchange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          type: Schema.Literals(['secret', 'public']).pipe(
            Schema.withDecodingDefault(Effect.succeed('secret')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({
            description: 'The API key exchanged from the service token, of the requested `type`.',
          }),
        }).annotate({
          description: 'Returns an API key that can be used to make requests to the public API.',
          jsonSchemaExamples: [{ api_key: 'sk_1234567890' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          webhook: WebhookRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook: WebhookSchema }).annotate({
          description: 'Wraps the Webhook response under the `webhook` key.',
          jsonSchemaExamples: [
            {
              webhook: {
                active: true,
                created_at: '2021-01-01T00:00:00Z',
                description: 'My webhook endpoint',
                event_types: ['message.sent', 'message.delivered'],
                id: '01234567-89ab-cdef-0123-456789abcdef',
                updated_at: '2021-01-01T00:00:00Z',
                url: 'https://example.com/webhooks',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.String.annotate({
            description: 'The result of the archive operation.',
            jsonSchemaExamples: ['success'],
          }),
        }).annotate({
          description: 'The response from archiving a webhook.',
          jsonSchemaExamples: [{ result: 'success' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncsWarehouseSyncKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_sync_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WarehouseSyncSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_sync_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          commit: Schema.optionalKey(Schema.Boolean),
          commit_message: Schema.optionalKey(Schema.String),
          warehouse_sync: WarehouseSyncRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncSchema }).annotate({
          description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
          jsonSchemaExamples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                created_at: '2026-10-01T12:00:00Z',
                description: 'Syncs users from the analytics warehouse',
                enabled: true,
                environment: 'development',
                frequency_minutes: 60,
                has_unpublished_changes: false,
                key: 'users',
                last_failure: null,
                last_published_at: '2026-11-01T12:00:00Z',
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                  { on_null: 'preserve', source_column: 'name', target_field: 'name' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                publish_error: null,
                sha: 'abc123def456',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                status: 'live',
                target: null,
                target_type: 'user',
                updated_at: '2026-11-01T12:00:00Z',
                version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
                warehouse_key: 'analytics',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GoalsGoalKeyClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          goal_key: Schema.String,
          clone: CloneGoalRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalSchema }).annotate({
          description: 'Wraps the Goal response under the `goal` key.',
          jsonSchemaExamples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                created_at: '2024-06-01T00:00:00Z',
                description: 'Tracks when a trial user converts to paid',
                environment: 'development',
                key: 'trial-conversion',
                name: 'Trial Conversion',
                sha: 'abc123def456',
                updated_at: '2024-06-01T00:00:00Z',
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          status: Schema.Boolean.annotate({
            description:
              'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowSchema }).annotate({
          description: 'Wraps the Workflow response under the `workflow` key.',
          jsonSchemaExamples: [
            {
              workflow: {
                active: false,
                categories: ['marketing', 'black-friday'],
                conditions: {
                  all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
                },
                created_at: '2022-12-16T19:07:50.027113Z',
                description: 'This is a dummy workflow for demo purposes.',
                environment: 'development',
                key: 'december-16-demo',
                name: 'december-16-demo',
                settings: { override_preferences: true },
                sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    channel_type: 'in_app_feed',
                    description: 'Main in-app feed',
                    name: 'In-app step',
                    ref: 'in_app_feed_1',
                    template: {
                      action_url: '{{ data.onboarding_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                    },
                    type: 'channel',
                  },
                  {
                    ref: 'delay_1',
                    settings: { delay_for: { unit: 'hours', value: 1 } },
                    type: 'delay',
                  },
                  {
                    channel_key: 'postmark',
                    channel_type: 'email',
                    ref: 'email_1',
                    template: {
                      html_body:
                        "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                      settings: { layout_key: 'default' },
                      subject: 'Welcome to {{ vars.app_name }}!',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['onboarding', 'growth'],
                trigger_data_json_schema: {
                  properties: { onboarding_url: { type: 'string' } },
                  required: ['onboarding_url'],
                  type: 'object',
                },
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
                trigger_frequency: 'every_trigger',
                updated_at: '2023-02-08T22:15:19.846681Z',
                valid: true,
              },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelsChannelKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channel_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailLayouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(Schema.Boolean),
          hide_uncommitted_changes: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.Array(EmailLayoutSchema).annotate({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        }).annotate({
          description:
            'A paginated list of EmailLayout. Contains a list of entries and page information.',
          jsonSchemaExamples: [
            {
              entries: [
                {
                  branding_overrides: {
                    dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                    dark_primary_color: '#1A1A2E',
                    dark_primary_color_contrast: '#FFFFFF',
                    primary_color: '#4F46E5',
                    primary_color_contrast: '#FFFFFF',
                  },
                  created_at: '2021-01-01T00:00:00Z',
                  environment: 'development',
                  footer_links: [{ text: 'Example', url: 'http://example.com' }],
                  html_layout: '<html><body>Hello, world!</body></html>',
                  key: 'transactional',
                  name: 'Transactional',
                  sha: '1234567890',
                  text_layout: 'Hello, world!',
                  updated_at: '2021-01-01T00:00:00Z',
                },
              ],
              page_info: { after: null, before: null, page_size: 25 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceProvidersKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'branding',
                'default_action_mappings',
                'example_payloads',
                'preprocessing_script',
                'static_fields',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BranchesBranchSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BranchesBranchSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          date: Schema.optionalKey(Schema.String),
          starting_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          event: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('actions'))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GoalsGoalKeyAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.Array(GoalResourceAttachmentSchema).annotate({
            description: "The goal's attachments in the environment.",
          }),
        }).annotate({
          description: "The goal's attachments in the environment.",
          jsonSchemaExamples: [
            {
              attachments: [
                {
                  attribution_window_days: 7,
                  goal_key: 'trial-conversion',
                  resource_key: 'trial-onboarding',
                  resource_type: 'workflow',
                },
              ],
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
