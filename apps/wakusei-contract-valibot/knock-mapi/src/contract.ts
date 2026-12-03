import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1VariablesKey: oc
    .route({
      method: 'GET',
      path: '/v1/variables/{key}',
      tags: ['Variables'],
      summary: 'Get a variable',
      description: 'Returns a single variable by key with per-environment value overrides.',
    })
    .input(v.object({ key: v.string() }))
    .output(VariableSchema),
  putV1VariablesKey: oc
    .route({
      method: 'PUT',
      path: '/v1/variables/{key}',
      tags: ['Variables'],
      summary: 'Upsert a variable',
      description:
        'Creates or updates a variable by key, along with its per-environment overrides. On an update, any attribute or environment that is omitted or null is left unchanged, and an empty string unsets it. The response never includes the value of a secret variable.',
    })
    .input(
      v.object({
        key: v.string(),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
            ),
          ),
        ),
        environment_values: v.optional(
          v.pipe(
            v.record(v.string(), v.nullable(v.string())),
            v.description(
              'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['public', 'secret']),
          v.description(
            'The type of the variable. Required, and it cannot be changed after the variable is created.',
          ),
        ),
        value: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  deleteV1VariablesKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/variables/{key}',
      tags: ['Variables'],
      summary: 'Delete a variable',
      description:
        'Deletes a variable and all of its environment overrides. When an environment is specified, only the override for that environment is cleared, so the default value applies there.',
      successStatus: 204,
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    ),
  getV1Goals: oc
    .route({
      method: 'GET',
      path: '/v1/goals',
      tags: ['Goals'],
      summary: 'List goals',
      description: 'Returns a paginated list of goals for the given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(GoalSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description('A paginated list of Goal. Contains a list of entries and page information.'),
        v.metadata({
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
      ),
    ),
  getV1WorkflowsWorkflowKey: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/{workflow_key}',
      tags: ['Workflows'],
      summary: 'Get a workflow',
      description: 'Retrieve a workflow by its key in a given environment.',
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ShowWorkflowResponseSchema),
  putV1WorkflowsWorkflowKey: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_key}',
      tags: ['Workflows'],
      summary: 'Upsert a workflow',
      description:
        "Updates a workflow of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        workflow: WorkflowRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ workflow: WorkflowSchema }),
        v.description('Wraps the Workflow response under the `workflow` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1WorkflowsWorkflowKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/workflows/{workflow_key}',
      tags: ['Workflows'],
      summary: 'Archive a workflow',
      description:
        "Archives a workflow by key across all environments, not only the one in the request. The\ntoken needs the `workflows:manage` permission in every environment that holds a copy of the\nworkflow.\n\nArchiving renames the workflow's key in every environment, so a new workflow can use the key.\nThe archived workflow is deactivated and read-only. The response returns `result` with the\nvalue `success`, and the workflow with its archived key. Restore it with the unarchive\nendpoint, using its original key.\n\nReturns a 404 when no live workflow has the key, including when it's already archived.\n",
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
          workflow: WorkflowSchema,
        }),
        v.description('The response from archiving a workflow.'),
        v.metadata({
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
      ),
    ),
  getV1CommitsId: oc
    .route({
      method: 'GET',
      path: '/v1/commits/{id}',
      tags: ['Commits'],
      summary: 'Get a commit',
      description: 'Retrieve a single commit by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CommitSchema),
  getV1SourcesKeyStatus: oc
    .route({
      method: 'GET',
      path: '/v1/sources/{key}/status',
      tags: ['Sources'],
      summary: 'Get source status',
      description:
        'Returns source activity and workflow-trigger mappings that need action in the requested environment.',
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(SourceStatusResponseSchema),
  putV1PartialsPartialKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/partials/{partial_key}/validate',
      tags: ['Partials'],
      summary: 'Validate a partial',
      description:
        'Validates a partial payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        partial_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        partial: PartialRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ partial: PartialSchema }),
        v.description('Wraps the Partial response under the `partial` key.'),
        v.metadata({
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
      ),
    ),
  getV1ChannelProviders: oc
    .route({
      method: 'GET',
      path: '/v1/channel_providers',
      tags: ['Channels'],
      summary: 'List channel providers',
      description:
        "Returns the providers available for creating channels, with the settings each provider takes.\nProviders that existing channels use but new channels can't are left out; get them with\n`getChannelProvider`. Settings marked `secret` are write-only: a channel's secret values are\nnever returned.\n\nSome providers require more settings depending on another setting's value, such as the\ncertificate or token fields for APNs' `auth_scheme`. Those are checked when the channel's\nsettings are saved.\n",
    })
    .output(ChannelProvidersResponseSchema),
  getV1Whoami: oc
    .route({
      method: 'GET',
      path: '/v1/whoami',
      tags: ['Accounts'],
      summary: 'Verify scope',
      description:
        'Return information about the current calling scope. Will either be a service token or from an OAuth context.',
    })
    .output(WhoamiResponseSchema),
  getV1Sources: oc
    .route({
      method: 'GET',
      path: '/v1/sources',
      tags: ['Sources'],
      summary: 'List sources',
      description: 'Returns connected sources for the project.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('environment_settings')),
          ),
        ),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(SourcesResponseSchema),
  postV1EmailLayoutsPreview: oc
    .route({
      method: 'POST',
      path: '/v1/email_layouts/preview',
      tags: ['Email layouts'],
      summary: 'Preview an email layout',
      description:
        'Renders an email layout preview, without requiring a layout to be persisted within Knock.\nThis is useful for previewing layouts in isolation, before saving them.\n',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        actor: v.optional(
          v.pipe(
            v.union([RecipientReferenceSchema, v.nullable(v.any())]),
            v.description('The actor to reference in the preview.'),
          ),
        ),
        data: v.optional(
          v.pipe(v.any(), v.description('The data to pass to the layout for rendering.')),
        ),
        email_layout: EmailLayoutRequestSchema,
        recipient: RecipientReferenceSchema,
        tenant: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The tenant to associate with the preview. Must not contain whitespace.'),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                categories: v.optional(
                  v.pipe(v.nullable(v.array(v.string())), v.description('Workflow categories.')),
                ),
                key: v.pipe(v.string(), v.description('The workflow key.')),
              }),
            ),
            v.description(
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
            ),
          ),
        ),
      }),
    )
    .output(PreviewEmailLayoutResponseSchema),
  putV1WorkflowsWorkflowKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_key}/validate',
      tags: ['Workflows'],
      summary: 'Validate a workflow',
      description:
        'Validates a workflow payload without persisting it. Some read-only fields will be empty as they are generated by the system when persisted.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        workflow: WorkflowRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ workflow: WorkflowSchema }),
        v.description('Wraps the Workflow response under the `workflow` key.'),
        v.metadata({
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
      ),
    ),
  getV1MessageTypes: oc
    .route({
      method: 'GET',
      path: '/v1/message_types',
      tags: ['Message types'],
      summary: 'List message types',
      description:
        'Returns a paginated list of message types. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(MessageTypeSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of MessageType. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1GoalsGoalKey: oc
    .route({
      method: 'GET',
      path: '/v1/goals/{goal_key}',
      tags: ['Goals'],
      summary: 'Get a goal',
      description: 'Retrieve a goal by its key in a given environment.',
    })
    .input(
      v.object({
        goal_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GoalSchema),
  putV1GoalsGoalKey: oc
    .route({
      method: 'PUT',
      path: '/v1/goals/{goal_key}',
      tags: ['Goals'],
      summary: 'Upsert a goal',
      description:
        'Updates a goal of a given key, or creates a new one if it does not yet exist. The goal is published immediately; this endpoint does not accept a commit parameter.',
    })
    .input(
      v.object({
        goal_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        goal: GoalRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ goal: GoalSchema }),
        v.description('Wraps the Goal response under the `goal` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1GoalsGoalKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/goals/{goal_key}',
      tags: ['Goals'],
      summary: 'Archive a goal',
      description:
        'Archives a given goal in this environment. Refuses if a workflow, guide, or broadcast in this environment is attached to the goal.',
    })
    .input(
      v.object({
        goal_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving a goal.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1Environments: oc
    .route({
      method: 'GET',
      path: '/v1/environments',
      tags: ['Environments'],
      summary: 'List environments',
      description: 'Returns a paginated list of visible environments in catalog order.',
    })
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(EnvironmentSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Environment. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  postV1Environments: oc
    .route({
      method: 'POST',
      path: '/v1/environments',
      tags: ['Environments'],
      summary: 'Create an environment',
      description:
        "Creates an environment. The slug is derived from the `name`. Without `preceding_environment`, the environment is placed just before Production. Creating an environment also creates its public and secret API keys and copies the project's variables, channel and source settings, and preference center into it. Everything committed in the preceding environment is then promoted into it asynchronously, so its content may not be available as soon as this request returns. Requires environments to be enabled on the account.",
      successStatus: 201,
    })
    .input(CreateEnvironmentRequestSchema)
    .output(EnvironmentSchema),
  deleteV1AssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v1/assets/{asset_id}',
      tags: ['Assets'],
      summary: 'Archive an asset',
      description:
        'Archives a library or template image asset by id. The stored file remains at its URL. Other asset types, unknown ids, and already archived assets are not found. Assets are account-wide and do not require an environment parameter.',
    })
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving an asset.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1Assets: oc
    .route({
      method: 'GET',
      path: '/v1/assets',
      tags: ['Assets'],
      summary: 'List assets',
      description:
        'Returns a paginated list of active account assets. Assets are account-wide and do not require an environment parameter.',
    })
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(AssetSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Asset. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  postV1Assets: oc
    .route({
      method: 'POST',
      path: '/v1/assets',
      tags: ['Assets'],
      summary: 'Create an asset',
      description:
        'Records a library asset after the file has been uploaded to the key from an upload request. The asset is always a library asset. Assets are account-wide and do not require an environment parameter.',
      successStatus: 201,
    })
    .input(AssetCreateRequestSchema)
    .output(AssetSchema),
  getV1BroadcastsBroadcastKey: oc
    .route({
      method: 'GET',
      path: '/v1/broadcasts/{broadcast_key}',
      tags: ['Broadcasts'],
      summary: 'Get a broadcast',
      description: 'Get a broadcast by its key in a given environment.',
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(BroadcastSchema),
  putV1BroadcastsBroadcastKey: oc
    .route({
      method: 'PUT',
      path: '/v1/broadcasts/{broadcast_key}',
      tags: ['Broadcasts'],
      summary: 'Upsert a broadcast',
      description:
        'Updates a broadcast of a given key, or creates a new one if it does not yet exist.\n',
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        broadcast: BroadcastRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ broadcast: BroadcastSchema }),
        v.description('Wraps the Broadcast response under the `broadcast` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1BroadcastsBroadcastKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/broadcasts/{broadcast_key}',
      tags: ['Broadcasts'],
      summary: 'Archive a broadcast',
      description:
        "Archives a broadcast in a given environment. A broadcast lives in one environment, so no\nother environment is changed.\n\nArchiving renames the broadcast's key, so a new broadcast can use the key. It also cancels a\nscheduled send, returning the broadcast to draft, and detaches its goal. A sent broadcast can\nbe archived too. Restore it with the unarchive endpoint, using its original key.\n\nReturns a 404 when no live broadcast has the key, including when it's already archived.\n",
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving a broadcast.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  postV1Feedback: oc
    .route({
      method: 'POST',
      path: '/v1/feedback',
      tags: ['Feedback'],
      summary: 'Send feedback',
      description:
        'Sends bugs, friction, and feature requests to the Knock team. Agents can use this to report issues they encounter while completing a task. Do not include secrets or personally identifiable information.',
      successStatus: 201,
    })
    .input(FeedbackRequestSchema)
    .output(
      v.pipe(
        v.object({ feedback: FeedbackSchema }),
        v.description('Wraps the Feedback response under the `feedback` key.'),
        v.metadata({
          examples: [
            {
              feedback: {
                created_at: '2021-01-01T00:00:00Z',
                id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
              },
            },
          ],
        }),
      ),
    ),
  postV1TemplatesPreview: oc
    .route({
      method: 'POST',
      path: '/v1/templates/preview',
      tags: ['Templates'],
      summary: 'Preview a template',
      description:
        'Renders a template preview, without requiring a template to be persisted within Knock.\nThis is useful for previewing templates in isolation, without the need to use a workflow.\n\nFor email templates, you can optionally specify a layout by key or provide inline layout content.\n',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        actor: v.optional(
          v.pipe(
            v.union([RecipientReferenceSchema, v.nullable(v.any())]),
            v.description('The actor to reference in the preview.'),
          ),
        ),
        channel_type: v.pipe(
          v.picklist(['email', 'sms', 'push', 'chat', 'in_app_feed']),
          v.description('The channel type of the template to preview.'),
        ),
        data: v.optional(
          v.pipe(v.any(), v.description('The data to pass to the template for rendering.')),
        ),
        layout: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  html_content: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
                    ),
                  ),
                  key: v.pipe(
                    v.nullable(v.string()),
                    v.description('The key of an existing email layout to use.'),
                  ),
                  text_content: v.pipe(
                    v.nullable(v.string()),
                    v.description('Inline text content for the layout.'),
                  ),
                }),
              ),
            ),
            v.description(
              'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
            ),
          ),
        ),
        recipient: RecipientReferenceSchema,
        template: v.pipe(
          v.union([
            EmailTemplateSchema,
            SmsTemplateSchema,
            PushTemplateSchema,
            ChatTemplateSchema,
            InAppFeedTemplateSchema,
          ]),
          v.description('The template content to preview. Structure depends on channel_type.'),
        ),
        tenant: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The tenant to associate with the preview. Must not contain whitespace.'),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                categories: v.optional(
                  v.pipe(v.nullable(v.array(v.string())), v.description('Workflow categories.')),
                ),
                commercial: v.optional(
                  v.pipe(
                    v.nullable(v.boolean()),
                    v.description('Whether the workflow is marked as commercial messaging.'),
                  ),
                ),
                key: v.pipe(v.string(), v.description('The workflow key.')),
                override_preferences: v.optional(
                  v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
            ),
          ),
        ),
      }),
    )
    .output(PreviewTemplateResponseSchema),
  putV1GuidesGuideKeyActivate: oc
    .route({
      method: 'PUT',
      path: '/v1/guides/{guide_key}/activate',
      tags: ['Guides'],
      summary: 'Activate a guide',
      description:
        'Activates (or deactivates) a guide in a given environment. You can either set the active status immediately or schedule it.\n\nNote: This immediately enables or disables a guide in a given environment without needing to go through environment promotion.\n',
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ guide: GuideSchema }),
        v.description('Wraps the Guide response under the `guide` key.'),
        v.metadata({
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
      ),
    ),
  putV1AudiencesAudienceKeyDiscard: oc
    .route({
      method: 'PUT',
      path: '/v1/audiences/{audience_key}/discard',
      tags: ['Audiences'],
      summary: "Discard an audience's uncommitted changes",
      description:
        "Discards the uncommitted changes to an audience in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the audience unchanged when it has no uncommitted changes. Returns a 422 when the\naudience has never been committed, or can't be changed in the environment. Audiences aren't\nbranched, so passing a `branch` returns a 422.\n",
    })
    .input(
      v.object({
        audience_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ audience: AudienceSchema }),
        v.description('Wraps the Audience response under the `audience` key.'),
        v.metadata({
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
      ),
    ),
  putV1CommitsPromote: oc
    .route({
      method: 'PUT',
      path: '/v1/commits/promote',
      tags: ['Commits'],
      summary: 'Promote all changes',
      description:
        'Promote all changes across all resources to the target environment from its preceding environment.',
    })
    .input(
      v.object({
        to_environment: v.string(),
        branch: v.optional(v.string()),
        resource_type: v.optional(
          v.union([
            v.picklist([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
            ),
          ]),
        ),
        resource_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          promote_group: v.pipe(
            v.nullable(PromoteGroupSchema),
            v.description('A summary of the promote, or null if there were no changes to promote.'),
          ),
          result: v.pipe(
            v.string(),
            v.description('The result of the promote operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from promoting all changes.'),
        v.metadata({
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
      ),
    ),
  putV1WarehouseSyncsWarehouseSyncKeyRun: oc
    .route({
      method: 'PUT',
      path: '/v1/warehouse_syncs/{warehouse_sync_key}/run',
      tags: ['Warehouse syncs'],
      summary: 'Run a warehouse sync',
      description:
        'Starts a run of the published warehouse sync now, instead of waiting for its schedule. Refused while a run is in progress.',
    })
    .input(
      v.object({
        warehouse_sync_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ warehouse_sync: WarehouseSyncSchema }),
        v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
        v.metadata({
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
      ),
    ),
  getV1Guides: oc
    .route({
      method: 'GET',
      path: '/v1/guides',
      tags: ['Guides'],
      summary: 'List guides',
      description: 'Returns a paginated list of guides available in a given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(GuideSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Guide. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  postV1HeadlessAccounts: oc
    .route({
      method: 'POST',
      path: '/v1/headless_accounts',
      tags: ['Headless accounts'],
      summary: 'Create a headless account',
      description:
        'Creates an account that has no owner yet, and returns a service token the agent uses to work in it. The account is deleted after 24 hours unless a person claims it. This endpoint needs no authentication and is rate limited. It can require a solved proof-of-work challenge; when it does and none is sent, the 400 response carries a challenge to solve.',
      successStatus: 201,
    })
    .input(HeadlessAccountCreateRequestSchema)
    .output(HeadlessAccountSchema),
  getV1Audiences: oc
    .route({
      method: 'GET',
      path: '/v1/audiences',
      tags: ['Audiences'],
      summary: 'List audiences',
      description: 'Returns a paginated list of audiences for the given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(AudienceSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Audience. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  postV1HeadlessAccountsChallenge: oc
    .route({
      method: 'POST',
      path: '/v1/headless_accounts/challenge',
      tags: ['Headless accounts'],
      summary: 'Get a proof-of-work challenge',
      description:
        'Returns a proof-of-work challenge to solve before creating a headless account. The difficulty can change, so get a new challenge for each account. This endpoint needs no authentication.',
    })
    .output(HeadlessAccountChallengeSchema),
  putV1ReusableRequestsReusableRequestKeyDiscard: oc
    .route({
      method: 'PUT',
      path: '/v1/reusable_requests/{reusable_request_key}/discard',
      tags: ['Reusable requests'],
      summary: "Discard a reusable request's uncommitted changes",
      description:
        "Discards the uncommitted changes to a reusable request in a given environment, returning it\nto its last committed version. Other environments aren't changed.\n\nReturns the reusable request unchanged when it has no uncommitted changes. Returns a 422 when\nthe reusable request has never been committed, or can't be changed in the environment.\n",
    })
    .input(
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ reusable_request: ReusableRequestSchema }),
        v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
        v.metadata({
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
      ),
    ),
  getV1Translations: oc
    .route({
      method: 'GET',
      path: '/v1/translations',
      tags: ['Translations'],
      summary: 'List translations',
      description:
        'Returns a paginated list of translations available in a given environment. The translations are returned in alphabetical order by locale code.\n',
    })
    .input(
      v.object({
        locale_code: v.optional(v.string()),
        namespace: v.optional(v.string()),
        tenant: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'po'])),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(TranslationSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Translation. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1TranslationsLocaleCode: oc
    .route({
      method: 'GET',
      path: '/v1/translations/{locale_code}',
      tags: ['Translations'],
      summary: 'Get translation',
      description: 'Retrieve a translation by its locale and namespace, in a given environment.',
    })
    .input(
      v.object({
        locale_code: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        format: v.optional(v.picklist(['json', 'po'])),
        namespace: v.optional(v.string()),
        tenant: v.optional(v.string()),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ translation: TranslationSchema }),
        v.description('Wraps the Translation response under the `translation` key.'),
        v.metadata({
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
      ),
    ),
  putV1TranslationsLocaleCode: oc
    .route({
      method: 'PUT',
      path: '/v1/translations/{locale_code}',
      tags: ['Translations'],
      summary: 'Upsert translation',
      description:
        "Updates a translation of a given locale code + namespace, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
    })
    .input(
      v.object({
        locale_code: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        namespace: v.string(),
        tenant: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'po'])),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        translation: TranslationRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ translation: TranslationSchema }),
        v.description('Wraps the Translation response under the `translation` key.'),
        v.metadata({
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
      ),
    ),
  putV1BroadcastsBroadcastKeyUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/broadcasts/{broadcast_key}/unarchive',
      tags: ['Broadcasts'],
      summary: 'Unarchive a broadcast',
      description:
        "Restores an archived broadcast in a given environment by its original key. When the key was\narchived more than once, the most recent archive is restored.\n\nA broadcast that was scheduled when it was archived comes back as a draft, and a sent\nbroadcast stays sent.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nbroadcast uses the key.\n",
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ broadcast: BroadcastSchema }),
        v.description('Wraps the Broadcast response under the `broadcast` key.'),
        v.metadata({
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
      ),
    ),
  putV1GoalsGoalKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/goals/{goal_key}/validate',
      tags: ['Goals'],
      summary: 'Validate a goal',
      description: 'Validates a goal payload without persisting it.',
    })
    .input(
      v.object({
        goal_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        goal: GoalRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ goal: GoalSchema }),
        v.description('Wraps the Goal response under the `goal` key.'),
        v.metadata({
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
      ),
    ),
  putV1TagsName: oc
    .route({
      method: 'PUT',
      path: '/v1/tags/{name}',
      tags: ['Tags'],
      summary: 'Upsert a tag',
      description:
        'Creates a tag by name. If a tag with the same name already exists, updates its description and color. Omitted description and color fields are set to null.',
    })
    .input(v.object({ name: v.string(), tag: TagRequestSchema }))
    .output(
      v.pipe(
        v.object({ tag: TagSchema }),
        v.description('Wraps the Tag response under the `tag` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1TagsName: oc
    .route({
      method: 'DELETE',
      path: '/v1/tags/{name}',
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Deletes a tag by name.',
      successStatus: 204,
    })
    .input(v.object({ name: v.string() })),
  postV1SourcesKeyRehearse: oc
    .route({
      method: 'POST',
      path: '/v1/sources/{key}/rehearse',
      tags: ['Sources'],
      summary: 'Rehearse a source event',
      description:
        "Sends an arbitrary payload through the source's parse, preprocess, and mapping pipeline in the requested environment. This endpoint cannot be run in production environments.",
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        payload: v.pipe(
          v.any(),
          v.description(
            "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
          ),
        ),
      }),
    )
    .output(SourceRehearseResponseSchema),
  getV1Schemas: oc
    .route({
      method: 'GET',
      path: '/v1/schemas',
      tags: ['Schemas'],
      summary: 'List item schemas',
      description:
        'Retrieve the configuration for all managed item schemas (`user`, `tenant`, and `object`) in a given environment. Branch-qualified reads return the schemas inherited from the parent environment.',
    })
    .input(
      v.object({
        item_type: v.optional(v.string()),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(ItemSchemaSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of ItemSchema. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1ChannelGroups: oc
    .route({
      method: 'GET',
      path: '/v1/channel_groups',
      tags: ['Channel Groups'],
      summary: 'List channel groups',
      description:
        'Returns a paginated list of channel groups. Note: the list of channel groups is across the entire account, not scoped to an environment.',
    })
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(ChannelGroupSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of ChannelGroup. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1PartialsPartialKey: oc
    .route({
      method: 'GET',
      path: '/v1/partials/{partial_key}',
      tags: ['Partials'],
      summary: 'Get a partial',
      description: 'Get a partial by its key.',
    })
    .input(
      v.object({
        partial_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PartialSchema),
  putV1PartialsPartialKey: oc
    .route({
      method: 'PUT',
      path: '/v1/partials/{partial_key}',
      tags: ['Partials'],
      summary: 'Upsert a partial',
      description:
        "Updates a partial of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
    })
    .input(
      v.object({
        partial_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partial: PartialRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ partial: PartialSchema }),
        v.description('Wraps the Partial response under the `partial` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1PartialsPartialKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/partials/{partial_key}',
      tags: ['Partials'],
      summary: 'Archive a partial',
      description:
        "Archives a partial by key across all environments, not only the one in the request. The\ntoken needs the `partials:manage` permission in every environment that holds a copy of the\npartial.\n\nArchiving renames the partial's key in every environment, so a new partial can use the key.\nTemplates that reference the archived partial keep using it until their workflow is next\ncommitted, and it can't be added to new templates. Restore it with the unarchive endpoint,\nusing its original key.\n\nReturns a 422 with the code `partial_in_use` while a workflow or an unsent broadcast in any\nenvironment uses the partial. Remove it from them first. Returns a 404 when no live partial\nhas the key, including when it's already archived.\n",
    })
    .input(
      v.object({
        partial_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving a partial.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1Variables: oc
    .route({
      method: 'GET',
      path: '/v1/variables',
      tags: ['Variables'],
      summary: 'List variables',
      description:
        'Returns a list of variables. When an environment is specified, returns per-environment variables. Otherwise, returns project-scoped variables with per-environment overrides.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        type: v.optional(v.picklist(['public', 'secret'])),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(VariableSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Variable. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1GuidesGuideKey: oc
    .route({
      method: 'GET',
      path: '/v1/guides/{guide_key}',
      tags: ['Guides'],
      summary: 'Get a guide',
      description: 'Get a guide by its key.',
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GuideSchema),
  putV1GuidesGuideKey: oc
    .route({
      method: 'PUT',
      path: '/v1/guides/{guide_key}',
      tags: ['Guides'],
      summary: 'Upsert a guide',
      description:
        "Updates a guide of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        guide: GuideRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ guide: GuideSchema }),
        v.description('Wraps the Guide response under the `guide` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1GuidesGuideKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/guides/{guide_key}',
      tags: ['Guides'],
      summary: 'Archive a guide',
      description: 'Archives a given guide across all environments.',
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving a guide.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1SourcesKey: oc
    .route({
      method: 'GET',
      path: '/v1/sources/{key}',
      tags: ['Sources'],
      summary: 'Get a source',
      description:
        'Returns a source with environment-specific settings, preprocess scripts, and event mappings.',
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(SourceSchema),
  putV1SourcesKey: oc
    .route({
      method: 'PUT',
      path: '/v1/sources/{key}',
      tags: ['Sources'],
      summary: 'Upsert a source',
      description:
        'Creates or updates a source with environment-specific settings, preprocess scripts, and event mappings.',
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        source: SourceRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ source: SourceSchema }),
        v.description('Wraps the Source response under the `source` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1SourcesKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/sources/{key}',
      tags: ['Sources'],
      summary: 'Delete a source',
      description:
        "Deletes a source by key from every environment in the project, not only the one in the\nrequest. The token needs the `sources:manage` permission in every environment. Sources aren't\nbranched, so the `branch` parameter isn't accepted.\n\nDeleting removes the source's settings in every environment and deactivates its event\nmappings, so its events stop triggering workflows. The workflows themselves are kept. The key\nis freed for a new source. A deleted source can't be restored.\n\nReturns a 422 with the code `source_in_use` while a goal, or a workflow's exit criteria,\nreferences the source in any environment. Archive those goals or remove those exit criteria\nfirst. Returns a 404 when no source has the key.\n",
      successStatus: 204,
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    ),
  putV1ReusableRequestsReusableRequestKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/reusable_requests/{reusable_request_key}/validate',
      tags: ['Reusable requests'],
      summary: 'Validate a reusable request',
      description:
        'Validates a reusable request payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        reusable_request: ReusableRequestRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ reusable_request: ReusableRequestSchema }),
        v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
        v.metadata({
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
      ),
    ),
  putV1CommitsIdPromote: oc
    .route({
      method: 'PUT',
      path: '/v1/commits/{id}/promote',
      tags: ['Commits'],
      summary: 'Promote one commit',
      description: 'Promotes one change to the subsequent environment.',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.object({ commit: CommitSchema, promote_group: PromoteGroupSchema }),
        v.description('Wraps the Commit response under the `commit` key.'),
        v.metadata({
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
      ),
    ),
  getV1HeadlessAccountsStatus: oc
    .route({
      method: 'GET',
      path: '/v1/headless_accounts/status',
      tags: ['Headless accounts'],
      summary: "Get a headless account's status",
      description:
        'Returns whether the headless account is still being set up, waiting to be claimed, claimed by a person, or past its claim window, and the monthly usage limits it has until it is claimed. Agents poll this endpoint to find out when a person has claimed the account.',
    })
    .output(HeadlessAccountStatusSchema),
  putV1MessageTypesMessageTypeKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/message_types/{message_type_key}/validate',
      tags: ['Message types'],
      summary: 'Validate message type',
      description:
        'Validates a message type payload without persisting it.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development.\n',
    })
    .input(
      v.object({
        message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        message_type: MessageTypeRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ message_type: MessageTypeSchema }),
        v.description('Wraps the MessageType response under the `message_type` key.'),
        v.metadata({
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
      ),
    ),
  putV1WorkflowsWorkflowKeyUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_key}/unarchive',
      tags: ['Workflows'],
      summary: 'Unarchive a workflow',
      description:
        "Restores an archived workflow by its original key, with every copy archived alongside it in\nother environments. The token needs the `workflows:manage` permission in every environment\nthat holds a copy of the archived workflow.\n\nThe workflow comes back inactive with its original key, so activate it to run it again. When\nthe key was archived more than once, the most recent archive in the environment is restored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nworkflow uses the key.\n",
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ workflow: WorkflowSchema }),
        v.description('Wraps the Workflow response under the `workflow` key.'),
        v.metadata({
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
      ),
    ),
  getV1Channels: oc
    .route({
      method: 'GET',
      path: '/v1/channels',
      tags: ['Channels'],
      summary: 'List channels',
      description:
        'Returns a paginated list of channels. Note: the list of channels is across the entire account, not scoped to an environment.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('environment_settings')),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(ChannelSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Channel. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1EnvironmentsEnvironmentSlug: oc
    .route({
      method: 'GET',
      path: '/v1/environments/{environment_slug}',
      tags: ['Environments'],
      summary: 'Get an environment',
      description: 'Returns a single environment by the `environment_slug`.',
    })
    .input(
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
    )
    .output(EnvironmentSchema),
  putV1EnvironmentsEnvironmentSlug: oc
    .route({
      method: 'PUT',
      path: '/v1/environments/{environment_slug}',
      tags: ['Environments'],
      summary: 'Update an environment',
      description:
        "Updates an environment. Omitted fields are left unchanged, and at least one field is required. What can change depends on the environment's `owner`. Environments you create (`user`) can change `name`, `label_color` and `hide_pii_data`. Renaming one also changes its slug, and the response holds the new slug. Later requests must use the new slug, and permission groups that reference the environment are updated to match. Production can change its `name`, but its slug stays `production`. Other Knock-defined environments, such as Development, can only change `label_color` and `hide_pii_data`. Sending them a `name` other than their current one returns an error.",
    })
    .input(
      v.object({
        environment_slug: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
        hide_pii_data: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
            ),
          ),
        ),
        label_color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A 3- or 6-digit hex color code for the environment label in the dashboard.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
            ),
          ),
        ),
      }),
    )
    .output(EnvironmentSchema),
  deleteV1EnvironmentsEnvironmentSlug: oc
    .route({
      method: 'DELETE',
      path: '/v1/environments/{environment_slug}',
      tags: ['Environments'],
      summary: 'Delete an environment',
      description:
        "Deletes an environment you created (`owner` is `user`). Every API key in the environment is revoked first, so any integration still using those keys stops working. A deleted environment can't be restored from the API or the dashboard. Knock-defined environments, such as Development and Production, can't be deleted. To delete a branch, use the delete branch endpoint.",
      successStatus: 204,
    })
    .input(
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['staging'] })) }),
    ),
  getV1Partials: oc
    .route({
      method: 'GET',
      path: '/v1/partials',
      tags: ['Partials'],
      summary: 'List partials',
      description: 'List all partials for a given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(PartialSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Partial. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1ChannelProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/v1/channel_providers/{provider_id}',
      tags: ['Channels'],
      summary: 'Get a channel provider',
      description:
        "Returns a channel provider with the settings it takes. This includes providers that existing\nchannels use but new channels can't, which `listChannelProviders` leaves out. Settings marked\n`secret` are write-only: a channel's secret values are never returned.\n\nReturns a 404 when no provider has the id, or when the provider isn't enabled for the account.\n",
    })
    .input(v.object({ provider_id: v.string() }))
    .output(ChannelProviderSchema),
  putV1WarehouseSyncsWarehouseSyncKeySettings: oc
    .route({
      method: 'PUT',
      path: '/v1/warehouse_syncs/{warehouse_sync_key}/settings',
      tags: ['Warehouse syncs'],
      summary: "Update a warehouse sync's settings",
      description:
        "Pauses or resumes a warehouse sync, or changes how often it runs. Settings take effect right away and don't need a publish.",
    })
    .input(
      v.object({
        warehouse_sync_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        enabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether the sync runs on its schedule.')),
        ),
        frequency_minutes: v.optional(
          v.pipe(
            v.union([
              v.literal(10),
              v.literal(15),
              v.literal(60),
              v.literal(360),
              v.literal(720),
              v.literal(1440),
            ]),
            v.description('How often the sync runs, in minutes.'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ warehouse_sync: WarehouseSyncSchema }),
        v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
        v.metadata({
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
      ),
    ),
  getV1MessageTypesMessageTypeKey: oc
    .route({
      method: 'GET',
      path: '/v1/message_types/{message_type_key}',
      tags: ['Message types'],
      summary: 'Get message type',
      description:
        'Retrieve a message type by its key. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
    })
    .input(
      v.object({
        message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(MessageTypeSchema),
  putV1MessageTypesMessageTypeKey: oc
    .route({
      method: 'PUT',
      path: '/v1/message_types/{message_type_key}',
      tags: ['Message types'],
      summary: 'Upsert message type',
      description:
        'Updates a message type, or creates a new one if it does not yet exist.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development. Requests\nagainst other root environments read and write that same catalog.\n',
    })
    .input(
      v.object({
        message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        message_type: MessageTypeRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ message_type: MessageTypeSchema }),
        v.description('Wraps the MessageType response under the `message_type` key.'),
        v.metadata({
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
      ),
    ),
  getV1MembersId: oc
    .route({
      method: 'GET',
      path: '/v1/members/{id}',
      tags: ['Members'],
      summary: 'Get a member',
      description: 'Returns a single member by their ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MemberSchema),
  deleteV1MembersId: oc
    .route({
      method: 'DELETE',
      path: '/v1/members/{id}',
      tags: ['Members'],
      summary: 'Remove a member',
      description: 'Removes a member from the account.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1AudiencesAudienceKey: oc
    .route({
      method: 'GET',
      path: '/v1/audiences/{audience_key}',
      tags: ['Audiences'],
      summary: 'Get an audience',
      description: 'Retrieve an audience by its key in a given environment.',
    })
    .input(
      v.object({
        audience_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(AudienceSchema),
  putV1AudiencesAudienceKey: oc
    .route({
      method: 'PUT',
      path: '/v1/audiences/{audience_key}',
      tags: ['Audiences'],
      summary: 'Upsert an audience',
      description:
        'Updates an audience of a given key, or creates a new one if it does not yet exist.',
    })
    .input(
      v.object({
        audience_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        audience: AudienceRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ audience: AudienceSchema }),
        v.description('Wraps the Audience response under the `audience` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1AudiencesAudienceKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/audiences/{audience_key}',
      tags: ['Audiences'],
      summary: 'Archive an audience',
      description: 'Archives a given audience across all environments.',
    })
    .input(
      v.object({
        audience_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving an audience.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1Webhooks: oc
    .route({
      method: 'GET',
      path: '/v1/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description: 'Returns a paginated list of outbound webhooks for a given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        event_type: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(WebhookSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Webhook. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  postV1Webhooks: oc
    .route({
      method: 'POST',
      path: '/v1/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description:
        'Creates a new outbound webhook in the given environment. The response includes\nthe `secret_key` which is only revealed at creation time.\n',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        webhook: WebhookRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ webhook: WebhookSchema }),
        v.description('Wraps the Webhook response under the `webhook` key.'),
        v.metadata({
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
      ),
    ),
  putV1PartialsPartialKeyDiscard: oc
    .route({
      method: 'PUT',
      path: '/v1/partials/{partial_key}/discard',
      tags: ['Partials'],
      summary: "Discard a partial's uncommitted changes",
      description:
        "Discards the uncommitted changes to a partial in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the partial unchanged when it has no uncommitted changes. Returns a 422 when the\npartial has never been committed, or can't be changed in the environment.\n",
    })
    .input(
      v.object({
        partial_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ partial: PartialSchema }),
        v.description('Wraps the Partial response under the `partial` key.'),
        v.metadata({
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
      ),
    ),
  getV1PreferenceCenter: oc
    .route({
      method: 'GET',
      path: '/v1/preference_center',
      tags: ['Preference center'],
      summary: 'Get preference center configuration',
      description: 'Returns the preference center configuration for the given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            config: v.pipe(
              v.object({}),
              v.description('The preference center configuration document.'),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether the preference center is enabled for recipients.'),
            ),
          }),
        ),
        v.description('The preference center configuration for a single environment.'),
        v.metadata({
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
      ),
    ),
  putV1PreferenceCenter: oc
    .route({
      method: 'PUT',
      path: '/v1/preference_center',
      tags: ['Preference center'],
      summary: 'Upsert preference center configuration',
      description:
        'Creates or updates the preference center configuration for the given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        config: v.pipe(
          v.object({}),
          v.description('The preference center configuration document.'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the preference center is enabled for recipients.'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            config: v.pipe(
              v.object({}),
              v.description('The preference center configuration document.'),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether the preference center is enabled for recipients.'),
            ),
          }),
        ),
        v.description('The preference center configuration for a single environment.'),
        v.metadata({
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
      ),
    ),
  putV1CommitsIdRevert: oc
    .route({
      method: 'PUT',
      path: '/v1/commits/{id}/revert',
      tags: ['Commits'],
      summary: 'Revert a commit',
      description:
        'Reverts a commit in the given environment. Creates and commits a new version of the\nresource that matches its version before the commit, and returns that new commit.\nUncommitted changes to the resource are discarded.\n\nMost resources can only be reverted in the development environment or a branch, unless\nwrites are allowed in every environment.\n',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ commit: CommitSchema }),
        v.description('The response from reverting a commit, with the new commit under `commit`.'),
        v.metadata({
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
      ),
    ),
  getV1Commits: oc
    .route({
      method: 'GET',
      path: '/v1/commits',
      tags: ['Commits'],
      summary: 'List commits',
      description:
        'Returns a paginated list of commits in a given environment. The commits are ordered from most recent first.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        promoted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resource_type: v.optional(
          v.union([
            v.picklist([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
            ),
          ]),
        ),
        resource_id: v.optional(v.string()),
        promote_group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        promoted_from_environment: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(CommitSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Commit. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  putV1Commits: oc
    .route({
      method: 'PUT',
      path: '/v1/commits',
      tags: ['Commits'],
      summary: 'Commit all changes',
      description:
        'Commit all changes across all resources in the given environment. When writes\nare limited to development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resource_type: v.optional(
          v.union([
            v.picklist([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
            ),
          ]),
        ),
        resource_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the commit operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from committing all changes.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  postV1HeadlessAccountsClaim: oc
    .route({
      method: 'POST',
      path: '/v1/headless_accounts/claim',
      tags: ['Headless accounts'],
      summary: 'Start claiming a headless account',
      description:
        "Starts handing the account to a person. Returns a link and a six-digit code for the agent to show that person. They open the link, sign in with the email given here, and type the code to become the account's owner. The service token keeps working afterwards. Starting a new claim replaces the previous link and code.",
    })
    .input(HeadlessAccountClaimRequestSchema)
    .output(HeadlessAccountClaimSchema),
  getV1WarehousesWarehouseKey: oc
    .route({
      method: 'GET',
      path: '/v1/warehouses/{warehouse_key}',
      tags: ['Warehouses'],
      summary: 'Get a warehouse',
      description: 'Retrieve a warehouse by its key.',
    })
    .input(
      v.object({
        warehouse_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(WarehouseSchema),
  getV1BillingSummary: oc
    .route({
      method: 'GET',
      path: '/v1/billing/summary',
      tags: ['Accounts'],
      summary: 'Get billing summary',
      description:
        'Returns a snapshot of the current draft invoice for the account, including amount due, plan, per-metric usage, and remaining credit blocks.',
    })
    .output(BillingSummarySchema),
  getV1WarehouseSyncs: oc
    .route({
      method: 'GET',
      path: '/v1/warehouse_syncs',
      tags: ['Warehouse syncs'],
      summary: 'List warehouse syncs',
      description: 'Returns a paginated list of warehouse syncs for the given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(WarehouseSyncSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of WarehouseSync. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1SchemasItemType: oc
    .route({
      method: 'GET',
      path: '/v1/schemas/{item_type}',
      tags: ['Schemas'],
      summary: 'Get an item schema',
      description:
        'Retrieve the configuration for an item schema (`user`, `tenant`, or `object`) in a given environment, including all of its configured properties.',
    })
    .input(
      v.object({
        item_type: v.string(),
        collection: v.optional(v.string()),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(v.object({})),
  putV1SchemasItemType: oc
    .route({
      method: 'PUT',
      path: '/v1/schemas/{item_type}',
      tags: ['Schemas'],
      summary: 'Upsert item schema properties',
      description:
        "Applies changes for the item schema properties in the request. Omitted properties are left unchanged; hide a property with `visible: false` rather than removing it. The required permissions depend on what changes: changing a property's display settings (`visible`/`description`) requires `item_schemas:manage`; changing a property's type or example, or adding a property, requires `item_schemas:edit`. Adding a property that is already hidden or already has a description requires both.",
    })
    .input(
      v.object({
        item_type: v.string(),
        collection: v.optional(v.string()),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(v.object({})),
  putV1BroadcastsBroadcastKeyCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/broadcasts/{broadcast_key}/cancel',
      tags: ['Broadcasts'],
      summary: 'Cancel a scheduled broadcast',
      description:
        'Cancels sending a scheduled broadcast. The broadcast will return to draft status.\n',
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ broadcast: BroadcastSchema }),
        v.description('Wraps the Broadcast response under the `broadcast` key.'),
        v.metadata({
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
      ),
    ),
  getV1ReusableRequests: oc
    .route({
      method: 'GET',
      path: '/v1/reusable_requests',
      tags: ['Reusable requests'],
      summary: 'List reusable requests',
      description: 'Returns a paginated list of reusable requests for an environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(ReusableRequestSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of ReusableRequest. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1EnvironmentsEnvironmentSlugDefaults: oc
    .route({
      method: 'GET',
      path: '/v1/environments/{environment_slug}/defaults',
      tags: ['Environments'],
      summary: 'Get environment defaults',
      description:
        'Returns the default settings for an environment. When no defaults have been set, `preference_set` and both timestamps are `null`.',
    })
    .input(
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['production'] })) }),
    )
    .output(EnvironmentDefaultsSchema),
  putV1EnvironmentsEnvironmentSlugDefaults: oc
    .route({
      method: 'PUT',
      path: '/v1/environments/{environment_slug}/defaults',
      tags: ['Environments'],
      summary: 'Upsert environment defaults',
      description:
        'Creates or replaces the default settings for an environment. The change applies to the environment immediately, including production. It is not committed or promoted, and concurrent writes are last-write-wins. The `preference_set` replaces any existing set in full, and `null` clears it.',
    })
    .input(
      v.object({
        environment_slug: v.pipe(v.string(), v.metadata({ examples: ['production'] })),
        preference_set: EnvironmentDefaultsPreferenceSetSchema,
      }),
    )
    .output(EnvironmentDefaultsSchema),
  getV1Branches: oc
    .route({
      method: 'GET',
      path: '/v1/branches',
      tags: ['Branches'],
      summary: 'List branches',
      description:
        'Returns a paginated list of branches. The branches will be returned in order of their last commit time (newest first).',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(BranchSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Branch. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  putV1PartialsPartialKeyUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/partials/{partial_key}/unarchive',
      tags: ['Partials'],
      summary: 'Unarchive a partial',
      description:
        "Restores an archived partial by its original key, with every copy archived alongside it in\nother environments. The token needs the `partials:manage` permission in every environment\nthat holds a copy of the archived partial.\n\nWhen the key was archived more than once, the most recent archive in the environment is\nrestored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\npartial uses the key.\n",
    })
    .input(
      v.object({
        partial_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ partial: PartialSchema }),
        v.description('Wraps the Partial response under the `partial` key.'),
        v.metadata({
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
      ),
    ),
  getV1ReusableRequestsReusableRequestKey: oc
    .route({
      method: 'GET',
      path: '/v1/reusable_requests/{reusable_request_key}',
      tags: ['Reusable requests'],
      summary: 'Get a reusable request',
      description: 'Retrieves a reusable request by its key.',
    })
    .input(
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ReusableRequestSchema),
  putV1ReusableRequestsReusableRequestKey: oc
    .route({
      method: 'PUT',
      path: '/v1/reusable_requests/{reusable_request_key}',
      tags: ['Reusable requests'],
      summary: 'Upsert a reusable request',
      description:
        "Updates a reusable request of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
    })
    .input(
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reusable_request: ReusableRequestRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ reusable_request: ReusableRequestSchema }),
        v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1ReusableRequestsReusableRequestKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/reusable_requests/{reusable_request_key}',
      tags: ['Reusable requests'],
      summary: 'Archive a reusable request',
      description: 'Archives a reusable request by key across all environments.',
    })
    .input(
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving a reusable request.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1PreferenceCategories: oc
    .route({
      method: 'GET',
      path: '/v1/preference_categories',
      tags: ['Preference categories'],
      summary: 'List preference categories',
      description:
        "Returns all preference categories in the project's catalog, ordered by name. Preference categories are project-scoped and not tied to an environment.",
    })
    .output(PreferenceCategoriesResponseSchema),
  getV1AuditLogs: oc
    .route({
      method: 'GET',
      path: '/v1/audit_logs',
      tags: ['Audit logs'],
      summary: 'List audit logs',
      description:
        "Returns a paginated list of audit log entries for the current account, across every environment and branch, including account-level entries that have no environment. Entries are ordered from most recent first.\n\nThe list includes user-visible changes and environment merges. Commits are returned by the commits endpoint. Entries outside the account's data retention window are omitted.\n",
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        action: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        actor_id: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
          ]),
        ),
        resource_type: v.optional(
          v.union([
            v.picklist([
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
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
            ),
          ]),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(AuditLogSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of AuditLog. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1EmailLayoutsEmailLayoutKey: oc
    .route({
      method: 'GET',
      path: '/v1/email_layouts/{email_layout_key}',
      tags: ['Email layouts'],
      summary: 'Get email layout',
      description: 'Retrieve an email layout by its key, in a given environment.',
    })
    .input(
      v.object({
        email_layout_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(EmailLayoutSchema),
  putV1EmailLayoutsEmailLayoutKey: oc
    .route({
      method: 'PUT',
      path: '/v1/email_layouts/{email_layout_key}',
      tags: ['Email layouts'],
      summary: 'Upsert email layout',
      description:
        "Updates an email layout, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
    })
    .input(
      v.object({
        email_layout_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        email_layout: EmailLayoutRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ email_layout: EmailLayoutSchema }),
        v.description('Wraps the EmailLayout response under the `email_layout` key.'),
        v.metadata({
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
      ),
    ),
  putV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: oc
    .route({
      method: 'PUT',
      path: '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}',
      tags: ['Goals'],
      summary: 'Attach a goal',
      description:
        "Attaches the goal to a workflow, guide, or broadcast in the given environment, or updates its attribution window. The attachment goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Workflows and guides must have been committed in the environment, and broadcasts must not have been sent. A resource holds one goal, so this replaces any other goal attached to it.",
    })
    .input(
      v.object({
        goal_key: v.string(),
        resource_type: v.picklist(['workflow', 'guide', 'broadcast']),
        resource_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        attachment: GoalAttachmentRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ attachment: GoalResourceAttachmentSchema }),
        v.description('Wraps the GoalResourceAttachment response under the `attachment` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}',
      tags: ['Goals'],
      summary: 'Detach a goal',
      description:
        "Detaches the goal from a workflow, guide, or broadcast in the given environment. The change goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Returns 404 when the goal isn't attached to the resource.",
    })
    .input(
      v.object({
        goal_key: v.string(),
        resource_type: v.picklist(['workflow', 'guide', 'broadcast']),
        resource_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the detach operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from detaching a goal.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  putV1BroadcastsBroadcastKeyRun: oc
    .route({
      method: 'PUT',
      path: '/v1/broadcasts/{broadcast_key}/run',
      tags: ['Broadcasts'],
      summary: 'Run a broadcast',
      description:
        'Runs the current version of a broadcast for the provided recipient without publishing the broadcast.',
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        recipient: v.pipe(
          v.strictObject({ id: v.pipe(v.string(), v.description('The ID of the user.')) }),
          v.description('The user to run the broadcast for.'),
        ),
        settings: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                sandbox_mode: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
                  ),
                ),
                skip_delay: v.pipe(
                  v.boolean(),
                  v.description('Whether to skip delay steps during the run.'),
                ),
              }),
            ),
            v.description('Settings that control how the broadcast run executes.'),
          ),
        ),
        step_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
            ),
          ),
        ),
        tenant: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The tenant to associate the broadcast run with. Must not contain whitespace.',
            ),
          ),
        ),
      }),
    )
    .output(BroadcastRunResponseSchema),
  postV1PartialsPreview: oc
    .route({
      method: 'POST',
      path: '/v1/partials/preview',
      tags: ['Partials'],
      summary: 'Preview a partial',
      description:
        'Renders a partial in isolation, without requiring the partial to be persisted in Knock.\n\nUseful for iterating on a partial locally and seeing how it renders against\nsample data.\n',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        data: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
            ),
          ),
        ),
        layout: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.nullable(v.string()),
                    v.description('The key of an existing email layout to use.'),
                  ),
                }),
              ),
            ),
            v.description(
              'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
            ),
          ),
        ),
        partial: PartialRequestSchema,
      }),
    )
    .output(PreviewPartialResponseSchema),
  postV1AssetsUploads: oc
    .route({
      method: 'POST',
      path: '/v1/assets/uploads',
      tags: ['Assets'],
      summary: 'Request an asset upload',
      description:
        'Returns a time-limited URL for uploading an asset file. PUT the file bytes to upload_url with Content-Type and Content-Length from this response, then create the asset with the returned key. This request does not store an asset. Assets are account-wide and do not require an environment parameter.',
      successStatus: 201,
    })
    .input(AssetUploadRequestSchema)
    .output(AssetUploadSchema),
  getV1Warehouses: oc
    .route({
      method: 'GET',
      path: '/v1/warehouses',
      tags: ['Warehouses'],
      summary: 'List warehouses',
      description:
        "Returns a paginated list of the project's warehouses. Warehouses are shared by every environment.",
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(WarehouseSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Warehouse. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  putV1EmailLayoutsEmailLayoutKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/email_layouts/{email_layout_key}/validate',
      tags: ['Email layouts'],
      summary: 'Validate email layout',
      description:
        'Validates an email layout payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        email_layout_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        email_layout: EmailLayoutRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ email_layout: EmailLayoutSchema }),
        v.description('Wraps the EmailLayout response under the `email_layout` key.'),
        v.metadata({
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
      ),
    ),
  putV1ReusableRequestsReusableRequestKeyUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/reusable_requests/{reusable_request_key}/unarchive',
      tags: ['Reusable requests'],
      summary: 'Unarchive a reusable request',
      description:
        "Unarchives a reusable request by key, with every copy archived alongside it in other\nenvironments.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live reusable request\nuses the key.\n",
    })
    .input(
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ reusable_request: ReusableRequestSchema }),
        v.description('Wraps the ReusableRequest response under the `reusable_request` key.'),
        v.metadata({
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
      ),
    ),
  getV1Members: oc
    .route({
      method: 'GET',
      path: '/v1/members',
      tags: ['Members'],
      summary: 'List members',
      description:
        'Returns a paginated list of members for the current account. Optionally filter by role.',
    })
    .input(
      v.object({
        role: v.optional(v.string()),
        email: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(MemberSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Member. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/{workflow_key}/steps/{step_ref}/preview_template',
      tags: ['Workflows'],
      summary: 'Preview a workflow template',
      description: 'Generates a rendered template for a given channel step in a workflow.',
    })
    .input(
      v.object({
        workflow_key: v.string(),
        step_ref: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        actor: v.optional(
          v.pipe(
            v.union([RecipientReferenceSchema, v.nullable(v.any())]),
            v.description('The actor to reference in the the workflow run.'),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.any(),
            v.description('The data to pass to the workflow template for rendering.'),
          ),
        ),
        recipient: RecipientReferenceSchema,
        tenant: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The tenant to associate the workflow with. Must not contain whitespace.',
            ),
          ),
        ),
      }),
    )
    .output(PreviewWorkflowTemplateResponseSchema),
  putV1TranslationsLocaleCodeValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/translations/{locale_code}/validate',
      tags: ['Translations'],
      summary: 'Validate translation',
      description:
        'Validates a translation payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        locale_code: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        translation: TranslationRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ translation: TranslationSchema }),
        v.description('Wraps the Translation response under the `translation` key.'),
        v.metadata({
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
      ),
    ),
  getV1WarehouseSyncsWarehouseSyncKeyRuns: oc
    .route({
      method: 'GET',
      path: '/v1/warehouse_syncs/{warehouse_sync_key}/runs',
      tags: ['Warehouse syncs'],
      summary: 'List warehouse sync runs',
      description: 'Returns the most recent runs of a warehouse sync, newest first.',
    })
    .input(
      v.object({
        warehouse_sync_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(WarehouseSyncRunSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  putV1PreferenceCategoriesName: oc
    .route({
      method: 'PUT',
      path: '/v1/preference_categories/{name}',
      tags: ['Preference categories'],
      summary: 'Upsert a preference category',
      description:
        'Creates a preference category by name. If a non-archived category with the same name already exists, returns the existing category.',
    })
    .input(v.object({ name: v.string() }))
    .output(
      v.pipe(
        v.object({ preference_category: PreferenceCategorySchema }),
        v.description('Wraps the PreferenceCategory response under the `preference_category` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1PreferenceCategoriesName: oc
    .route({
      method: 'DELETE',
      path: '/v1/preference_categories/{name}',
      tags: ['Preference categories'],
      summary: 'Delete a preference category',
      description: 'Archives a preference category by name.',
      successStatus: 204,
    })
    .input(v.object({ name: v.string() })),
  putV1BranchesBranchSlugRebase: oc
    .route({
      method: 'PUT',
      path: '/v1/branches/{branch_slug}/rebase',
      tags: ['Branches'],
      summary: 'Rebase a branch',
      description:
        'Rebases a branch onto the development environment, bringing in new and updated resources while preserving commits made on the branch.',
    })
    .input(
      v.object({
        branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(BranchSchema),
  getV1Broadcasts: oc
    .route({
      method: 'GET',
      path: '/v1/broadcasts',
      tags: ['Broadcasts'],
      summary: 'List broadcasts',
      description:
        'Returns a paginated list of broadcasts available in a given environment. The broadcasts are returned ordered by creation time (newest first).',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(BroadcastSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Broadcast. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1Workflows: oc
    .route({
      method: 'GET',
      path: '/v1/workflows',
      tags: ['Workflows'],
      summary: 'List workflows',
      description:
        'Returns a paginated list of workflows available in a given environment. The workflows are returned alphabetically by `key`.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(WorkflowSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of Workflow. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  putV1WorkflowsWorkflowKeyDiscard: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_key}/discard',
      tags: ['Workflows'],
      summary: "Discard a workflow's uncommitted changes",
      description:
        "Discards the uncommitted changes to a workflow in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the workflow unchanged when it has no uncommitted changes. Returns a 422 when the\nworkflow has never been committed, or can't be changed in the environment.\n",
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ workflow: WorkflowSchema }),
        v.description('Wraps the Workflow response under the `workflow` key.'),
        v.metadata({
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
      ),
    ),
  putV1GuidesGuideKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/guides/{guide_key}/validate',
      tags: ['Guides'],
      summary: 'Validate a guide',
      description:
        'Validates a guide payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        guide: GuideRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ guide: GuideSchema }),
        v.description('Wraps the Guide response under the `guide` key.'),
        v.metadata({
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
      ),
    ),
  putV1WorkflowsWorkflowKeyRun: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_key}/run',
      tags: ['Workflows'],
      summary: 'Run a workflow',
      description:
        'Runs the latest version of a committed workflow in a given environment using the params provided.',
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        actor: v.optional(
          v.pipe(
            v.union([
              RecipientReferenceSchema,
              InlineIdentifyUserRequestSchema,
              v.nullable(v.any()),
            ]),
            v.description('The actor to reference in the the workflow run.'),
          ),
        ),
        cancellation_key: v.optional(
          v.pipe(v.nullable(v.string()), v.description('A key to cancel the workflow run.')),
        ),
        data: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
            ),
          ),
        ),
        recipients: v.pipe(
          v.array(v.union([RecipientReferenceSchema, InlineIdentifyUserRequestSchema])),
          v.description(
            'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
          ),
        ),
        step_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
            ),
          ),
        ),
        tenant: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tenant to associate the workflow run with. Must not contain whitespace.',
            ),
          ),
        ),
      }),
    )
    .output(RunWorkflowResponseSchema),
  putV1BroadcastsBroadcastKeySend: oc
    .route({
      method: 'PUT',
      path: '/v1/broadcasts/{broadcast_key}/send',
      tags: ['Broadcasts'],
      summary: 'Send a broadcast',
      description: 'Sends a broadcast immediately or schedules it to send at a future time.\n',
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        send_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
            ),
            v.metadata({ examples: ['2024-03-20T10:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ broadcast: BroadcastSchema }),
        v.description('Wraps the Broadcast response under the `broadcast` key.'),
        v.metadata({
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
      ),
    ),
  putV1GuidesGuideKeyDiscard: oc
    .route({
      method: 'PUT',
      path: '/v1/guides/{guide_key}/discard',
      tags: ['Guides'],
      summary: "Discard a guide's uncommitted changes",
      description:
        "Discards the uncommitted changes to a guide in a given environment, returning it to its last\ncommitted version. Other environments aren't changed.\n\nReturns the guide unchanged when it has no uncommitted changes. Returns a 422 when the guide\nhas never been committed, or can't be changed in the environment.\n",
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ guide: GuideSchema }),
        v.description('Wraps the Guide response under the `guide` key.'),
        v.metadata({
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
      ),
    ),
  putV1BroadcastsBroadcastKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/broadcasts/{broadcast_key}/validate',
      tags: ['Broadcasts'],
      summary: 'Validate a broadcast',
      description: 'Validates a broadcast payload without persisting it.\n',
    })
    .input(
      v.object({
        broadcast_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        broadcast: BroadcastRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ broadcast: BroadcastSchema }),
        v.description('Wraps the Broadcast response under the `broadcast` key.'),
        v.metadata({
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
      ),
    ),
  putV1GuidesGuideKeyUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/guides/{guide_key}/unarchive',
      tags: ['Guides'],
      summary: 'Unarchive a guide',
      description:
        "Unarchives the newest archive of a guide by key, with every copy archived alongside it in\nother environments. Each restored copy comes back inactive.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live guide uses the\nkey.\n",
    })
    .input(
      v.object({
        guide_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({ guide: GuideSchema }),
        v.description('Wraps the Guide response under the `guide` key.'),
        v.metadata({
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
      ),
    ),
  putV1SchemasItemTypeValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/schemas/{item_type}/validate',
      tags: ['Schemas'],
      summary: "Validate an item schema's configuration",
      description:
        'Checks an item schema configuration payload and reports which permissions it would require, without saving any changes.',
    })
    .input(
      v.object({
        item_type: v.string(),
        collection: v.optional(v.string()),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
      }),
    )
    .output(v.object({})),
  getV1ChannelGroupsChannelGroupKey: oc
    .route({
      method: 'GET',
      path: '/v1/channel_groups/{channel_group_key}',
      tags: ['Channel Groups'],
      summary: 'Get a channel group',
      description: 'Get a channel group by its key.',
    })
    .input(v.object({ channel_group_key: v.string() }))
    .output(ChannelGroupSchema),
  putV1ChannelGroupsChannelGroupKey: oc
    .route({
      method: 'PUT',
      path: '/v1/channel_groups/{channel_group_key}',
      tags: ['Channel Groups'],
      summary: 'Upsert a channel group',
      description:
        'Creates or updates a channel group by key. Channel groups are account-wide, so a change takes\neffect immediately in every environment, without a commit.\n\nWhen `operator` is `any` and the group has more than one rule, every rule except the last must\nbe an `if` or `unless` rule. Returns a 422 when an `always` rule comes before the last rule.\n',
    })
    .input(v.object({ channel_group_key: v.string(), channel_group: ChannelGroupRequestSchema }))
    .output(
      v.pipe(
        v.object({ channel_group: ChannelGroupSchema }),
        v.description('Wraps the ChannelGroup response under the `channel_group` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1ChannelGroupsChannelGroupKey: oc
    .route({
      method: 'DELETE',
      path: '/v1/channel_groups/{channel_group_key}',
      tags: ['Channel Groups'],
      summary: 'Delete a channel group',
      description:
        "Archives (soft deletes) a channel group by key. Channel groups are account-wide, so this\ndeletes the group in every environment.\n\nReturns a 422 with the code `channel_group_in_use` while a workflow that isn't archived, or a\nbroadcast that hasn't been sent, targets the group in any environment or branch. Knock checks\nboth a workflow's saved changes and its published version. Deleting a group frees its key, so\nupserting the same key afterward creates a new channel group.\n",
      successStatus: 204,
    })
    .input(v.object({ channel_group_key: v.string() })),
  getV1SourcesKeyEvents: oc
    .route({
      method: 'GET',
      path: '/v1/sources/{key}/events',
      tags: ['Sources'],
      summary: 'List source events',
      description: 'Returns known unique events received by a source in the requested environment.',
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(SourceEventsResponseSchema),
  putV1WarehouseSyncsWarehouseSyncKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/warehouse_syncs/{warehouse_sync_key}/validate',
      tags: ['Warehouse syncs'],
      summary: 'Validate a warehouse sync',
      description:
        'Checks a warehouse sync payload the way an upsert would, without saving it. Returns the payload as sent.',
    })
    .input(
      v.object({
        warehouse_sync_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        warehouse_sync: WarehouseSyncRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
        v.description('Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.'),
        v.metadata({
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
      ),
    ),
  getV1SourceProviders: oc
    .route({
      method: 'GET',
      path: '/v1/source_providers',
      tags: ['Sources'],
      summary: 'List source providers',
      description: 'Returns the source provider templates available for creating sources.',
    })
    .output(SourceProvidersResponseSchema),
  putV1AudiencesAudienceKeyValidate: oc
    .route({
      method: 'PUT',
      path: '/v1/audiences/{audience_key}/validate',
      tags: ['Audiences'],
      summary: 'Validate an audience',
      description: 'Validates an audience payload without persisting it.',
    })
    .input(
      v.object({
        audience_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        audience: AudienceRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ audience: AudienceSchema }),
        v.description('Wraps the Audience response under the `audience` key.'),
        v.metadata({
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
      ),
    ),
  getV1Tags: oc
    .route({
      method: 'GET',
      path: '/v1/tags',
      tags: ['Tags'],
      summary: 'List tags',
      description:
        "Returns all tags in the project's catalog, ordered by name. Tags are project-scoped and not tied to an environment.",
    })
    .output(TagsResponseSchema),
  putV1PreferenceCenterReset: oc
    .route({
      method: 'PUT',
      path: '/v1/preference_center/reset',
      tags: ['Preference center'],
      summary: 'Reset preference center configuration to default',
      description:
        'Resets the preference center configuration for the given environment to the built-in default content. The `enabled` flag is preserved.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            config: v.pipe(
              v.object({}),
              v.description('The preference center configuration document.'),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether the preference center is enabled for recipients.'),
            ),
          }),
        ),
        v.description('The preference center configuration for a single environment.'),
        v.metadata({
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
      ),
    ),
  postV1ApiKeysExchange: oc
    .route({
      method: 'POST',
      path: '/v1/api_keys/exchange',
      tags: ['API keys'],
      summary: 'Exchange for API key',
      description:
        "Given an authenticated service token, exchanges it for an API key that can be used to make requests to the public API. Returns the environment's secret key by default. Pass `type=public` to get its public key instead, for client-side integrations.",
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        type: v.optional(v.optional(v.picklist(['secret', 'public']), 'secret')),
      }),
    )
    .output(
      v.pipe(
        v.object({
          api_key: v.pipe(
            v.string(),
            v.description('The API key exchanged from the service token, of the requested `type`.'),
          ),
        }),
        v.description('Returns an API key that can be used to make requests to the public API.'),
        v.metadata({ examples: [{ api_key: 'sk_1234567890' }] }),
      ),
    ),
  getV1WebhooksId: oc
    .route({
      method: 'GET',
      path: '/v1/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      description: 'Retrieves a single outbound webhook by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(WebhookSchema),
  putV1WebhooksId: oc
    .route({
      method: 'PUT',
      path: '/v1/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description: 'Updates an existing outbound webhook.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        webhook: WebhookRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ webhook: WebhookSchema }),
        v.description('Wraps the Webhook response under the `webhook` key.'),
        v.metadata({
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
      ),
    ),
  deleteV1WebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/v1/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Archive a webhook',
      description: 'Archives an outbound webhook.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          result: v.pipe(
            v.string(),
            v.description('The result of the archive operation.'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
        v.description('The response from archiving a webhook.'),
        v.metadata({ examples: [{ result: 'success' }] }),
      ),
    ),
  getV1WarehouseSyncsWarehouseSyncKey: oc
    .route({
      method: 'GET',
      path: '/v1/warehouse_syncs/{warehouse_sync_key}',
      tags: ['Warehouse syncs'],
      summary: 'Get a warehouse sync',
      description: 'Retrieve a warehouse sync by its key in a given environment.',
    })
    .input(
      v.object({
        warehouse_sync_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(WarehouseSyncSchema),
  putV1WarehouseSyncsWarehouseSyncKey: oc
    .route({
      method: 'PUT',
      path: '/v1/warehouse_syncs/{warehouse_sync_key}',
      tags: ['Warehouse syncs'],
      summary: 'Upsert a warehouse sync',
      description:
        'Creates a warehouse sync, or saves a new draft of it if it exists. Fields left out keep their current values. Pass `commit=true` to publish the draft. A draft that fails to publish stays saved.',
    })
    .input(
      v.object({
        warehouse_sync_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        warehouse_sync: WarehouseSyncRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ warehouse_sync: WarehouseSyncSchema }),
        v.description('Wraps the WarehouseSync response under the `warehouse_sync` key.'),
        v.metadata({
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
      ),
    ),
  postV1GoalsGoalKeyClone: oc
    .route({
      method: 'POST',
      path: '/v1/goals/{goal_key}/clone',
      tags: ['Goals'],
      summary: 'Clone a goal',
      description: 'Clones a goal into a destination environment.',
    })
    .input(
      v.object({
        goal_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        clone: CloneGoalRequestSchema,
      }),
    )
    .output(
      v.pipe(
        v.object({ goal: GoalSchema }),
        v.description('Wraps the Goal response under the `goal` key.'),
        v.metadata({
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
      ),
    ),
  putV1WorkflowsWorkflowKeyActivate: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_key}/activate',
      tags: ['Workflows'],
      summary: 'Activate a workflow',
      description:
        'Activates (or deactivates) a workflow in a given environment. Read more in the [docs](https://docs.knock.app/concepts/workflows#workflow-status).\n\nNote: This immediately enables or disables a workflow in a given environment without needing to go through environment promotion.\n',
    })
    .input(
      v.object({
        workflow_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        status: v.pipe(
          v.boolean(),
          v.description(
            'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ workflow: WorkflowSchema }),
        v.description('Wraps the Workflow response under the `workflow` key.'),
        v.metadata({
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
      ),
    ),
  getV1ChannelsChannelKey: oc
    .route({
      method: 'GET',
      path: '/v1/channels/{channel_key}',
      tags: ['Channels'],
      summary: 'Get a channel',
      description:
        'Returns a channel with all environment-specific settings. Secret values in provider settings are obfuscated unless they are Liquid templates (e.g., `{{ vars.api_key }}`).',
    })
    .input(v.object({ channel_key: v.string() }))
    .output(ChannelSchema),
  getV1EmailLayouts: oc
    .route({
      method: 'GET',
      path: '/v1/email_layouts',
      tags: ['Email layouts'],
      summary: 'List email layouts',
      description: 'Returns a paginated list of email layouts available in a given environment.',
    })
    .input(
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hide_uncommitted_changes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          entries: v.pipe(v.array(EmailLayoutSchema), v.description('A list of entries.')),
          page_info: PageInfoSchema,
        }),
        v.description(
          'A paginated list of EmailLayout. Contains a list of entries and page information.',
        ),
        v.metadata({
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
      ),
    ),
  getV1SourceProvidersKey: oc
    .route({
      method: 'GET',
      path: '/v1/source_providers/{key}',
      tags: ['Sources'],
      summary: 'Get a source provider',
      description: 'Returns a source provider template available for creating sources.',
    })
    .input(
      v.object({
        key: v.string(),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'branding',
                'default_action_mappings',
                'example_payloads',
                'preprocessing_script',
                'static_fields',
              ]),
            ),
          ),
        ),
      }),
    )
    .output(SourceProviderResponseSchema),
  getV1BranchesBranchSlug: oc
    .route({
      method: 'GET',
      path: '/v1/branches/{branch_slug}',
      tags: ['Branches'],
      summary: 'Get a branch',
      description: 'Returns a single branch by the `branch_slug`.',
    })
    .input(
      v.object({
        branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(BranchSchema),
  postV1BranchesBranchSlug: oc
    .route({
      method: 'POST',
      path: '/v1/branches/{branch_slug}',
      tags: ['Branches'],
      summary: 'Create a branch',
      description: 'Creates a new branch off of the development environment with the given slug.',
      successStatus: 201,
    })
    .input(
      v.object({
        branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(BranchSchema),
  deleteV1BranchesBranchSlug: oc
    .route({
      method: 'DELETE',
      path: '/v1/branches/{branch_slug}',
      tags: ['Branches'],
      summary: 'Delete a branch',
      description: 'Deletes a branch by the `branch_slug`.',
      successStatus: 204,
    })
    .input(
      v.object({
        branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    ),
  getV1SourcesKeyLogs: oc
    .route({
      method: 'GET',
      path: '/v1/sources/{key}/logs',
      tags: ['Sources'],
      summary: 'List source logs',
      description:
        'Returns event logs received by a source in the requested environment. Supports filtering by date/time, event, and log ID.',
    })
    .input(
      v.object({
        key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        date: v.optional(v.string()),
        starting_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ending_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        event: v.optional(v.string()),
        id: v.optional(v.string()),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('actions')),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(SourceLogsResponseSchema),
  getV1GoalsGoalKeyAttachments: oc
    .route({
      method: 'GET',
      path: '/v1/goals/{goal_key}/attachments',
      tags: ['Goals'],
      summary: "List a goal's attachments",
      description:
        'Returns the workflows, guides, and broadcasts the goal is attached to in the given environment.',
    })
    .input(
      v.object({
        goal_key: v.string(),
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          attachments: v.pipe(
            v.array(GoalResourceAttachmentSchema),
            v.description("The goal's attachments in the environment."),
          ),
        }),
        v.description("The goal's attachments in the environment."),
        v.metadata({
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
      ),
    ),
}
