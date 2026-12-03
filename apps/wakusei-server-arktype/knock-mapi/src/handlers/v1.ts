import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getV1VariablesKey = os
  .route({
    method: 'GET',
    path: '/v1/variables/{key}',
    tags: ['Variables'],
    summary: 'Get a variable',
    description: 'Returns a single variable by key with per-environment value overrides.',
  })
  .input(type({ key: type('string') }))
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1VariablesKey = os
  .route({
    method: 'PUT',
    path: '/v1/variables/{key}',
    tags: ['Variables'],
    summary: 'Upsert a variable',
    description:
      'Creates or updates a variable by key, along with its per-environment overrides. On an update, any attribute or environment that is omitted or null is left unchanged, and an empty string unsets it. The response never includes the value of a secret variable.',
  })
  .input(
    type({
      key: type('string'),
      'description?': type('string | null').describe(
        'The description of the variable. When omitted or null on an update, the existing description is kept. An empty string clears it.',
      ),
      'environment_values?': type({ '[string]': 'string | null' }).describe(
        'A map of root environment slugs to override values. An environment that is omitted or null is left unchanged. An empty string clears the override, so the default value applies.',
      ),
      type: type("'public' | 'secret'").describe(
        'The type of the variable. Required, and it cannot be changed after the variable is created.',
      ),
      'value?': type('string | null').describe(
        'The default value of the variable. Required when creating a variable, unless `environment_values` sets a value for at least one environment. When omitted or null on an update, the existing value is kept. An empty string clears the default value.',
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1VariablesKey = os
  .route({
    method: 'DELETE',
    path: '/v1/variables/{key}',
    tags: ['Variables'],
    summary: 'Delete a variable',
    description:
      'Deletes a variable and all of its environment overrides. When an environment is specified, only the override for that environment is cleared, so the default value applies there.',
    successStatus: 204,
  })
  .input(type({ key: type('string'), 'environment?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Goals = os
  .route({
    method: 'GET',
    path: '/v1/goals',
    tags: ['Goals'],
    summary: 'List goals',
    description: 'Returns a paginated list of goals for the given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      entries: type(GoalSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Goal. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsWorkflowKey = os
  .route({
    method: 'GET',
    path: '/v1/workflows/{workflow_key}',
    tags: ['Workflows'],
    summary: 'Get a workflow',
    description: 'Retrieve a workflow by its key in a given environment.',
  })
  .input(
    type({
      workflow_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(ShowWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowKey = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_key}',
    tags: ['Workflows'],
    summary: 'Upsert a workflow',
    description:
      "Updates a workflow of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
  })
  .input(
    type({
      workflow_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      workflow: WorkflowRequestSchema,
    }),
  )
  .output(
    type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WorkflowsWorkflowKey = os
  .route({
    method: 'DELETE',
    path: '/v1/workflows/{workflow_key}',
    tags: ['Workflows'],
    summary: 'Archive a workflow',
    description:
      "Archives a workflow by key across all environments, not only the one in the request. The\ntoken needs the `workflows:manage` permission in every environment that holds a copy of the\nworkflow.\n\nArchiving renames the workflow's key in every environment, so a new workflow can use the key.\nThe archived workflow is deactivated and read-only. The response returns `result` with the\nvalue `success`, and the workflow with its archived key. Restore it with the unarchive\nendpoint, using its original key.\n\nReturns a 404 when no live workflow has the key, including when it's already archived.\n",
  })
  .input(type({ workflow_key: type('string'), 'environment?': type('string') }))
  .output(
    type({
      result: type('string').describe('The result of the archive operation.'),
      workflow: WorkflowSchema,
    }).describe('The response from archiving a workflow.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CommitsId = os
  .route({
    method: 'GET',
    path: '/v1/commits/{id}',
    tags: ['Commits'],
    summary: 'Get a commit',
    description: 'Retrieve a single commit by its ID.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(CommitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesKeyStatus = os
  .route({
    method: 'GET',
    path: '/v1/sources/{key}/status',
    tags: ['Sources'],
    summary: 'Get source status',
    description:
      'Returns source activity and workflow-trigger mappings that need action in the requested environment.',
  })
  .input(type({ key: type('string'), 'environment?': type('string') }))
  .output(SourceStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PartialsPartialKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/partials/{partial_key}/validate',
    tags: ['Partials'],
    summary: 'Validate a partial',
    description:
      'Validates a partial payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      partial_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      partial: PartialRequestSchema,
    }),
  )
  .output(
    type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChannelProviders = os
  .route({
    method: 'GET',
    path: '/v1/channel_providers',
    tags: ['Channels'],
    summary: 'List channel providers',
    description:
      "Returns the providers available for creating channels, with the settings each provider takes.\nProviders that existing channels use but new channels can't are left out; get them with\n`getChannelProvider`. Settings marked `secret` are write-only: a channel's secret values are\nnever returned.\n\nSome providers require more settings depending on another setting's value, such as the\ncertificate or token fields for APNs' `auth_scheme`. Those are checked when the channel's\nsettings are saved.\n",
  })
  .output(ChannelProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Whoami = os
  .route({
    method: 'GET',
    path: '/v1/whoami',
    tags: ['Accounts'],
    summary: 'Verify scope',
    description:
      'Return information about the current calling scope. Will either be a service token or from an OAuth context.',
  })
  .output(WhoamiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Sources = os
  .route({
    method: 'GET',
    path: '/v1/sources',
    tags: ['Sources'],
    summary: 'List sources',
    description: 'Returns connected sources for the project.',
  })
  .input(
    type({
      'environment?': type('string'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'environment_settings'[]"),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EmailLayoutsPreview = os
  .route({
    method: 'POST',
    path: '/v1/email_layouts/preview',
    tags: ['Email layouts'],
    summary: 'Preview an email layout',
    description:
      'Renders an email layout preview, without requiring a layout to be persisted within Knock.\nThis is useful for previewing layouts in isolation, before saving them.\n',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'actor?': type(RecipientReferenceSchema)
        .or('unknown | null')
        .describe('The actor to reference in the preview.'),
      'data?': type('unknown').describe('The data to pass to the layout for rendering.'),
      email_layout: EmailLayoutRequestSchema,
      recipient: RecipientReferenceSchema,
      'tenant?': type('string | null').describe(
        'The tenant to associate with the preview. Must not contain whitespace.',
      ),
      'workflow?': type(
        type({
          'categories?': type('string[] | null').describe('Workflow categories.'),
          key: type('string').describe('The workflow key.'),
        }),
      )
        .or('null')
        .describe(
          'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
        ),
    }),
  )
  .output(PreviewEmailLayoutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_key}/validate',
    tags: ['Workflows'],
    summary: 'Validate a workflow',
    description:
      'Validates a workflow payload without persisting it. Some read-only fields will be empty as they are generated by the system when persisted.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      workflow_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      workflow: WorkflowRequestSchema,
    }),
  )
  .output(
    type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessageTypes = os
  .route({
    method: 'GET',
    path: '/v1/message_types',
    tags: ['Message types'],
    summary: 'List message types',
    description:
      'Returns a paginated list of message types. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(MessageTypeSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of MessageType. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GoalsGoalKey = os
  .route({
    method: 'GET',
    path: '/v1/goals/{goal_key}',
    tags: ['Goals'],
    summary: 'Get a goal',
    description: 'Retrieve a goal by its key in a given environment.',
  })
  .input(
    type({
      goal_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GoalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GoalsGoalKey = os
  .route({
    method: 'PUT',
    path: '/v1/goals/{goal_key}',
    tags: ['Goals'],
    summary: 'Upsert a goal',
    description:
      'Updates a goal of a given key, or creates a new one if it does not yet exist. The goal is published immediately; this endpoint does not accept a commit parameter.',
  })
  .input(
    type({
      goal_key: type('string'),
      'environment?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      goal: GoalRequestSchema,
    }),
  )
  .output(type({ goal: GoalSchema }).describe('Wraps the Goal response under the `goal` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GoalsGoalKey = os
  .route({
    method: 'DELETE',
    path: '/v1/goals/{goal_key}',
    tags: ['Goals'],
    summary: 'Archive a goal',
    description:
      'Archives a given goal in this environment. Refuses if a workflow, guide, or broadcast in this environment is attached to the goal.',
  })
  .input(type({ goal_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving a goal.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Environments = os
  .route({
    method: 'GET',
    path: '/v1/environments',
    tags: ['Environments'],
    summary: 'List environments',
    description: 'Returns a paginated list of visible environments in catalog order.',
  })
  .input(
    type({
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(EnvironmentSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of Environment. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Environments = os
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
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/v1/assets/{asset_id}',
    tags: ['Assets'],
    summary: 'Archive an asset',
    description:
      'Archives a library or template image asset by id. The stored file remains at its URL. Other asset types, unknown ids, and already archived assets are not found. Assets are account-wide and do not require an environment parameter.',
  })
  .input(type({ asset_id: type('string.uuid') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving an asset.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Assets = os
  .route({
    method: 'GET',
    path: '/v1/assets',
    tags: ['Assets'],
    summary: 'List assets',
    description:
      'Returns a paginated list of active account assets. Assets are account-wide and do not require an environment parameter.',
  })
  .input(
    type({
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(AssetSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Asset. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Assets = os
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
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BroadcastsBroadcastKey = os
  .route({
    method: 'GET',
    path: '/v1/broadcasts/{broadcast_key}',
    tags: ['Broadcasts'],
    summary: 'Get a broadcast',
    description: 'Get a broadcast by its key in a given environment.',
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(BroadcastSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BroadcastsBroadcastKey = os
  .route({
    method: 'PUT',
    path: '/v1/broadcasts/{broadcast_key}',
    tags: ['Broadcasts'],
    summary: 'Upsert a broadcast',
    description:
      'Updates a broadcast of a given key, or creates a new one if it does not yet exist.\n',
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      broadcast: BroadcastRequestSchema,
    }),
  )
  .output(
    type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BroadcastsBroadcastKey = os
  .route({
    method: 'DELETE',
    path: '/v1/broadcasts/{broadcast_key}',
    tags: ['Broadcasts'],
    summary: 'Archive a broadcast',
    description:
      "Archives a broadcast in a given environment. A broadcast lives in one environment, so no\nother environment is changed.\n\nArchiving renames the broadcast's key, so a new broadcast can use the key. It also cancels a\nscheduled send, returning the broadcast to draft, and detaches its goal. A sent broadcast can\nbe archived too. Restore it with the unarchive endpoint, using its original key.\n\nReturns a 404 when no live broadcast has the key, including when it's already archived.\n",
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving a broadcast.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Feedback = os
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
    type({ feedback: FeedbackSchema }).describe(
      'Wraps the Feedback response under the `feedback` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesPreview = os
  .route({
    method: 'POST',
    path: '/v1/templates/preview',
    tags: ['Templates'],
    summary: 'Preview a template',
    description:
      'Renders a template preview, without requiring a template to be persisted within Knock.\nThis is useful for previewing templates in isolation, without the need to use a workflow.\n\nFor email templates, you can optionally specify a layout by key or provide inline layout content.\n',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'actor?': type(RecipientReferenceSchema)
        .or('unknown | null')
        .describe('The actor to reference in the preview.'),
      channel_type: type("'email' | 'sms' | 'push' | 'chat' | 'in_app_feed'").describe(
        'The channel type of the template to preview.',
      ),
      'data?': type('unknown').describe('The data to pass to the template for rendering.'),
      'layout?': type(
        type({
          'html_content?': type('string | null').describe(
            'Inline HTML content for the layout. Must include `{{ content }}` placeholder.',
          ),
          'key?': type('string | null').describe('The key of an existing email layout to use.'),
          'text_content?': type('string | null').describe('Inline text content for the layout.'),
        }),
      )
        .or('null')
        .describe(
          'Email layout configuration. Only applicable for email channel type. Falls back to environment default if not provided.',
        ),
      recipient: RecipientReferenceSchema,
      template: type(
        type(type(type(EmailTemplateSchema).or(SmsTemplateSchema)).or(PushTemplateSchema)).or(
          ChatTemplateSchema,
        ),
      )
        .or(InAppFeedTemplateSchema)
        .describe('The template content to preview. Structure depends on channel_type.'),
      'tenant?': type('string | null').describe(
        'The tenant to associate with the preview. Must not contain whitespace.',
      ),
      'workflow?': type(
        type({
          'categories?': type('string[] | null').describe('Workflow categories.'),
          'commercial?': type('boolean | null').describe(
            'Whether the workflow is marked as commercial messaging.',
          ),
          key: type('string').describe('The workflow key.'),
          'override_preferences?': type('boolean | null').describe(
            'Whether to ignore recipient preferences for a given type of notification. If true, will send for every channel in the workflow even if the recipient has opted out of a certain kind. Defaults to false.',
          ),
        }),
      )
        .or('null')
        .describe(
          'Optional workflow context for variable hydration. When provided, recipient/actor/tenant are resolved via Knock.',
        ),
    }),
  )
  .output(PreviewTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuidesGuideKeyActivate = os
  .route({
    method: 'PUT',
    path: '/v1/guides/{guide_key}/activate',
    tags: ['Guides'],
    summary: 'Activate a guide',
    description:
      'Activates (or deactivates) a guide in a given environment. You can either set the active status immediately or schedule it.\n\nNote: This immediately enables or disables a guide in a given environment without needing to go through environment promotion.\n',
  })
  .input(
    type({ guide_key: type('string'), 'environment?': type('string'), 'branch?': type('string') }),
  )
  .output(type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AudiencesAudienceKeyDiscard = os
  .route({
    method: 'PUT',
    path: '/v1/audiences/{audience_key}/discard',
    tags: ['Audiences'],
    summary: "Discard an audience's uncommitted changes",
    description:
      "Discards the uncommitted changes to an audience in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the audience unchanged when it has no uncommitted changes. Returns a 422 when the\naudience has never been committed, or can't be changed in the environment. Audiences aren't\nbranched, so passing a `branch` returns a 422.\n",
  })
  .input(type({ audience_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ audience: AudienceSchema }).describe(
      'Wraps the Audience response under the `audience` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CommitsPromote = os
  .route({
    method: 'PUT',
    path: '/v1/commits/promote',
    tags: ['Commits'],
    summary: 'Promote all changes',
    description:
      'Promote all changes across all resources to the target environment from its preceding environment.',
  })
  .input(
    type({
      to_environment: type('string'),
      'branch?': type('string'),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_id?': type('string'),
    }),
  )
  .output(
    type({
      promote_group: type(PromoteGroupSchema)
        .or('null')
        .describe('A summary of the promote, or null if there were no changes to promote.'),
      result: type('string').describe('The result of the promote operation.'),
    }).describe('The response from promoting all changes.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WarehouseSyncsWarehouseSyncKeyRun = os
  .route({
    method: 'PUT',
    path: '/v1/warehouse_syncs/{warehouse_sync_key}/run',
    tags: ['Warehouse syncs'],
    summary: 'Run a warehouse sync',
    description:
      'Starts a run of the published warehouse sync now, instead of waiting for its schedule. Refused while a run is in progress.',
  })
  .input(type({ warehouse_sync_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ warehouse_sync: WarehouseSyncSchema }).describe(
      'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Guides = os
  .route({
    method: 'GET',
    path: '/v1/guides',
    tags: ['Guides'],
    summary: 'List guides',
    description: 'Returns a paginated list of guides available in a given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(GuideSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Guide. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HeadlessAccounts = os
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
  .output(HeadlessAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Audiences = os
  .route({
    method: 'GET',
    path: '/v1/audiences',
    tags: ['Audiences'],
    summary: 'List audiences',
    description: 'Returns a paginated list of audiences for the given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      entries: type(AudienceSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Audience. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HeadlessAccountsChallenge = os
  .route({
    method: 'POST',
    path: '/v1/headless_accounts/challenge',
    tags: ['Headless accounts'],
    summary: 'Get a proof-of-work challenge',
    description:
      'Returns a proof-of-work challenge to solve before creating a headless account. The difficulty can change, so get a new challenge for each account. This endpoint needs no authentication.',
  })
  .output(HeadlessAccountChallengeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ReusableRequestsReusableRequestKeyDiscard = os
  .route({
    method: 'PUT',
    path: '/v1/reusable_requests/{reusable_request_key}/discard',
    tags: ['Reusable requests'],
    summary: "Discard a reusable request's uncommitted changes",
    description:
      "Discards the uncommitted changes to a reusable request in a given environment, returning it\nto its last committed version. Other environments aren't changed.\n\nReturns the reusable request unchanged when it has no uncommitted changes. Returns a 422 when\nthe reusable request has never been committed, or can't be changed in the environment.\n",
  })
  .input(
    type({
      reusable_request_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Translations = os
  .route({
    method: 'GET',
    path: '/v1/translations',
    tags: ['Translations'],
    summary: 'List translations',
    description:
      'Returns a paginated list of translations available in a given environment. The translations are returned in alphabetical order by locale code.\n',
  })
  .input(
    type({
      'locale_code?': type('string'),
      'namespace?': type('string'),
      'tenant?': type('string'),
      'format?': type("'json' | 'po'"),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(TranslationSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of Translation. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TranslationsLocaleCode = os
  .route({
    method: 'GET',
    path: '/v1/translations/{locale_code}',
    tags: ['Translations'],
    summary: 'Get translation',
    description: 'Retrieve a translation by its locale and namespace, in a given environment.',
  })
  .input(
    type({
      locale_code: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'format?': type("'json' | 'po'"),
      'namespace?': type('string'),
      'tenant?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({ translation: TranslationSchema }).describe(
      'Wraps the Translation response under the `translation` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TranslationsLocaleCode = os
  .route({
    method: 'PUT',
    path: '/v1/translations/{locale_code}',
    tags: ['Translations'],
    summary: 'Upsert translation',
    description:
      "Updates a translation of a given locale code + namespace, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
  })
  .input(
    type({
      locale_code: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      namespace: type('string'),
      'tenant?': type('string'),
      'format?': type("'json' | 'po'"),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      translation: TranslationRequestSchema,
    }),
  )
  .output(
    type({ translation: TranslationSchema }).describe(
      'Wraps the Translation response under the `translation` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BroadcastsBroadcastKeyUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/broadcasts/{broadcast_key}/unarchive',
    tags: ['Broadcasts'],
    summary: 'Unarchive a broadcast',
    description:
      "Restores an archived broadcast in a given environment by its original key. When the key was\narchived more than once, the most recent archive is restored.\n\nA broadcast that was scheduled when it was archived comes back as a draft, and a sent\nbroadcast stays sent.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nbroadcast uses the key.\n",
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GoalsGoalKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/goals/{goal_key}/validate',
    tags: ['Goals'],
    summary: 'Validate a goal',
    description: 'Validates a goal payload without persisting it.',
  })
  .input(
    type({
      goal_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      goal: GoalRequestSchema,
    }),
  )
  .output(type({ goal: GoalSchema }).describe('Wraps the Goal response under the `goal` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TagsName = os
  .route({
    method: 'PUT',
    path: '/v1/tags/{name}',
    tags: ['Tags'],
    summary: 'Upsert a tag',
    description:
      'Creates a tag by name. If a tag with the same name already exists, updates its description and color. Omitted description and color fields are set to null.',
  })
  .input(type({ name: type('string'), tag: TagRequestSchema }))
  .output(type({ tag: TagSchema }).describe('Wraps the Tag response under the `tag` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TagsName = os
  .route({
    method: 'DELETE',
    path: '/v1/tags/{name}',
    tags: ['Tags'],
    summary: 'Delete a tag',
    description: 'Deletes a tag by name.',
    successStatus: 204,
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesKeyRehearse = os
  .route({
    method: 'POST',
    path: '/v1/sources/{key}/rehearse',
    tags: ['Sources'],
    summary: 'Rehearse a source event',
    description:
      "Sends an arbitrary payload through the source's parse, preprocess, and mapping pipeline in the requested environment. This endpoint cannot be run in production environments.",
  })
  .input(
    type({
      key: type('string'),
      'environment?': type('string'),
      payload: type('unknown').describe(
        "An arbitrary payload to send through the source's parse, preprocess, and mapping pipeline.",
      ),
    }),
  )
  .output(SourceRehearseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Schemas = os
  .route({
    method: 'GET',
    path: '/v1/schemas',
    tags: ['Schemas'],
    summary: 'List item schemas',
    description:
      'Retrieve the configuration for all managed item schemas (`user`, `tenant`, and `object`) in a given environment. Branch-qualified reads return the schemas inherited from the parent environment.',
  })
  .input(
    type({
      'item_type?': type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({
      entries: type(ItemSchemaSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of ItemSchema. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChannelGroups = os
  .route({
    method: 'GET',
    path: '/v1/channel_groups',
    tags: ['Channel Groups'],
    summary: 'List channel groups',
    description:
      'Returns a paginated list of channel groups. Note: the list of channel groups is across the entire account, not scoped to an environment.',
  })
  .input(
    type({
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(ChannelGroupSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of ChannelGroup. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PartialsPartialKey = os
  .route({
    method: 'GET',
    path: '/v1/partials/{partial_key}',
    tags: ['Partials'],
    summary: 'Get a partial',
    description: 'Get a partial by its key.',
  })
  .input(
    type({
      partial_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(PartialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PartialsPartialKey = os
  .route({
    method: 'PUT',
    path: '/v1/partials/{partial_key}',
    tags: ['Partials'],
    summary: 'Upsert a partial',
    description:
      "Updates a partial of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
  })
  .input(
    type({
      partial_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      partial: PartialRequestSchema,
    }),
  )
  .output(
    type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PartialsPartialKey = os
  .route({
    method: 'DELETE',
    path: '/v1/partials/{partial_key}',
    tags: ['Partials'],
    summary: 'Archive a partial',
    description:
      "Archives a partial by key across all environments, not only the one in the request. The\ntoken needs the `partials:manage` permission in every environment that holds a copy of the\npartial.\n\nArchiving renames the partial's key in every environment, so a new partial can use the key.\nTemplates that reference the archived partial keep using it until their workflow is next\ncommitted, and it can't be added to new templates. Restore it with the unarchive endpoint,\nusing its original key.\n\nReturns a 422 with the code `partial_in_use` while a workflow or an unsent broadcast in any\nenvironment uses the partial. Remove it from them first. Returns a 404 when no live partial\nhas the key, including when it's already archived.\n",
  })
  .input(type({ partial_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving a partial.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Variables = os
  .route({
    method: 'GET',
    path: '/v1/variables',
    tags: ['Variables'],
    summary: 'List variables',
    description:
      'Returns a list of variables. When an environment is specified, returns per-environment variables. Otherwise, returns project-scoped variables with per-environment overrides.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'type?': type("'public' | 'secret'"),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(VariableSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Variable. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuidesGuideKey = os
  .route({
    method: 'GET',
    path: '/v1/guides/{guide_key}',
    tags: ['Guides'],
    summary: 'Get a guide',
    description: 'Get a guide by its key.',
  })
  .input(
    type({
      guide_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(GuideSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuidesGuideKey = os
  .route({
    method: 'PUT',
    path: '/v1/guides/{guide_key}',
    tags: ['Guides'],
    summary: 'Upsert a guide',
    description:
      "Updates a guide of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
  })
  .input(
    type({
      guide_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      guide: GuideRequestSchema,
    }),
  )
  .output(type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GuidesGuideKey = os
  .route({
    method: 'DELETE',
    path: '/v1/guides/{guide_key}',
    tags: ['Guides'],
    summary: 'Archive a guide',
    description: 'Archives a given guide across all environments.',
  })
  .input(type({ guide_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving a guide.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesKey = os
  .route({
    method: 'GET',
    path: '/v1/sources/{key}',
    tags: ['Sources'],
    summary: 'Get a source',
    description:
      'Returns a source with environment-specific settings, preprocess scripts, and event mappings.',
  })
  .input(
    type({
      key: type('string'),
      'environment?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SourcesKey = os
  .route({
    method: 'PUT',
    path: '/v1/sources/{key}',
    tags: ['Sources'],
    summary: 'Upsert a source',
    description:
      'Creates or updates a source with environment-specific settings, preprocess scripts, and event mappings.',
  })
  .input(
    type({
      key: type('string'),
      'environment?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      source: SourceRequestSchema,
    }),
  )
  .output(
    type({ source: SourceSchema }).describe('Wraps the Source response under the `source` key.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SourcesKey = os
  .route({
    method: 'DELETE',
    path: '/v1/sources/{key}',
    tags: ['Sources'],
    summary: 'Delete a source',
    description:
      "Deletes a source by key from every environment in the project, not only the one in the\nrequest. The token needs the `sources:manage` permission in every environment. Sources aren't\nbranched, so the `branch` parameter isn't accepted.\n\nDeleting removes the source's settings in every environment and deactivates its event\nmappings, so its events stop triggering workflows. The workflows themselves are kept. The key\nis freed for a new source. A deleted source can't be restored.\n\nReturns a 422 with the code `source_in_use` while a goal, or a workflow's exit criteria,\nreferences the source in any environment. Archive those goals or remove those exit criteria\nfirst. Returns a 404 when no source has the key.\n",
    successStatus: 204,
  })
  .input(type({ key: type('string'), 'environment?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ReusableRequestsReusableRequestKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/reusable_requests/{reusable_request_key}/validate',
    tags: ['Reusable requests'],
    summary: 'Validate a reusable request',
    description:
      'Validates a reusable request payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      reusable_request_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      reusable_request: ReusableRequestRequestSchema,
    }),
  )
  .output(
    type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CommitsIdPromote = os
  .route({
    method: 'PUT',
    path: '/v1/commits/{id}/promote',
    tags: ['Commits'],
    summary: 'Promote one commit',
    description: 'Promotes one change to the subsequent environment.',
  })
  .input(type({ id: type('string') }))
  .output(
    type({ commit: CommitSchema, promote_group: PromoteGroupSchema }).describe(
      'Wraps the Commit response under the `commit` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HeadlessAccountsStatus = os
  .route({
    method: 'GET',
    path: '/v1/headless_accounts/status',
    tags: ['Headless accounts'],
    summary: "Get a headless account's status",
    description:
      'Returns whether the headless account is still being set up, waiting to be claimed, claimed by a person, or past its claim window, and the monthly usage limits it has until it is claimed. Agents poll this endpoint to find out when a person has claimed the account.',
  })
  .output(HeadlessAccountStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MessageTypesMessageTypeKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/message_types/{message_type_key}/validate',
    tags: ['Message types'],
    summary: 'Validate message type',
    description:
      'Validates a message type payload without persisting it.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development.\n',
  })
  .input(
    type({
      message_type_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      message_type: MessageTypeRequestSchema,
    }),
  )
  .output(
    type({ message_type: MessageTypeSchema }).describe(
      'Wraps the MessageType response under the `message_type` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowKeyUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_key}/unarchive',
    tags: ['Workflows'],
    summary: 'Unarchive a workflow',
    description:
      "Restores an archived workflow by its original key, with every copy archived alongside it in\nother environments. The token needs the `workflows:manage` permission in every environment\nthat holds a copy of the archived workflow.\n\nThe workflow comes back inactive with its original key, so activate it to run it again. When\nthe key was archived more than once, the most recent archive in the environment is restored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nworkflow uses the key.\n",
  })
  .input(type({ workflow_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Channels = os
  .route({
    method: 'GET',
    path: '/v1/channels',
    tags: ['Channels'],
    summary: 'List channels',
    description:
      'Returns a paginated list of channels. Note: the list of channels is across the entire account, not scoped to an environment.',
  })
  .input(
    type({
      'id?': type('string.uuid'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'environment_settings'[]"),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(ChannelSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Channel. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnvironmentsEnvironmentSlug = os
  .route({
    method: 'GET',
    path: '/v1/environments/{environment_slug}',
    tags: ['Environments'],
    summary: 'Get an environment',
    description: 'Returns a single environment by the `environment_slug`.',
  })
  .input(type({ environment_slug: type('string') }))
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EnvironmentsEnvironmentSlug = os
  .route({
    method: 'PUT',
    path: '/v1/environments/{environment_slug}',
    tags: ['Environments'],
    summary: 'Update an environment',
    description:
      "Updates an environment. Omitted fields are left unchanged, and at least one field is required. What can change depends on the environment's `owner`. Environments you create (`user`) can change `name`, `label_color` and `hide_pii_data`. Renaming one also changes its slug, and the response holds the new slug. Later requests must use the new slug, and permission groups that reference the environment are updated to match. Production can change its `name`, but its slug stays `production`. Other Knock-defined environments, such as Development, can only change `label_color` and `hide_pii_data`. Sending them a `name` other than their current one returns an error.",
  })
  .input(
    type({
      environment_slug: type('string'),
      'hide_pii_data?': type('boolean').describe(
        'Whether to hide PII data in the dashboard for the environment. Read more in the [data obfuscation docs](https://docs.knock.app/manage-your-account/data-obfuscation).',
      ),
      'label_color?': type('string').describe(
        'A 3- or 6-digit hex color code for the environment label in the dashboard.',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "A new name for the environment. Renaming an environment you created also changes its slug. Production keeps its slug. Other Knock-defined environments can't be renamed, and a name other than their current one returns an error.",
        ),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EnvironmentsEnvironmentSlug = os
  .route({
    method: 'DELETE',
    path: '/v1/environments/{environment_slug}',
    tags: ['Environments'],
    summary: 'Delete an environment',
    description:
      "Deletes an environment you created (`owner` is `user`). Every API key in the environment is revoked first, so any integration still using those keys stops working. A deleted environment can't be restored from the API or the dashboard. Knock-defined environments, such as Development and Production, can't be deleted. To delete a branch, use the delete branch endpoint.",
    successStatus: 204,
  })
  .input(type({ environment_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Partials = os
  .route({
    method: 'GET',
    path: '/v1/partials',
    tags: ['Partials'],
    summary: 'List partials',
    description: 'List all partials for a given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(PartialSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Partial. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChannelProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/v1/channel_providers/{provider_id}',
    tags: ['Channels'],
    summary: 'Get a channel provider',
    description:
      "Returns a channel provider with the settings it takes. This includes providers that existing\nchannels use but new channels can't, which `listChannelProviders` leaves out. Settings marked\n`secret` are write-only: a channel's secret values are never returned.\n\nReturns a 404 when no provider has the id, or when the provider isn't enabled for the account.\n",
  })
  .input(type({ provider_id: type('string') }))
  .output(ChannelProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WarehouseSyncsWarehouseSyncKeySettings = os
  .route({
    method: 'PUT',
    path: '/v1/warehouse_syncs/{warehouse_sync_key}/settings',
    tags: ['Warehouse syncs'],
    summary: "Update a warehouse sync's settings",
    description:
      "Pauses or resumes a warehouse sync, or changes how often it runs. Settings take effect right away and don't need a publish.",
  })
  .input(
    type({
      warehouse_sync_key: type('string'),
      'environment?': type('string'),
      'enabled?': type('boolean').describe('Whether the sync runs on its schedule.'),
      'frequency_minutes?': type('10 | 15 | 60 | 360 | 720 | 1440').describe(
        'How often the sync runs, in minutes.',
      ),
    }),
  )
  .output(
    type({ warehouse_sync: WarehouseSyncSchema }).describe(
      'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessageTypesMessageTypeKey = os
  .route({
    method: 'GET',
    path: '/v1/message_types/{message_type_key}',
    tags: ['Message types'],
    summary: 'Get message type',
    description:
      'Retrieve a message type by its key. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
  })
  .input(
    type({
      message_type_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(MessageTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MessageTypesMessageTypeKey = os
  .route({
    method: 'PUT',
    path: '/v1/message_types/{message_type_key}',
    tags: ['Message types'],
    summary: 'Upsert message type',
    description:
      'Updates a message type, or creates a new one if it does not yet exist.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development. Requests\nagainst other root environments read and write that same catalog.\n',
  })
  .input(
    type({
      message_type_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      message_type: MessageTypeRequestSchema,
    }),
  )
  .output(
    type({ message_type: MessageTypeSchema }).describe(
      'Wraps the MessageType response under the `message_type` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MembersId = os
  .route({
    method: 'GET',
    path: '/v1/members/{id}',
    tags: ['Members'],
    summary: 'Get a member',
    description: 'Returns a single member by their ID.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MembersId = os
  .route({
    method: 'DELETE',
    path: '/v1/members/{id}',
    tags: ['Members'],
    summary: 'Remove a member',
    description: 'Removes a member from the account.',
    successStatus: 204,
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudiencesAudienceKey = os
  .route({
    method: 'GET',
    path: '/v1/audiences/{audience_key}',
    tags: ['Audiences'],
    summary: 'Get an audience',
    description: 'Retrieve an audience by its key in a given environment.',
  })
  .input(
    type({
      audience_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(AudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AudiencesAudienceKey = os
  .route({
    method: 'PUT',
    path: '/v1/audiences/{audience_key}',
    tags: ['Audiences'],
    summary: 'Upsert an audience',
    description:
      'Updates an audience of a given key, or creates a new one if it does not yet exist.',
  })
  .input(
    type({
      audience_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      audience: AudienceRequestSchema,
    }),
  )
  .output(
    type({ audience: AudienceSchema }).describe(
      'Wraps the Audience response under the `audience` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AudiencesAudienceKey = os
  .route({
    method: 'DELETE',
    path: '/v1/audiences/{audience_key}',
    tags: ['Audiences'],
    summary: 'Archive an audience',
    description: 'Archives a given audience across all environments.',
  })
  .input(type({ audience_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving an audience.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Webhooks = os
  .route({
    method: 'GET',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
    description: 'Returns a paginated list of outbound webhooks for a given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'event_type?': type('string'),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(WebhookSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Webhook. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Webhooks = os
  .route({
    method: 'POST',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
    description:
      'Creates a new outbound webhook in the given environment. The response includes\nthe `secret_key` which is only revealed at creation time.\n',
  })
  .input(type({ 'environment?': type('string'), webhook: WebhookRequestSchema }))
  .output(
    type({ webhook: WebhookSchema }).describe(
      'Wraps the Webhook response under the `webhook` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PartialsPartialKeyDiscard = os
  .route({
    method: 'PUT',
    path: '/v1/partials/{partial_key}/discard',
    tags: ['Partials'],
    summary: "Discard a partial's uncommitted changes",
    description:
      "Discards the uncommitted changes to a partial in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the partial unchanged when it has no uncommitted changes. Returns a 422 when the\npartial has never been committed, or can't be changed in the environment.\n",
  })
  .input(
    type({
      partial_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PreferenceCenter = os
  .route({
    method: 'GET',
    path: '/v1/preference_center',
    tags: ['Preference center'],
    summary: 'Get preference center configuration',
    description: 'Returns the preference center configuration for the given environment.',
  })
  .input(type({ 'environment?': type('string') }))
  .output(
    type({
      'config?': type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('The preference center configuration for a single environment.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PreferenceCenter = os
  .route({
    method: 'PUT',
    path: '/v1/preference_center',
    tags: ['Preference center'],
    summary: 'Upsert preference center configuration',
    description:
      'Creates or updates the preference center configuration for the given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      config: type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }),
  )
  .output(
    type({
      'config?': type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('The preference center configuration for a single environment.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CommitsIdRevert = os
  .route({
    method: 'PUT',
    path: '/v1/commits/{id}/revert',
    tags: ['Commits'],
    summary: 'Revert a commit',
    description:
      'Reverts a commit in the given environment. Creates and commits a new version of the\nresource that matches its version before the commit, and returns that new commit.\nUncommitted changes to the resource are discarded.\n\nMost resources can only be reverted in the development environment or a branch, unless\nwrites are allowed in every environment.\n',
  })
  .input(
    type({ id: type('string.uuid'), 'environment?': type('string'), 'branch?': type('string') }),
  )
  .output(
    type({ commit: CommitSchema }).describe(
      'The response from reverting a commit, with the new commit under `commit`.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Commits = os
  .route({
    method: 'GET',
    path: '/v1/commits',
    tags: ['Commits'],
    summary: 'List commits',
    description:
      'Returns a paginated list of commits in a given environment. The commits are ordered from most recent first.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_id?': type('string'),
      'promote_group_id?': type('string.uuid'),
      'promoted_from_environment?': type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(CommitSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Commit. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1Commits = os
  .route({
    method: 'PUT',
    path: '/v1/commits',
    tags: ['Commits'],
    summary: 'Commit all changes',
    description:
      'Commit all changes across all resources in the given environment. When writes\nare limited to development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_id?': type('string'),
    }),
  )
  .output(
    type({ result: type('string').describe('The result of the commit operation.') }).describe(
      'The response from committing all changes.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HeadlessAccountsClaim = os
  .route({
    method: 'POST',
    path: '/v1/headless_accounts/claim',
    tags: ['Headless accounts'],
    summary: 'Start claiming a headless account',
    description:
      "Starts handing the account to a person. Returns a link and a six-digit code for the agent to show that person. They open the link, sign in with the email given here, and type the code to become the account's owner. The service token keeps working afterwards. Starting a new claim replaces the previous link and code.",
  })
  .input(HeadlessAccountClaimRequestSchema)
  .output(HeadlessAccountClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WarehousesWarehouseKey = os
  .route({
    method: 'GET',
    path: '/v1/warehouses/{warehouse_key}',
    tags: ['Warehouses'],
    summary: 'Get a warehouse',
    description: 'Retrieve a warehouse by its key.',
  })
  .input(type({ warehouse_key: type('string'), 'environment?': type('string') }))
  .output(WarehouseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingSummary = os
  .route({
    method: 'GET',
    path: '/v1/billing/summary',
    tags: ['Accounts'],
    summary: 'Get billing summary',
    description:
      'Returns a snapshot of the current draft invoice for the account, including amount due, plan, per-metric usage, and remaining credit blocks.',
  })
  .output(BillingSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WarehouseSyncs = os
  .route({
    method: 'GET',
    path: '/v1/warehouse_syncs',
    tags: ['Warehouse syncs'],
    summary: 'List warehouse syncs',
    description: 'Returns a paginated list of warehouse syncs for the given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      entries: type(WarehouseSyncSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of WarehouseSync. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SchemasItemType = os
  .route({
    method: 'GET',
    path: '/v1/schemas/{item_type}',
    tags: ['Schemas'],
    summary: 'Get an item schema',
    description:
      'Retrieve the configuration for an item schema (`user`, `tenant`, or `object`) in a given environment, including all of its configured properties.',
  })
  .input(
    type({
      item_type: type('string'),
      'collection?': type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SchemasItemType = os
  .route({
    method: 'PUT',
    path: '/v1/schemas/{item_type}',
    tags: ['Schemas'],
    summary: 'Upsert item schema properties',
    description:
      "Applies changes for the item schema properties in the request. Omitted properties are left unchanged; hide a property with `visible: false` rather than removing it. The required permissions depend on what changes: changing a property's display settings (`visible`/`description`) requires `item_schemas:manage`; changing a property's type or example, or adding a property, requires `item_schemas:edit`. Adding a property that is already hidden or already has a description requires both.",
  })
  .input(
    type({
      item_type: type('string'),
      'collection?': type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BroadcastsBroadcastKeyCancel = os
  .route({
    method: 'PUT',
    path: '/v1/broadcasts/{broadcast_key}/cancel',
    tags: ['Broadcasts'],
    summary: 'Cancel a scheduled broadcast',
    description:
      'Cancels sending a scheduled broadcast. The broadcast will return to draft status.\n',
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReusableRequests = os
  .route({
    method: 'GET',
    path: '/v1/reusable_requests',
    tags: ['Reusable requests'],
    summary: 'List reusable requests',
    description: 'Returns a paginated list of reusable requests for an environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(ReusableRequestSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of ReusableRequest. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnvironmentsEnvironmentSlugDefaults = os
  .route({
    method: 'GET',
    path: '/v1/environments/{environment_slug}/defaults',
    tags: ['Environments'],
    summary: 'Get environment defaults',
    description:
      'Returns the default settings for an environment. When no defaults have been set, `preference_set` and both timestamps are `null`.',
  })
  .input(type({ environment_slug: type('string') }))
  .output(EnvironmentDefaultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EnvironmentsEnvironmentSlugDefaults = os
  .route({
    method: 'PUT',
    path: '/v1/environments/{environment_slug}/defaults',
    tags: ['Environments'],
    summary: 'Upsert environment defaults',
    description:
      'Creates or replaces the default settings for an environment. The change applies to the environment immediately, including production. It is not committed or promoted, and concurrent writes are last-write-wins. The `preference_set` replaces any existing set in full, and `null` clears it.',
  })
  .input(
    type({
      environment_slug: type('string'),
      preference_set: EnvironmentDefaultsPreferenceSetSchema,
    }),
  )
  .output(EnvironmentDefaultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Branches = os
  .route({
    method: 'GET',
    path: '/v1/branches',
    tags: ['Branches'],
    summary: 'List branches',
    description:
      'Returns a paginated list of branches. The branches will be returned in order of their last commit time (newest first).',
  })
  .input(
    type({
      'environment?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(BranchSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Branch. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PartialsPartialKeyUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/partials/{partial_key}/unarchive',
    tags: ['Partials'],
    summary: 'Unarchive a partial',
    description:
      "Restores an archived partial by its original key, with every copy archived alongside it in\nother environments. The token needs the `partials:manage` permission in every environment\nthat holds a copy of the archived partial.\n\nWhen the key was archived more than once, the most recent archive in the environment is\nrestored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\npartial uses the key.\n",
  })
  .input(type({ partial_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ partial: PartialSchema }).describe(
      'Wraps the Partial response under the `partial` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReusableRequestsReusableRequestKey = os
  .route({
    method: 'GET',
    path: '/v1/reusable_requests/{reusable_request_key}',
    tags: ['Reusable requests'],
    summary: 'Get a reusable request',
    description: 'Retrieves a reusable request by its key.',
  })
  .input(
    type({
      reusable_request_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(ReusableRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ReusableRequestsReusableRequestKey = os
  .route({
    method: 'PUT',
    path: '/v1/reusable_requests/{reusable_request_key}',
    tags: ['Reusable requests'],
    summary: 'Upsert a reusable request',
    description:
      "Updates a reusable request of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
  })
  .input(
    type({
      reusable_request_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      reusable_request: ReusableRequestRequestSchema,
    }),
  )
  .output(
    type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ReusableRequestsReusableRequestKey = os
  .route({
    method: 'DELETE',
    path: '/v1/reusable_requests/{reusable_request_key}',
    tags: ['Reusable requests'],
    summary: 'Archive a reusable request',
    description: 'Archives a reusable request by key across all environments.',
  })
  .input(type({ reusable_request_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving a reusable request.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PreferenceCategories = os
  .route({
    method: 'GET',
    path: '/v1/preference_categories',
    tags: ['Preference categories'],
    summary: 'List preference categories',
    description:
      "Returns all preference categories in the project's catalog, ordered by name. Preference categories are project-scoped and not tied to an environment.",
  })
  .output(PreferenceCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AuditLogs = os
  .route({
    method: 'GET',
    path: '/v1/audit_logs',
    tags: ['Audit logs'],
    summary: 'List audit logs',
    description:
      "Returns a paginated list of audit log entries for the current account, across every environment and branch, including account-level entries that have no environment. Entries are ordered from most recent first.\n\nThe list includes user-visible changes and environment merges. Commits are returned by the commits endpoint. Entries outside the account's data retention window are omitted.\n",
  })
  .input(
    type({
      'environment?': type('string'),
      'action?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'actor_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'resource_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type.enumerated(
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
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(AuditLogSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of AuditLog. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailLayoutsEmailLayoutKey = os
  .route({
    method: 'GET',
    path: '/v1/email_layouts/{email_layout_key}',
    tags: ['Email layouts'],
    summary: 'Get email layout',
    description: 'Retrieve an email layout by its key, in a given environment.',
  })
  .input(
    type({
      email_layout_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(EmailLayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailLayoutsEmailLayoutKey = os
  .route({
    method: 'PUT',
    path: '/v1/email_layouts/{email_layout_key}',
    tags: ['Email layouts'],
    summary: 'Upsert email layout',
    description:
      "Updates an email layout, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
  })
  .input(
    type({
      email_layout_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      email_layout: EmailLayoutRequestSchema,
    }),
  )
  .output(
    type({ email_layout: EmailLayoutSchema }).describe(
      'Wraps the EmailLayout response under the `email_layout` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GoalsGoalKeyAttachmentsResourceTypeResourceKey = os
  .route({
    method: 'PUT',
    path: '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}',
    tags: ['Goals'],
    summary: 'Attach a goal',
    description:
      "Attaches the goal to a workflow, guide, or broadcast in the given environment, or updates its attribution window. The attachment goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Workflows and guides must have been committed in the environment, and broadcasts must not have been sent. A resource holds one goal, so this replaces any other goal attached to it.",
  })
  .input(
    type({
      goal_key: type('string'),
      resource_type: type("'workflow' | 'guide' | 'broadcast'"),
      resource_key: type('string'),
      'environment?': type('string'),
      attachment: GoalAttachmentRequestSchema,
    }),
  )
  .output(
    type({ attachment: GoalResourceAttachmentSchema }).describe(
      'Wraps the GoalResourceAttachment response under the `attachment` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GoalsGoalKeyAttachmentsResourceTypeResourceKey = os
  .route({
    method: 'DELETE',
    path: '/v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}',
    tags: ['Goals'],
    summary: 'Detach a goal',
    description:
      "Detaches the goal from a workflow, guide, or broadcast in the given environment. The change goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Returns 404 when the goal isn't attached to the resource.",
  })
  .input(
    type({
      goal_key: type('string'),
      resource_type: type("'workflow' | 'guide' | 'broadcast'"),
      resource_key: type('string'),
      'environment?': type('string'),
    }),
  )
  .output(
    type({ result: type('string').describe('The result of the detach operation.') }).describe(
      'The response from detaching a goal.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BroadcastsBroadcastKeyRun = os
  .route({
    method: 'PUT',
    path: '/v1/broadcasts/{broadcast_key}/run',
    tags: ['Broadcasts'],
    summary: 'Run a broadcast',
    description:
      'Runs the current version of a broadcast for the provided recipient without publishing the broadcast.',
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      recipient: type({
        id: type('string').describe('The ID of the user.'),
        '+': 'reject',
      }).describe('The user to run the broadcast for.'),
      'settings?': type({
        'sandbox_mode?': type('boolean').describe(
          "Whether to generate messages without sending them to downstream providers. When omitted, each channel's sandbox mode setting in the environment applies. When false, messages are sent even through channels in sandbox mode.",
        ),
        'skip_delay?': type('boolean').describe('Whether to skip delay steps during the run.'),
        '+': 'reject',
      }).describe('Settings that control how the broadcast run executes.'),
      'step_id?': type('string.uuid | null').describe(
        'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
      ),
      'tenant?': type('string | null').describe(
        'The tenant to associate the broadcast run with. Must not contain whitespace.',
      ),
    }),
  )
  .output(BroadcastRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartialsPreview = os
  .route({
    method: 'POST',
    path: '/v1/partials/preview',
    tags: ['Partials'],
    summary: 'Preview a partial',
    description:
      'Renders a partial in isolation, without requiring the partial to be persisted in Knock.\n\nUseful for iterating on a partial locally and seeing how it renders against\nsample data.\n',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'data?': type('unknown').describe(
        'The data to pass to the partial when rendering. Top-level keys are exposed as variables in the partial template.',
      ),
      'layout?': type(
        type({
          'key?': type('string | null').describe('The key of an existing email layout to use.'),
        }),
      )
        .or('null')
        .describe(
          'Email layout configuration. Only applicable for `html` partials. When omitted, the rendered partial is returned unwrapped.',
        ),
      partial: PartialRequestSchema,
    }),
  )
  .output(PreviewPartialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AssetsUploads = os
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
  .output(AssetUploadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Warehouses = os
  .route({
    method: 'GET',
    path: '/v1/warehouses',
    tags: ['Warehouses'],
    summary: 'List warehouses',
    description:
      "Returns a paginated list of the project's warehouses. Warehouses are shared by every environment.",
  })
  .input(
    type({
      'environment?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(WarehouseSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Warehouse. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EmailLayoutsEmailLayoutKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/email_layouts/{email_layout_key}/validate',
    tags: ['Email layouts'],
    summary: 'Validate email layout',
    description:
      'Validates an email layout payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      email_layout_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      email_layout: EmailLayoutRequestSchema,
    }),
  )
  .output(
    type({ email_layout: EmailLayoutSchema }).describe(
      'Wraps the EmailLayout response under the `email_layout` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ReusableRequestsReusableRequestKeyUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/reusable_requests/{reusable_request_key}/unarchive',
    tags: ['Reusable requests'],
    summary: 'Unarchive a reusable request',
    description:
      "Unarchives a reusable request by key, with every copy archived alongside it in other\nenvironments.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live reusable request\nuses the key.\n",
  })
  .input(type({ reusable_request_key: type('string'), 'environment?': type('string') }))
  .output(
    type({ reusable_request: ReusableRequestSchema }).describe(
      'Wraps the ReusableRequest response under the `reusable_request` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Members = os
  .route({
    method: 'GET',
    path: '/v1/members',
    tags: ['Members'],
    summary: 'List members',
    description:
      'Returns a paginated list of members for the current account. Optionally filter by role.',
  })
  .input(
    type({
      'role?': type('string'),
      'email?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(MemberSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Member. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsWorkflowKeyStepsStepRefPreviewTemplate = os
  .route({
    method: 'POST',
    path: '/v1/workflows/{workflow_key}/steps/{step_ref}/preview_template',
    tags: ['Workflows'],
    summary: 'Preview a workflow template',
    description: 'Generates a rendered template for a given channel step in a workflow.',
  })
  .input(
    type({
      workflow_key: type('string'),
      step_ref: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'actor?': type(RecipientReferenceSchema)
        .or('unknown | null')
        .describe('The actor to reference in the the workflow run.'),
      'data?': type('unknown').describe('The data to pass to the workflow template for rendering.'),
      recipient: RecipientReferenceSchema,
      'tenant?': type('string | null').describe(
        'The tenant to associate the workflow with. Must not contain whitespace.',
      ),
    }),
  )
  .output(PreviewWorkflowTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TranslationsLocaleCodeValidate = os
  .route({
    method: 'PUT',
    path: '/v1/translations/{locale_code}/validate',
    tags: ['Translations'],
    summary: 'Validate translation',
    description:
      'Validates a translation payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      locale_code: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      translation: TranslationRequestSchema,
    }),
  )
  .output(
    type({ translation: TranslationSchema }).describe(
      'Wraps the Translation response under the `translation` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WarehouseSyncsWarehouseSyncKeyRuns = os
  .route({
    method: 'GET',
    path: '/v1/warehouse_syncs/{warehouse_sync_key}/runs',
    tags: ['Warehouse syncs'],
    summary: 'List warehouse sync runs',
    description: 'Returns the most recent runs of a warehouse sync, newest first.',
  })
  .input(type({ warehouse_sync_key: type('string'), 'environment?': type('string') }))
  .output(
    type({
      entries: type(WarehouseSyncRunSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PreferenceCategoriesName = os
  .route({
    method: 'PUT',
    path: '/v1/preference_categories/{name}',
    tags: ['Preference categories'],
    summary: 'Upsert a preference category',
    description:
      'Creates a preference category by name. If a non-archived category with the same name already exists, returns the existing category.',
  })
  .input(type({ name: type('string') }))
  .output(
    type({ preference_category: PreferenceCategorySchema }).describe(
      'Wraps the PreferenceCategory response under the `preference_category` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PreferenceCategoriesName = os
  .route({
    method: 'DELETE',
    path: '/v1/preference_categories/{name}',
    tags: ['Preference categories'],
    summary: 'Delete a preference category',
    description: 'Archives a preference category by name.',
    successStatus: 204,
  })
  .input(type({ name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BranchesBranchSlugRebase = os
  .route({
    method: 'PUT',
    path: '/v1/branches/{branch_slug}/rebase',
    tags: ['Branches'],
    summary: 'Rebase a branch',
    description:
      'Rebases a branch onto the development environment, bringing in new and updated resources while preserving commits made on the branch.',
  })
  .input(type({ branch_slug: type('string'), 'environment?': type('string') }))
  .output(BranchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Broadcasts = os
  .route({
    method: 'GET',
    path: '/v1/broadcasts',
    tags: ['Broadcasts'],
    summary: 'List broadcasts',
    description:
      'Returns a paginated list of broadcasts available in a given environment. The broadcasts are returned ordered by creation time (newest first).',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      entries: type(BroadcastSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Broadcast. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Workflows = os
  .route({
    method: 'GET',
    path: '/v1/workflows',
    tags: ['Workflows'],
    summary: 'List workflows',
    description:
      'Returns a paginated list of workflows available in a given environment. The workflows are returned alphabetically by `key`.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      entries: type(WorkflowSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe('A paginated list of Workflow. Contains a list of entries and page information.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowKeyDiscard = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_key}/discard',
    tags: ['Workflows'],
    summary: "Discard a workflow's uncommitted changes",
    description:
      "Discards the uncommitted changes to a workflow in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the workflow unchanged when it has no uncommitted changes. Returns a 422 when the\nworkflow has never been committed, or can't be changed in the environment.\n",
  })
  .input(
    type({
      workflow_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(
    type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuidesGuideKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/guides/{guide_key}/validate',
    tags: ['Guides'],
    summary: 'Validate a guide',
    description:
      'Validates a guide payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
  })
  .input(
    type({
      guide_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      guide: GuideRequestSchema,
    }),
  )
  .output(type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowKeyRun = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_key}/run',
    tags: ['Workflows'],
    summary: 'Run a workflow',
    description:
      'Runs the latest version of a committed workflow in a given environment using the params provided.',
  })
  .input(
    type({
      workflow_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'actor?': type(type(RecipientReferenceSchema).or(InlineIdentifyUserRequestSchema))
        .or('unknown | null')
        .describe('The actor to reference in the the workflow run.'),
      'cancellation_key?': type('string | null').describe('A key to cancel the workflow run.'),
      'data?': type('unknown').describe(
        "A map of data to be used in the workflow run. The structure should conform to the workflow's `trigger_data_json_schema` if one is defined. Available in templates as `{{ data.field_name }}`. See [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).",
      ),
      recipients: type(type(RecipientReferenceSchema).or(InlineIdentifyUserRequestSchema))
        .array()
        .describe(
          'A list of recipients to run the workflow for. Supports user IDs, object references, or inline identify user objects (id + optional email/name).',
        ),
      'step_id?': type('string.uuid | null').describe(
        'When set, runs only this message-sending channel step. Guide steps, legacy in-app steps, and unknown ids are rejected.',
      ),
      'tenant?': type('string').describe(
        'The tenant to associate the workflow run with. Must not contain whitespace.',
      ),
    }),
  )
  .output(RunWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BroadcastsBroadcastKeySend = os
  .route({
    method: 'PUT',
    path: '/v1/broadcasts/{broadcast_key}/send',
    tags: ['Broadcasts'],
    summary: 'Send a broadcast',
    description: 'Sends a broadcast immediately or schedules it to send at a future time.\n',
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      'send_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When to send the broadcast. If provided, the broadcast will be scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided, the broadcast will be sent immediately.',
      ),
    }),
  )
  .output(
    type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuidesGuideKeyDiscard = os
  .route({
    method: 'PUT',
    path: '/v1/guides/{guide_key}/discard',
    tags: ['Guides'],
    summary: "Discard a guide's uncommitted changes",
    description:
      "Discards the uncommitted changes to a guide in a given environment, returning it to its last\ncommitted version. Other environments aren't changed.\n\nReturns the guide unchanged when it has no uncommitted changes. Returns a 422 when the guide\nhas never been committed, or can't be changed in the environment.\n",
  })
  .input(
    type({ guide_key: type('string'), 'environment?': type('string'), 'branch?': type('string') }),
  )
  .output(type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BroadcastsBroadcastKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/broadcasts/{broadcast_key}/validate',
    tags: ['Broadcasts'],
    summary: 'Validate a broadcast',
    description: 'Validates a broadcast payload without persisting it.\n',
  })
  .input(
    type({
      broadcast_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      broadcast: BroadcastRequestSchema,
    }),
  )
  .output(
    type({ broadcast: BroadcastSchema }).describe(
      'Wraps the Broadcast response under the `broadcast` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuidesGuideKeyUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/guides/{guide_key}/unarchive',
    tags: ['Guides'],
    summary: 'Unarchive a guide',
    description:
      "Unarchives the newest archive of a guide by key, with every copy archived alongside it in\nother environments. Each restored copy comes back inactive.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live guide uses the\nkey.\n",
  })
  .input(type({ guide_key: type('string'), 'environment?': type('string') }))
  .output(type({ guide: GuideSchema }).describe('Wraps the Guide response under the `guide` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SchemasItemTypeValidate = os
  .route({
    method: 'PUT',
    path: '/v1/schemas/{item_type}/validate',
    tags: ['Schemas'],
    summary: "Validate an item schema's configuration",
    description:
      'Checks an item schema configuration payload and reports which permissions it would require, without saving any changes.',
  })
  .input(
    type({
      item_type: type('string'),
      'collection?': type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChannelGroupsChannelGroupKey = os
  .route({
    method: 'GET',
    path: '/v1/channel_groups/{channel_group_key}',
    tags: ['Channel Groups'],
    summary: 'Get a channel group',
    description: 'Get a channel group by its key.',
  })
  .input(type({ channel_group_key: type('string') }))
  .output(ChannelGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ChannelGroupsChannelGroupKey = os
  .route({
    method: 'PUT',
    path: '/v1/channel_groups/{channel_group_key}',
    tags: ['Channel Groups'],
    summary: 'Upsert a channel group',
    description:
      'Creates or updates a channel group by key. Channel groups are account-wide, so a change takes\neffect immediately in every environment, without a commit.\n\nWhen `operator` is `any` and the group has more than one rule, every rule except the last must\nbe an `if` or `unless` rule. Returns a 422 when an `always` rule comes before the last rule.\n',
  })
  .input(type({ channel_group_key: type('string'), channel_group: ChannelGroupRequestSchema }))
  .output(
    type({ channel_group: ChannelGroupSchema }).describe(
      'Wraps the ChannelGroup response under the `channel_group` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ChannelGroupsChannelGroupKey = os
  .route({
    method: 'DELETE',
    path: '/v1/channel_groups/{channel_group_key}',
    tags: ['Channel Groups'],
    summary: 'Delete a channel group',
    description:
      "Archives (soft deletes) a channel group by key. Channel groups are account-wide, so this\ndeletes the group in every environment.\n\nReturns a 422 with the code `channel_group_in_use` while a workflow that isn't archived, or a\nbroadcast that hasn't been sent, targets the group in any environment or branch. Knock checks\nboth a workflow's saved changes and its published version. Deleting a group frees its key, so\nupserting the same key afterward creates a new channel group.\n",
    successStatus: 204,
  })
  .input(type({ channel_group_key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesKeyEvents = os
  .route({
    method: 'GET',
    path: '/v1/sources/{key}/events',
    tags: ['Sources'],
    summary: 'List source events',
    description: 'Returns known unique events received by a source in the requested environment.',
  })
  .input(type({ key: type('string'), 'environment?': type('string') }))
  .output(SourceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WarehouseSyncsWarehouseSyncKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/warehouse_syncs/{warehouse_sync_key}/validate',
    tags: ['Warehouse syncs'],
    summary: 'Validate a warehouse sync',
    description:
      'Checks a warehouse sync payload the way an upsert would, without saving it. Returns the payload as sent.',
  })
  .input(
    type({
      warehouse_sync_key: type('string'),
      'environment?': type('string'),
      warehouse_sync: WarehouseSyncRequestSchema,
    }),
  )
  .output(
    type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
      'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourceProviders = os
  .route({
    method: 'GET',
    path: '/v1/source_providers',
    tags: ['Sources'],
    summary: 'List source providers',
    description: 'Returns the source provider templates available for creating sources.',
  })
  .output(SourceProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AudiencesAudienceKeyValidate = os
  .route({
    method: 'PUT',
    path: '/v1/audiences/{audience_key}/validate',
    tags: ['Audiences'],
    summary: 'Validate an audience',
    description: 'Validates an audience payload without persisting it.',
  })
  .input(
    type({
      audience_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      audience: AudienceRequestSchema,
    }),
  )
  .output(
    type({ audience: AudienceSchema }).describe(
      'Wraps the Audience response under the `audience` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tags = os
  .route({
    method: 'GET',
    path: '/v1/tags',
    tags: ['Tags'],
    summary: 'List tags',
    description:
      "Returns all tags in the project's catalog, ordered by name. Tags are project-scoped and not tied to an environment.",
  })
  .output(TagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PreferenceCenterReset = os
  .route({
    method: 'PUT',
    path: '/v1/preference_center/reset',
    tags: ['Preference center'],
    summary: 'Reset preference center configuration to default',
    description:
      'Resets the preference center configuration for the given environment to the built-in default content. The `enabled` flag is preserved.',
  })
  .input(type({ 'environment?': type('string') }))
  .output(
    type({
      'config?': type({}).describe('The preference center configuration document.'),
      'enabled?': type('boolean').describe(
        'Whether the preference center is enabled for recipients.',
      ),
    }).describe('The preference center configuration for a single environment.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApiKeysExchange = os
  .route({
    method: 'POST',
    path: '/v1/api_keys/exchange',
    tags: ['API keys'],
    summary: 'Exchange for API key',
    description:
      "Given an authenticated service token, exchanges it for an API key that can be used to make requests to the public API. Returns the environment's secret key by default. Pass `type=public` to get its public key instead, for client-side integrations.",
  })
  .input(type({ 'environment?': type('string'), 'type?': type("'secret' | 'public'") }))
  .output(
    type({
      api_key: type('string').describe(
        'The API key exchanged from the service token, of the requested `type`.',
      ),
    }).describe('Returns an API key that can be used to make requests to the public API.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get a webhook',
    description: 'Retrieves a single outbound webhook by its ID.',
  })
  .input(type({ id: type('string.uuid'), 'environment?': type('string') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WebhooksId = os
  .route({
    method: 'PUT',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
    description: 'Updates an existing outbound webhook.',
  })
  .input(
    type({
      id: type('string.uuid'),
      'environment?': type('string'),
      webhook: WebhookRequestSchema,
    }),
  )
  .output(
    type({ webhook: WebhookSchema }).describe(
      'Wraps the Webhook response under the `webhook` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Archive a webhook',
    description: 'Archives an outbound webhook.',
  })
  .input(type({ id: type('string.uuid'), 'environment?': type('string') }))
  .output(
    type({ result: type('string').describe('The result of the archive operation.') }).describe(
      'The response from archiving a webhook.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WarehouseSyncsWarehouseSyncKey = os
  .route({
    method: 'GET',
    path: '/v1/warehouse_syncs/{warehouse_sync_key}',
    tags: ['Warehouse syncs'],
    summary: 'Get a warehouse sync',
    description: 'Retrieve a warehouse sync by its key in a given environment.',
  })
  .input(
    type({
      warehouse_sync_key: type('string'),
      'environment?': type('string'),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(WarehouseSyncSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WarehouseSyncsWarehouseSyncKey = os
  .route({
    method: 'PUT',
    path: '/v1/warehouse_syncs/{warehouse_sync_key}',
    tags: ['Warehouse syncs'],
    summary: 'Upsert a warehouse sync',
    description:
      'Creates a warehouse sync, or saves a new draft of it if it exists. Fields left out keep their current values. Pass `commit=true` to publish the draft. A draft that fails to publish stays saved.',
  })
  .input(
    type({
      warehouse_sync_key: type('string'),
      'environment?': type('string'),
      'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_message?': type('string'),
      warehouse_sync: WarehouseSyncRequestSchema,
    }),
  )
  .output(
    type({ warehouse_sync: WarehouseSyncSchema }).describe(
      'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GoalsGoalKeyClone = os
  .route({
    method: 'POST',
    path: '/v1/goals/{goal_key}/clone',
    tags: ['Goals'],
    summary: 'Clone a goal',
    description: 'Clones a goal into a destination environment.',
  })
  .input(
    type({
      goal_key: type('string'),
      'environment?': type('string'),
      clone: CloneGoalRequestSchema,
    }),
  )
  .output(type({ goal: GoalSchema }).describe('Wraps the Goal response under the `goal` key.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowKeyActivate = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_key}/activate',
    tags: ['Workflows'],
    summary: 'Activate a workflow',
    description:
      'Activates (or deactivates) a workflow in a given environment. Read more in the [docs](https://docs.knock.app/concepts/workflows#workflow-status).\n\nNote: This immediately enables or disables a workflow in a given environment without needing to go through environment promotion.\n',
  })
  .input(
    type({
      workflow_key: type('string'),
      'environment?': type('string'),
      'branch?': type('string'),
      status: type('boolean').describe(
        'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
      ),
    }),
  )
  .output(
    type({ workflow: WorkflowSchema }).describe(
      'Wraps the Workflow response under the `workflow` key.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChannelsChannelKey = os
  .route({
    method: 'GET',
    path: '/v1/channels/{channel_key}',
    tags: ['Channels'],
    summary: 'Get a channel',
    description:
      'Returns a channel with all environment-specific settings. Secret values in provider settings are obfuscated unless they are Liquid templates (e.g., `{{ vars.api_key }}`).',
  })
  .input(type({ channel_key: type('string') }))
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EmailLayouts = os
  .route({
    method: 'GET',
    path: '/v1/email_layouts',
    tags: ['Email layouts'],
    summary: 'List email layouts',
    description: 'Returns a paginated list of email layouts available in a given environment.',
  })
  .input(
    type({
      'environment?': type('string'),
      'branch?': type('string'),
      'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hide_uncommitted_changes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      entries: type(EmailLayoutSchema).array().describe('A list of entries.'),
      page_info: PageInfoSchema,
    }).describe(
      'A paginated list of EmailLayout. Contains a list of entries and page information.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourceProvidersKey = os
  .route({
    method: 'GET',
    path: '/v1/source_providers/{key}',
    tags: ['Sources'],
    summary: 'Get a source provider',
    description: 'Returns a source provider template available for creating sources.',
  })
  .input(
    type({
      key: type('string'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'branding' | 'default_action_mappings' | 'example_payloads' | 'preprocessing_script' | 'static_fields'",
        ).array(),
      ),
    }),
  )
  .output(SourceProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BranchesBranchSlug = os
  .route({
    method: 'GET',
    path: '/v1/branches/{branch_slug}',
    tags: ['Branches'],
    summary: 'Get a branch',
    description: 'Returns a single branch by the `branch_slug`.',
  })
  .input(type({ branch_slug: type('string'), 'environment?': type('string') }))
  .output(BranchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BranchesBranchSlug = os
  .route({
    method: 'POST',
    path: '/v1/branches/{branch_slug}',
    tags: ['Branches'],
    summary: 'Create a branch',
    description: 'Creates a new branch off of the development environment with the given slug.',
    successStatus: 201,
  })
  .input(type({ branch_slug: type('string'), 'environment?': type('string') }))
  .output(BranchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BranchesBranchSlug = os
  .route({
    method: 'DELETE',
    path: '/v1/branches/{branch_slug}',
    tags: ['Branches'],
    summary: 'Delete a branch',
    description: 'Deletes a branch by the `branch_slug`.',
    successStatus: 204,
  })
  .input(type({ branch_slug: type('string'), 'environment?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesKeyLogs = os
  .route({
    method: 'GET',
    path: '/v1/sources/{key}/logs',
    tags: ['Sources'],
    summary: 'List source logs',
    description:
      'Returns event logs received by a source in the requested environment. Supports filtering by date/time, event, and log ID.',
  })
  .input(
    type({
      key: type('string'),
      'environment?': type('string'),
      'date?': type('string'),
      'starting_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ending_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'event?': type('string'),
      'id?': type('string'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'actions'[]"),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SourceLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GoalsGoalKeyAttachments = os
  .route({
    method: 'GET',
    path: '/v1/goals/{goal_key}/attachments',
    tags: ['Goals'],
    summary: "List a goal's attachments",
    description:
      'Returns the workflows, guides, and broadcasts the goal is attached to in the given environment.',
  })
  .input(type({ goal_key: type('string'), 'environment?': type('string') }))
  .output(
    type({
      attachments: type(GoalResourceAttachmentSchema)
        .array()
        .describe("The goal's attachments in the environment."),
    }).describe("The goal's attachments in the environment."),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
