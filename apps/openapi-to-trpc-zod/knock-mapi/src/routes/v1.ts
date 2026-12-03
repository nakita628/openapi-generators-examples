import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ key: z.string() }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1VariablesKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
          })
          .exactOptional(),
        environment_values: z
          .record(z.string(), z.string().nullable())
          .meta({
            description:
              'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
          })
          .exactOptional(),
        type: z
          .enum(['public', 'secret'])
          .meta({
            description:
              'The type of the variable. Required, and it cannot be changed after the variable is created.',
          }),
        value: z
          .string()
          .nullable()
          .meta({
            description:
              'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
          })
          .exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VariablesKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Goals: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        annotate: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(GoalSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description: 'A paginated list of Goal. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowKey: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(ShowWorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKey: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        workflow: WorkflowRequestSchema,
      }),
    )
    .output(
      z.object({ workflow: WorkflowSchema }).meta({
        description: 'Wraps the Workflow response under the `workflow` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsWorkflowKey: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
          workflow: WorkflowSchema,
        })
        .meta({
          description: 'The response from archiving a workflow.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CommitsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyStatus: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(SourceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyValidate: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        partial_key: z.string(),
        partial: PartialRequestSchema,
      }),
    )
    .output(
      z
        .object({ partial: PartialSchema })
        .meta({
          description: 'Wraps the Partial response under the `partial` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelProviders: t.procedure.output(ChannelProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Whoami: t.procedure.output(WhoamiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Sources: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        include: z.array(z.literal('environment_settings')).exactOptional(),
        annotate: z.boolean().exactOptional(),
      }),
    )
    .output(SourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmailLayoutsPreview: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        actor: z
          .union([RecipientReferenceSchema, z.any().nullable()])
          .meta({ description: 'The actor to reference in the preview.' })
          .exactOptional(),
        data: z
          .any()
          .meta({ description: 'The data to pass to the layout for rendering.' })
          .exactOptional(),
        email_layout: EmailLayoutRequestSchema,
        recipient: RecipientReferenceSchema,
        tenant: z
          .string()
          .nullable()
          .meta({
            description: 'The tenant to associate with the preview. Must not contain whitespace.',
          })
          .exactOptional(),
        workflow: z
          .object({
            categories: z
              .array(z.string())
              .nullable()
              .meta({ description: 'Workflow categories.' })
              .exactOptional(),
            key: z.string().meta({ description: 'The workflow key.' }),
          })
          .nullable()
          .meta({
            description:
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          })
          .exactOptional(),
      }),
    )
    .output(PreviewEmailLayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyValidate: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        workflow: WorkflowRequestSchema,
      }),
    )
    .output(
      z.object({ workflow: WorkflowSchema }).meta({
        description: 'Wraps the Workflow response under the `workflow` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessageTypes: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(MessageTypeSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of MessageType. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GoalsGoalKey: t.procedure
    .input(
      z.object({
        goal_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
      }),
    )
    .output(GoalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        goal_key: z.string(),
        annotate: z.boolean().exactOptional(),
        goal: GoalRequestSchema,
      }),
    )
    .output(
      z
        .object({ goal: GoalSchema })
        .meta({
          description: 'Wraps the Goal response under the `goal` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GoalsGoalKey: t.procedure
    .input(
      z.object({
        goal_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving a goal.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Environments: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(EnvironmentSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Environment. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Environments: t.procedure
    .input(CreateEnvironmentRequestSchema)
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(z.object({ asset_id: z.uuid() }))
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving an asset.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(AssetSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Asset. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Assets: t.procedure
    .input(AssetCreateRequestSchema)
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BroadcastsBroadcastKey: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(BroadcastSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKey: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        broadcast: BroadcastRequestSchema,
      }),
    )
    .output(
      z
        .object({ broadcast: BroadcastSchema })
        .meta({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BroadcastsBroadcastKey: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving a broadcast.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Feedback: t.procedure
    .input(FeedbackRequestSchema)
    .output(
      z
        .object({ feedback: FeedbackSchema })
        .meta({
          description: 'Wraps the Feedback response under the `feedback` key.',
          examples: [
            {
              feedback: {
                created_at: '2021-01-01T00:00:00Z',
                id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
              },
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TemplatesPreview: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        actor: z
          .union([RecipientReferenceSchema, z.any().nullable()])
          .meta({ description: 'The actor to reference in the preview.' })
          .exactOptional(),
        channel_type: z
          .enum(['email', 'sms', 'push', 'chat', 'in_app_feed'])
          .meta({ description: 'The channel type of the template to preview.' }),
        data: z
          .any()
          .meta({ description: 'The data to pass to the template for rendering.' })
          .exactOptional(),
        layout: z
          .object({
            html_content: z
              .string()
              .nullable()
              .meta({
                description:
                  'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
              })
              .exactOptional(),
            key: z
              .string()
              .nullable()
              .meta({ description: 'The key of an existing email layout to use.' })
              .exactOptional(),
            text_content: z
              .string()
              .nullable()
              .meta({ description: 'Inline text content for the layout.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
          })
          .exactOptional(),
        recipient: RecipientReferenceSchema,
        template: z
          .union([
            EmailTemplateSchema,
            SmsTemplateSchema,
            PushTemplateSchema,
            ChatTemplateSchema,
            InAppFeedTemplateSchema,
          ])
          .meta({
            description: 'The template content to preview. Structure depends on channel_type.',
          }),
        tenant: z
          .string()
          .nullable()
          .meta({
            description: 'The tenant to associate with the preview. Must not contain whitespace.',
          })
          .exactOptional(),
        workflow: z
          .object({
            categories: z
              .array(z.string())
              .nullable()
              .meta({ description: 'Workflow categories.' })
              .exactOptional(),
            commercial: z
              .boolean()
              .nullable()
              .meta({ description: 'Whether the workflow is marked as commercial messaging.' })
              .exactOptional(),
            key: z.string().meta({ description: 'The workflow key.' }),
            override_preferences: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
          })
          .exactOptional(),
      }),
    )
    .output(PreviewTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyActivate: t.procedure
    .input(
      z.object({
        guide_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        body: GuideActivationParamsSchema,
      }),
    )
    .output(
      z
        .object({ guide: GuideSchema })
        .meta({
          description: 'Wraps the Guide response under the `guide` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKeyDiscard: t.procedure
    .input(
      z.object({
        audience_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ audience: AudienceSchema })
        .meta({
          description: 'Wraps the Audience response under the `audience` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsPromote: t.procedure
    .input(
      z.object({
        to_environment: z.string(),
        branch: z.string().exactOptional(),
        resource_type: z
          .xor([
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            z.array(
              z.enum([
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
          ])
          .exactOptional(),
        resource_id: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          promote_group: PromoteGroupSchema.nullable().meta({
            description: 'A summary of the promote, or null if there were no changes to promote.',
          }),
          result: z
            .string()
            .meta({ description: 'The result of the promote operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from promoting all changes.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeyRun: t.procedure
    .input(
      z.object({
        warehouse_sync_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ warehouse_sync: WarehouseSyncSchema }).meta({
        description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Guides: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(GuideSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Guide. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccounts: t.procedure
    .input(HeadlessAccountCreateRequestSchema)
    .output(HeadlessAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Audiences: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(AudienceSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Audience. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccountsChallenge: t.procedure
    .output(HeadlessAccountChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyDiscard: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        reusable_request_key: z.string().meta({ examples: ['fetch-user'] }),
      }),
    )
    .output(
      z
        .object({ reusable_request: ReusableRequestSchema })
        .meta({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Translations: t.procedure
    .input(
      z.object({
        locale_code: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        format: z.enum(['json', 'po']).exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(TranslationSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Translation. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TranslationsLocaleCode: t.procedure
    .input(
      z.object({
        locale_code: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        format: z.enum(['json', 'po']).exactOptional(),
        namespace: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({ translation: TranslationSchema })
        .meta({
          description: 'Wraps the Translation response under the `translation` key.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TranslationsLocaleCode: t.procedure
    .input(
      z.object({
        locale_code: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        namespace: z.string(),
        tenant: z.string().exactOptional(),
        format: z.enum(['json', 'po']).exactOptional(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        translation: TranslationRequestSchema,
      }),
    )
    .output(
      z
        .object({ translation: TranslationSchema })
        .meta({
          description: 'Wraps the Translation response under the `translation` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyUnarchive: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ broadcast: BroadcastSchema })
        .meta({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKeyValidate: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        goal_key: z.string(),
        goal: GoalRequestSchema,
      }),
    )
    .output(
      z
        .object({ goal: GoalSchema })
        .meta({
          description: 'Wraps the Goal response under the `goal` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsName: t.procedure
    .input(z.object({ name: z.string(), tag: TagRequestSchema }))
    .output(
      z
        .object({ tag: TagSchema })
        .meta({
          description: 'Wraps the Tag response under the `tag` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourcesKeyRehearse: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        payload: z
          .any()
          .meta({
            description:
              "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
          }),
      }),
    )
    .output(SourceRehearseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Schemas: t.procedure
    .input(
      z.object({
        item_type: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(ItemSchemaSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of ItemSchema. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelGroups: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(ChannelGroupSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of ChannelGroup. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PartialsPartialKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        partial_key: z.string(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(PartialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        partial_key: z.string(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        partial: PartialRequestSchema,
      }),
    )
    .output(
      z
        .object({ partial: PartialSchema })
        .meta({
          description: 'Wraps the Partial response under the `partial` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PartialsPartialKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        partial_key: z.string(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving a partial.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Variables: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        type: z.enum(['public', 'secret']).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(VariableSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Variable. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuidesGuideKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        guide_key: z.string(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(GuideSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        guide_key: z.string(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        guide: GuideRequestSchema,
      }),
    )
    .output(
      z
        .object({ guide: GuideSchema })
        .meta({
          description: 'Wraps the Guide response under the `guide` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuidesGuideKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        guide_key: z.string(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving a guide.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
      }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SourcesKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        source: SourceRequestSchema,
      }),
    )
    .output(
      z
        .object({ source: SourceSchema })
        .meta({
          description: 'Wraps the Source response under the `source` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SourcesKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyValidate: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        reusable_request_key: z.string().meta({ examples: ['fetch-user'] }),
        reusable_request: ReusableRequestRequestSchema,
      }),
    )
    .output(
      z
        .object({ reusable_request: ReusableRequestSchema })
        .meta({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsIdPromote: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({ commit: CommitSchema, promote_group: PromoteGroupSchema })
        .meta({
          description: 'Wraps the Commit response under the `commit` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HeadlessAccountsStatus: t.procedure.output(HeadlessAccountStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1MessageTypesMessageTypeKeyValidate: t.procedure
    .input(
      z.object({
        message_type_key: z.string().meta({ examples: ['email'] }),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        message_type: MessageTypeRequestSchema,
      }),
    )
    .output(
      z
        .object({ message_type: MessageTypeSchema })
        .meta({
          description: 'Wraps the MessageType response under the `message_type` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyUnarchive: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ workflow: WorkflowSchema }).meta({
        description: 'Wraps the Workflow response under the `workflow` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Channels: t.procedure
    .input(
      z.object({
        id: z.uuid().exactOptional(),
        include: z.array(z.literal('environment_settings')).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(ChannelSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Channel. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentSlug: t.procedure
    .input(z.object({ environment_slug: z.string().meta({ examples: ['development'] }) }))
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentSlug: t.procedure
    .input(
      z.object({
        environment_slug: z.string().meta({ examples: ['staging'] }),
        hide_pii_data: z
          .boolean()
          .meta({
            description:
              'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
          })
          .exactOptional(),
        label_color: z
          .string()
          .meta({
            description:
              'A 3- or 6-digit hex color code for the environment label in the dashboard.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description:
              "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
          })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentsEnvironmentSlug: t.procedure
    .input(z.object({ environment_slug: z.string().meta({ examples: ['staging'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Partials: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(PartialSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Partial. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelProvidersProviderId: t.procedure
    .input(z.object({ provider_id: z.string() }))
    .output(ChannelProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeySettings: t.procedure
    .input(
      z.object({
        warehouse_sync_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the sync runs on its schedule.' })
          .exactOptional(),
        frequency_minutes: z
          .union([
            z.literal(10),
            z.literal(15),
            z.literal(60),
            z.literal(360),
            z.literal(720),
            z.literal(1440),
          ])
          .meta({ description: 'How often the sync runs, in minutes.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ warehouse_sync: WarehouseSyncSchema }).meta({
        description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessageTypesMessageTypeKey: t.procedure
    .input(
      z.object({
        message_type_key: z.string().meta({ examples: ['email'] }),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(MessageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessageTypesMessageTypeKey: t.procedure
    .input(
      z.object({
        message_type_key: z.string().meta({ examples: ['email'] }),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        message_type: MessageTypeRequestSchema,
      }),
    )
    .output(
      z
        .object({ message_type: MessageTypeSchema })
        .meta({
          description: 'Wraps the MessageType response under the `message_type` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MembersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MembersId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudiencesAudienceKey: t.procedure
    .input(
      z.object({
        audience_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(AudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudiencesAudienceKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        audience_key: z.string(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        audience: AudienceRequestSchema,
      }),
    )
    .output(
      z
        .object({ audience: AudienceSchema })
        .meta({
          description: 'Wraps the Audience response under the `audience` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesAudienceKey: t.procedure
    .input(
      z.object({
        audience_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving an audience.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        event_type: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(WebhookSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Webhook. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        webhook: WebhookRequestSchema,
      }),
    )
    .output(
      z
        .object({ webhook: WebhookSchema })
        .meta({
          description: 'Wraps the Webhook response under the `webhook` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyDiscard: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        partial_key: z.string(),
      }),
    )
    .output(
      z
        .object({ partial: PartialSchema })
        .meta({
          description: 'Wraps the Partial response under the `partial` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreferenceCenter: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          config: z
            .object({})
            .meta({ description: 'The preference center configuration document.' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether the preference center is enabled for recipients.' })
            .exactOptional(),
        })
        .meta({
          description: 'The preference center configuration for a single environment.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PreferenceCenter: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        config: z.object({}).meta({ description: 'The preference center configuration document.' }),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the preference center is enabled for recipients.' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          config: z
            .object({})
            .meta({ description: 'The preference center configuration document.' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether the preference center is enabled for recipients.' })
            .exactOptional(),
        })
        .meta({
          description: 'The preference center configuration for a single environment.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CommitsIdRevert: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ commit: CommitSchema })
        .meta({
          description: 'The response from reverting a commit, with the new commit under `commit`.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Commits: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        promoted: z.boolean().exactOptional(),
        resource_type: z
          .xor([
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            z.array(
              z.enum([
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
          ])
          .exactOptional(),
        resource_id: z.string().exactOptional(),
        promote_group_id: z.uuid().exactOptional(),
        promoted_from_environment: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(CommitSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Commit. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Commits: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        resource_type: z
          .xor([
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            z.array(
              z.enum([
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
          ])
          .exactOptional(),
        resource_id: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the commit operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from committing all changes.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HeadlessAccountsClaim: t.procedure
    .input(HeadlessAccountClaimRequestSchema)
    .output(HeadlessAccountClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehousesWarehouseKey: t.procedure
    .input(
      z.object({
        warehouse_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(WarehouseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSummary: t.procedure.output(BillingSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WarehouseSyncs: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(WarehouseSyncSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of WarehouseSync. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SchemasItemType: t.procedure
    .input(
      z.object({
        item_type: z.string(),
        collection: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SchemasItemType: t.procedure
    .input(
      z.object({
        item_type: z.string(),
        collection: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyCancel: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ broadcast: BroadcastSchema })
        .meta({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReusableRequests: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(ReusableRequestSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of ReusableRequest. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentsEnvironmentSlugDefaults: t.procedure
    .input(z.object({ environment_slug: z.string().meta({ examples: ['production'] }) }))
    .output(EnvironmentDefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentsEnvironmentSlugDefaults: t.procedure
    .input(
      z.object({
        environment_slug: z.string().meta({ examples: ['production'] }),
        preference_set: EnvironmentDefaultsPreferenceSetSchema,
      }),
    )
    .output(EnvironmentDefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Branches: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(BranchSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Branch. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PartialsPartialKeyUnarchive: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        partial_key: z.string(),
      }),
    )
    .output(
      z
        .object({ partial: PartialSchema })
        .meta({
          description: 'Wraps the Partial response under the `partial` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        reusable_request_key: z.string().meta({ examples: ['fetch-user'] }),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(ReusableRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        reusable_request_key: z.string().meta({ examples: ['fetch-user'] }),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        reusable_request: ReusableRequestRequestSchema,
      }),
    )
    .output(
      z
        .object({ reusable_request: ReusableRequestSchema })
        .meta({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReusableRequestsReusableRequestKey: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        reusable_request_key: z.string().meta({ examples: ['fetch-user'] }),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving a reusable request.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreferenceCategories: t.procedure.output(PreferenceCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AuditLogs: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        action: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        actor_id: z.xor([z.uuid(), z.array(z.uuid())]).exactOptional(),
        resource_type: z
          .xor([
            z.enum([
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
            z.array(
              z.enum([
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
          ])
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(AuditLogSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of AuditLog. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailLayoutsEmailLayoutKey: t.procedure
    .input(
      z.object({
        email_layout_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(EmailLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailLayoutsEmailLayoutKey: t.procedure
    .input(
      z.object({
        email_layout_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.boolean().exactOptional(),
        email_layout: EmailLayoutRequestSchema,
      }),
    )
    .output(
      z
        .object({ email_layout: EmailLayoutSchema })
        .meta({
          description: 'Wraps the EmailLayout response under the `email_layout` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: t.procedure
    .input(
      z.object({
        goal_key: z.string(),
        resource_type: z.enum(['workflow', 'guide', 'broadcast']),
        resource_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        attachment: GoalAttachmentRequestSchema,
      }),
    )
    .output(
      z
        .object({ attachment: GoalResourceAttachmentSchema })
        .meta({
          description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: t.procedure
    .input(
      z.object({
        goal_key: z.string(),
        resource_type: z.enum(['workflow', 'guide', 'broadcast']),
        resource_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the detach operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from detaching a goal.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyRun: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        recipient: z
          .strictObject({ id: z.string().meta({ description: 'The ID of the user.' }) })
          .meta({ description: 'The user to run the broadcast for.' }),
        settings: z
          .strictObject({
            sandbox_mode: z
              .boolean()
              .meta({
                description:
                  "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
              })
              .exactOptional(),
            skip_delay: z
              .boolean()
              .meta({ description: 'Whether to skip delay steps during the run.' })
              .exactOptional(),
          })
          .meta({ description: 'Settings that control how the broadcast run executes.' })
          .exactOptional(),
        step_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
          })
          .exactOptional(),
        tenant: z
          .string()
          .nullable()
          .meta({
            description:
              'The tenant to associate the broadcast run with. Must not contain whitespace.',
          })
          .exactOptional(),
      }),
    )
    .output(BroadcastRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PartialsPreview: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        data: z
          .any()
          .meta({
            description:
              'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
          })
          .exactOptional(),
        layout: z
          .object({
            key: z
              .string()
              .nullable()
              .meta({ description: 'The key of an existing email layout to use.' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
          })
          .exactOptional(),
        partial: PartialRequestSchema,
      }),
    )
    .output(PreviewPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssetsUploads: t.procedure
    .input(AssetUploadRequestSchema)
    .output(AssetUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Warehouses: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(WarehouseSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Warehouse. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EmailLayoutsEmailLayoutKeyValidate: t.procedure
    .input(
      z.object({
        email_layout_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        email_layout: EmailLayoutRequestSchema,
      }),
    )
    .output(
      z
        .object({ email_layout: EmailLayoutSchema })
        .meta({
          description: 'Wraps the EmailLayout response under the `email_layout` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReusableRequestsReusableRequestKeyUnarchive: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        reusable_request_key: z.string().meta({ examples: ['fetch-user'] }),
      }),
    )
    .output(
      z
        .object({ reusable_request: ReusableRequestSchema })
        .meta({
          description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Members: t.procedure
    .input(
      z.object({
        role: z.string().exactOptional(),
        email: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(MemberSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Member. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        step_ref: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        actor: z
          .union([RecipientReferenceSchema, z.any().nullable()])
          .meta({ description: 'The actor to reference in the the workflow run.' })
          .exactOptional(),
        data: z
          .any()
          .meta({ description: 'The data to pass to the workflow template for rendering.' })
          .exactOptional(),
        recipient: RecipientReferenceSchema,
        tenant: z
          .string()
          .nullable()
          .meta({
            description: 'The tenant to associate the workflow with. Must not contain whitespace.',
          })
          .exactOptional(),
      }),
    )
    .output(PreviewWorkflowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TranslationsLocaleCodeValidate: t.procedure
    .input(
      z.object({
        locale_code: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        translation: TranslationRequestSchema,
      }),
    )
    .output(
      z
        .object({ translation: TranslationSchema })
        .meta({
          description: 'Wraps the Translation response under the `translation` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncsWarehouseSyncKeyRuns: t.procedure
    .input(
      z.object({
        warehouse_sync_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(WarehouseSyncRunSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PreferenceCategoriesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z
        .object({ preference_category: PreferenceCategorySchema })
        .meta({
          description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
          examples: [
            {
              preference_category: {
                created_at: '2021-01-01T00:00:00Z',
                name: 'billing',
                updated_at: '2021-01-01T00:00:00Z',
              },
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PreferenceCategoriesName: t.procedure
    .input(z.object({ name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BranchesBranchSlugRebase: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch_slug: z.string().meta({ examples: ['feature-branch'] }),
      }),
    )
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Broadcasts: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(BroadcastSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Broadcast. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(WorkflowSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of Workflow. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyDiscard: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ workflow: WorkflowSchema }).meta({
        description: 'Wraps the Workflow response under the `workflow` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyValidate: t.procedure
    .input(
      z.object({
        guide_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        guide: GuideRequestSchema,
      }),
    )
    .output(
      z
        .object({ guide: GuideSchema })
        .meta({
          description: 'Wraps the Guide response under the `guide` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyRun: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        actor: z
          .union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema, z.any().nullable()])
          .meta({ description: 'The actor to reference in the the workflow run.' })
          .exactOptional(),
        cancellation_key: z
          .string()
          .nullable()
          .meta({ description: 'A key to cancel the workflow run.' })
          .exactOptional(),
        data: z
          .any()
          .meta({
            description:
              "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
          })
          .exactOptional(),
        recipients: z
          .array(z.union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema]))
          .meta({
            description:
              'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
          }),
        step_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
          })
          .exactOptional(),
        tenant: z
          .string()
          .meta({
            description:
              'The tenant to associate the workflow run with. Must not contain whitespace.',
          })
          .exactOptional(),
      }),
    )
    .output(RunWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeySend: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        send_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
            examples: ['2024-03-20T10:00:00Z'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ broadcast: BroadcastSchema })
        .meta({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyDiscard: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        guide_key: z.string(),
      }),
    )
    .output(
      z
        .object({ guide: GuideSchema })
        .meta({
          description: 'Wraps the Guide response under the `guide` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BroadcastsBroadcastKeyValidate: t.procedure
    .input(
      z.object({
        broadcast_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        broadcast: BroadcastRequestSchema,
      }),
    )
    .output(
      z
        .object({ broadcast: BroadcastSchema })
        .meta({
          description: 'Wraps the Broadcast response under the `broadcast` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuidesGuideKeyUnarchive: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        guide_key: z.string(),
      }),
    )
    .output(
      z
        .object({ guide: GuideSchema })
        .meta({
          description: 'Wraps the Guide response under the `guide` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SchemasItemTypeValidate: t.procedure
    .input(
      z.object({
        item_type: z.string(),
        collection: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelGroupsChannelGroupKey: t.procedure
    .input(z.object({ channel_group_key: z.string() }))
    .output(ChannelGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ChannelGroupsChannelGroupKey: t.procedure
    .input(z.object({ channel_group_key: z.string(), channel_group: ChannelGroupRequestSchema }))
    .output(
      z
        .object({ channel_group: ChannelGroupSchema })
        .meta({
          description: 'Wraps the ChannelGroup response under the `channel_group` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ChannelGroupsChannelGroupKey: t.procedure
    .input(z.object({ channel_group_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyEvents: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(SourceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKeyValidate: t.procedure
    .input(
      z.object({
        warehouse_sync_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        warehouse_sync: WarehouseSyncRequestSchema,
      }),
    )
    .output(
      z.object({ warehouse_sync: WarehouseSyncRequestSchema }).meta({
        description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceProviders: t.procedure.output(SourceProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AudiencesAudienceKeyValidate: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        audience_key: z.string(),
        audience: AudienceRequestSchema,
      }),
    )
    .output(
      z
        .object({ audience: AudienceSchema })
        .meta({
          description: 'Wraps the Audience response under the `audience` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tags: t.procedure.output(TagsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PreferenceCenterReset: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          config: z
            .object({})
            .meta({ description: 'The preference center configuration document.' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether the preference center is enabled for recipients.' })
            .exactOptional(),
        })
        .meta({
          description: 'The preference center configuration for a single environment.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApiKeysExchange: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        type: z.enum(['secret', 'public']).default('secret').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          api_key: z
            .string()
            .meta({
              description: 'The API key exchanged from the service token, of the requested `type`.',
            }),
        })
        .meta({
          description: 'Returns an API key that can be used to make requests to the public API.',
          examples: [{ api_key: 'sk_1234567890' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        webhook: WebhookRequestSchema,
      }),
    )
    .output(
      z
        .object({ webhook: WebhookSchema })
        .meta({
          description: 'Wraps the Webhook response under the `webhook` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ description: 'The result of the archive operation.', examples: ['success'] }),
        })
        .meta({
          description: 'The response from archiving a webhook.',
          examples: [{ result: 'success' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehouseSyncsWarehouseSyncKey: t.procedure
    .input(
      z.object({
        warehouse_sync_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
      }),
    )
    .output(WarehouseSyncSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehouseSyncsWarehouseSyncKey: t.procedure
    .input(
      z.object({
        warehouse_sync_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        commit: z.boolean().exactOptional(),
        commit_message: z.string().exactOptional(),
        warehouse_sync: WarehouseSyncRequestSchema,
      }),
    )
    .output(
      z.object({ warehouse_sync: WarehouseSyncSchema }).meta({
        description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GoalsGoalKeyClone: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        goal_key: z.string(),
        clone: CloneGoalRequestSchema,
      }),
    )
    .output(
      z
        .object({ goal: GoalSchema })
        .meta({
          description: 'Wraps the Goal response under the `goal` key.',
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowKeyActivate: t.procedure
    .input(
      z.object({
        workflow_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        status: z
          .boolean()
          .meta({
            description:
              'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
            examples: [true],
          }),
      }),
    )
    .output(
      z.object({ workflow: WorkflowSchema }).meta({
        description: 'Wraps the Workflow response under the `workflow` key.',
        examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChannelsChannelKey: t.procedure
    .input(z.object({ channel_key: z.string() }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmailLayouts: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.boolean().exactOptional(),
        hide_uncommitted_changes: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          entries: z.array(EmailLayoutSchema).meta({ description: 'A list of entries.' }),
          page_info: PageInfoSchema,
        })
        .meta({
          description:
            'A paginated list of EmailLayout. Contains a list of entries and page information.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourceProvidersKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        include: z
          .array(
            z.enum([
              'branding',
              'default_action_mappings',
              'example_payloads',
              'preprocessing_script',
              'static_fields',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(SourceProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BranchesBranchSlug: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch_slug: z.string().meta({ examples: ['feature-branch'] }),
      }),
    )
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchSlug: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch_slug: z.string().meta({ examples: ['feature-branch'] }),
      }),
    )
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BranchesBranchSlug: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch_slug: z.string().meta({ examples: ['feature-branch'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesKeyLogs: t.procedure
    .input(
      z.object({
        key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        date: z.string().exactOptional(),
        starting_at: z.iso.datetime({ offset: true }).exactOptional(),
        ending_at: z.iso.datetime({ offset: true }).exactOptional(),
        event: z.string().exactOptional(),
        id: z.string().exactOptional(),
        include: z.array(z.literal('actions')).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(SourceLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GoalsGoalKeyAttachments: t.procedure
    .input(
      z.object({
        goal_key: z.string(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          attachments: z
            .array(GoalResourceAttachmentSchema)
            .meta({ description: "The goal's attachments in the environment." }),
        })
        .meta({
          description: "The goal's attachments in the environment.",
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
