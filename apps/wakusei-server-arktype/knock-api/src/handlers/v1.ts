import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AWSSNSPushChannelDataDevicesOnlySchema,
  AWSSNSPushChannelDataTargetARNsOnlySchema,
  AudienceMemberRequestSchema,
  BatchMessagesInteractedRequestSchema,
  BatchMessagesStatusRequestSchema,
  BulkCreateSchedulesRequestSchema,
  BulkDeleteUsersRequestSchema,
  BulkIdentifyUsersRequestSchema,
  BulkOperationSchema,
  BulkSetObjectRequestSchema,
  BulkSetTenantsRequestSchema,
  BulkSetUserPreferencesRequestSchema,
  CancelRequestSchema,
  ChannelDataSchema,
  ChannelsForMsTeamsProviderResponseSchema,
  ChannelsForSlackProviderResponseSchema,
  CreateSchedulesRequestSchema,
  DeleteSchedulesRequestSchema,
  DiscordChannelDataSchema,
  GuideActionResponseSchema,
  GuidesResponseSchema,
  InlineChannelDataRequestSchema,
  InlinePreferenceSetRequestSchema,
  InlineTenantRequestSchema,
  ListActivitiesResponseSchema,
  ListAudienceMembersResponseSchema,
  ListMessageDeliveryLogsResponseSchema,
  ListMessageEventsResponseSchema,
  ListMessagesResponseSchema,
  ListObjectsResponseSchema,
  ListSchedulesResponseSchema,
  ListSubscriptionsResponseSchema,
  ListTenantsResponseSchema,
  ListUsersResponseSchema,
  ListWorkflowRecipientRunsResponseSchema,
  MessageContentsSchema,
  MessageSchema,
  MsTeamsAuthCheckResponseSchema,
  MsTeamsChannelDataSchema,
  NotifyRequestSchema,
  NotifyResponseSchema,
  ObjectReferenceSchema,
  ObjectSchema,
  OneSignalChannelDataPlayerIdsOnlySchema,
  PreferenceCenterConfigWithMetadataSchema,
  PreferenceCenterSignedUrlResponseSchema,
  PreferenceSetChannelTypesSchema,
  PreferenceSetChannelsSchema,
  PreferenceSetCommercialSubscribedSettingSchema,
  PreferenceSetRequestSchema,
  PreferenceSetSchema,
  PreferenceSetWorkflowCategorySettingSchema,
  PushChannelDataDevicesOnlySchema,
  PushChannelDataTokensOnlySchema,
  RecipientReferenceSchema,
  RecipientRequestSchema,
  SchedulesResponseSchema,
  SetTenantResponseSchema,
  SlackAuthCheckResponseSchema,
  SlackChannelDataSchema,
  SubscriptionsResponseSchema,
  TeamsForMsTeamsProviderResponseSchema,
  TenantSchema,
  TriggerWorkflowResponseSchema,
  UpdateSchedulesRequestSchema,
  UserInAppFeedResponseSchema,
  UserInAppFeedSettingsResponseSchema,
  UserSchema,
  WorkflowRecipientRunDetailSchema,
} from '../components'

export const getV1ObjectsCollectionId = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{id}',
    tags: ['Objects'],
    summary: 'Get an object',
    description:
      'Retrieves a specific object by its ID from the specified collection. Returns the object with all its properties.',
  })
  .input(type({ collection: type('string'), id: type('string') }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionId = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{id}',
    tags: ['Objects'],
    summary: 'Set an object',
    description:
      'Creates a new object or updates an existing one in the specified collection. This operation is used to identify objects with their properties, as well as optional preferences and channel data.',
  })
  .input(
    type({
      collection: type('string'),
      id: type('string'),
      'channel_data?': InlineChannelDataRequestSchema,
      'locale?': type('string | null').describe(
        'The locale of the object. Used for [message localization](/concepts/translations).',
      ),
      'name?': type('string | null').describe('An optional name for the object.'),
      'preferences?': InlinePreferenceSetRequestSchema,
      'timezone?': type('string | null').describe(
        'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      ),
    }),
  )
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObjectsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/v1/objects/{collection}/{id}',
    tags: ['Objects'],
    summary: 'Delete an object',
    description:
      'Permanently removes an object from the specified collection. This operation cannot be undone.',
    successStatus: 204,
  })
  .input(type({ collection: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesMessagesInteracted = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/messages/interacted',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as interacted',
    description:
      'Records that a user has interacted with a guide, triggering any associated interacted events.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
      guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
      guide_key: type('string').describe('The key of the guide.'),
      guide_step_ref: type('string').describe('The step reference of the guide.'),
      'metadata?': type('unknown').describe('Metadata about the interaction.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IntegrationsCensusCustomDestination = os
  .route({
    method: 'POST',
    path: '/v1/integrations/census/custom-destination',
    tags: ['Integrations'],
    summary: 'Process a Census RPC request',
    description: 'Processes a Census custom destination RPC request.',
  })
  .input(
    type({
      id: type('string').describe('The unique identifier for the RPC request.'),
      jsonrpc: type('string').describe('The JSON-RPC version.'),
      method: type('string').describe('The method name to execute.'),
      'params?': type('unknown').describe('The parameters for the method.'),
    }),
  )
  .output(
    type({
      'id?': type('string').describe('The request ID.'),
      'result?': type('unknown').describe('The result of the RPC call.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/subscriptions',
    tags: ['Subscriptions', 'Users'],
    summary: 'List user subscriptions',
    description:
      'Retrieves a paginated list of subscriptions for a specific user, in descending order.',
  })
  .input(
    type({
      user_id: type('string'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
      'objects[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RecipientReferenceSchema).array(),
      ),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsKeyCancel = os
  .route({
    method: 'POST',
    path: '/v1/workflows/{key}/cancel',
    tags: ['Workflows'],
    summary: 'Cancel workflow',
    description:
      'When invoked for a workflow using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally be provided one or more recipients to scope the request to.',
    successStatus: 204,
  })
  .input(
    type({
      key: type('string'),
      cancellation_key: type('string').describe(
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      ),
      'recipients?': type(type(RecipientReferenceSchema).array())
        .or('null')
        .describe(
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesMessagesArchived = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/messages/archived',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as archived',
    description:
      'Records that a guide has been archived by a user, triggering any associated archived events.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
      guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
      guide_key: type('string').describe('The key of the guide.'),
      guide_step_ref: type('string').describe('The step reference of the guide.'),
      'is_final?': type('boolean').describe('Whether the guide is final.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
      'unthrottled?': type('boolean').describe(
        "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
      ),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersUserIdGuidesMessagesArchived = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{user_id}/guides/messages/archived',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as unarchived',
    description:
      'Records that a guide has been unarchived, triggering any associated unarchived events.',
  })
  .input(
    type({
      user_id: type('string'),
      guide_key: type('string').describe('The key of the guide.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesIdChannelTypes = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}/channel_types',
    tags: ['Users', 'Preferences'],
    summary: 'Update channel types in preference set',
    description:
      'Updates the channel types in a specific user preference set. This operation is deprecated.',
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesIdCategories = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}/categories',
    tags: ['Objects', 'Preferences'],
    summary: 'Update categories in preference set',
    description: "Updates the category preferences for an object's preference set.",
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Messages = os
  .route({
    method: 'GET',
    path: '/v1/messages',
    tags: ['Messages'],
    summary: 'List messages',
    description: 'Returns a paginated list of messages for the current environment.',
  })
  .input(
    type({
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tenant?': type('string'),
      'channel_id?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
      ),
      'engagement_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
      ),
      'message_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'source?': type('string'),
      'workflow_run_id?': type('string.uuid'),
      'workflow_recipient_run_id?': type('string.uuid'),
      'trigger_data?': type('string'),
      'inserted_at.gt?': type('string'),
      'inserted_at.gte?': type('string'),
      'inserted_at.lt?': type('string'),
      'inserted_at.lte?': type('string'),
    }),
  )
  .output(ListMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesIdChannelTypesType = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}/channel_types/{type}',
    tags: ['Users', 'Preferences'],
    summary: 'Update channel type in preference set',
    description:
      'Updates a single channel type in a specific user preference set. This operation is deprecated.',
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProvidersMsTeamsChannelIdChannels = os
  .route({
    method: 'GET',
    path: '/v1/providers/ms-teams/{channel_id}/channels',
    tags: ['Providers', 'Microsoft Teams'],
    summary: 'List channels',
    description:
      'List the Microsoft Teams channels within a team. By default, archived and private channels are excluded from the results.',
  })
  .input(
    type({
      channel_id: type('string'),
      ms_teams_tenant_object: type('string'),
      team_id: type('string'),
      'query_options.$filter?': type('string'),
      'query_options.$select?': type('string'),
    }),
  )
  .output(ChannelsForMsTeamsProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MessagesMessageIdInteracted = os
  .route({
    method: 'PUT',
    path: '/v1/messages/{message_id}/interacted',
    tags: ['Messages'],
    summary: 'Mark message as interacted',
    description:
      'Marks a message as `interacted` with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(
    type({
      message_id: type('string'),
      'metadata?': type('unknown').describe('Metadata about the interaction.'),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessagesMessageIdEvents = os
  .route({
    method: 'GET',
    path: '/v1/messages/{message_id}/events',
    tags: ['Messages'],
    summary: 'List events',
    description: 'Returns a paginated list of events for the specified message.',
  })
  .input(
    type({
      message_id: type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListMessageEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdMessages = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/messages',
    tags: ['Messages', 'Users'],
    summary: 'List user messages',
    description:
      "Returns a paginated list of messages for a specific user. Messages are sorted with the most recent ones appearing first. Messages outside the account's retention window will not be included in the results.",
  })
  .input(
    type({
      user_id: type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tenant?': type('string'),
      'channel_id?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
      ),
      'engagement_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
      ),
      'message_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'source?': type('string'),
      'workflow_run_id?': type('string.uuid'),
      'workflow_recipient_run_id?': type('string.uuid'),
      'trigger_data?': type('string'),
      'inserted_at.gt?': type('string'),
      'inserted_at.gte?': type('string'),
      'inserted_at.lt?': type('string'),
      'inserted_at.lte?': type('string'),
    }),
  )
  .output(ListMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProvidersSlackChannelIdRevokeAccess = os
  .route({
    method: 'PUT',
    path: '/v1/providers/slack/{channel_id}/revoke_access',
    tags: ['Providers', 'Slack'],
    summary: 'Revoke access',
    description: 'Revoke access for a Slack channel.',
  })
  .input(type({ channel_id: type('string'), access_token_object: type('string') }))
  .output(
    type({ 'ok?': type('string').describe('OK response.') }).describe(
      'A response indicating the operation was successful.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectsCollectionBulkDelete = os
  .route({
    method: 'POST',
    path: '/v1/objects/{collection}/bulk/delete',
    tags: ['Objects', 'Bulk operations'],
    summary: 'Bulk delete objects',
    description: 'Bulk deletes objects from the specified collection.',
  })
  .input(
    type({
      collection: type('string'),
      object_ids: type('string[]').describe('List of object IDs to delete.'),
    }),
  )
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesIdWorkflows = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}/workflows',
    tags: ['Users', 'Preferences'],
    summary: 'Update workflows in preference set',
    description:
      'Updates the workflows in a specific user preference set. This operation is deprecated.',
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdGuidesChannelId = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/guides/{channel_id}',
    tags: ['Guides', 'Users'],
    summary: 'List guides',
    description: 'Returns a list of eligible in-app guides for a specific user and channel.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid'),
      'tenant?': type('string'),
      'data?': type('string'),
      'type?': type('string'),
    }),
  )
  .output(GuidesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdSchedules = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/schedules',
    tags: ['Schedules', 'Users'],
    summary: 'List user schedules',
    description: 'Returns a paginated list of schedules for a specific user, in descending order.',
  })
  .input(
    type({
      user_id: type('string'),
      'workflow?': type('string'),
      'tenant?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}/categories/{key}',
    tags: ['Objects', 'Preferences'],
    summary: 'Update a category preference',
    description:
      "Updates a specific category preference for an object's preference set. Deprecated.",
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesIdCategoriesKey = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}/categories/{key}',
    tags: ['Users', 'Preferences'],
    summary: 'Update category in user preference set',
    description:
      'Updates a single category in a specific user preference set. This operation is deprecated.',
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessagesMessageIdContent = os
  .route({
    method: 'GET',
    path: '/v1/messages/{message_id}/content',
    tags: ['Messages'],
    summary: 'Get message content',
    description:
      'Returns the fully rendered contents of a message, where the response depends on which channel the message was sent through.',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageContentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProvidersMsTeamsChannelIdAuthCheck = os
  .route({
    method: 'GET',
    path: '/v1/providers/ms-teams/{channel_id}/auth_check',
    tags: ['Providers', 'Microsoft Teams'],
    summary: 'Check auth',
    description:
      'Check if a connection to Microsoft Teams has been authorized for a given Microsoft Teams tenant object.',
  })
  .input(type({ channel_id: type('string'), ms_teams_tenant_object: type('string') }))
  .output(MsTeamsAuthCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProvidersMsTeamsChannelIdRevokeAccess = os
  .route({
    method: 'PUT',
    path: '/v1/providers/ms-teams/{channel_id}/revoke_access',
    tags: ['Providers', 'Microsoft Teams'],
    summary: 'Revoke access',
    description: 'Remove a Microsoft Entra tenant ID from a Microsoft Teams tenant object.',
  })
  .input(type({ channel_id: type('string'), ms_teams_tenant_object: type('string') }))
  .output(
    type({ 'ok?': type('string').describe('OK response.') }).describe(
      'A response indicating the operation was successful.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdFeedsIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/feeds/{id}/settings',
    tags: ['Feeds', 'Users'],
    summary: 'Get feed settings',
    description: 'Returns the feed settings for a user.',
  })
  .input(type({ user_id: type('string'), id: type('string.uuid') }))
  .output(UserInAppFeedSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesEngagementsReset = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/engagements/reset',
    tags: ['Guides', 'Users'],
    summary: 'Reset guide engagement',
    description:
      "Resets the engagement state of a guide for a user, removing the guide's engagement log entry so the next interaction creates a fresh engagement.",
  })
  .input(
    type({
      user_id: type('string'),
      guide_key: type('string').describe('The key of the guide.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollectionObjectIdPreferences = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{object_id}/preferences',
    tags: ['Objects', 'Preferences'],
    summary: 'List preference sets',
    description: 'Returns a paginated list of preference sets for the specified object.',
  })
  .input(type({ object_id: type('string'), collection: type('string') }))
  .output(type(PreferenceSetSchema).array().describe('A list of preference sets for the object'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessagesMessageIdActivities = os
  .route({
    method: 'GET',
    path: '/v1/messages/{message_id}/activities',
    tags: ['Messages'],
    summary: 'List activities',
    description: 'Returns a paginated list of activities for the specified message.',
  })
  .input(
    type({
      message_id: type('string'),
      'trigger_data?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListActivitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tenants = os
  .route({
    method: 'GET',
    path: '/v1/tenants',
    tags: ['Tenants'],
    summary: 'List tenants',
    description: 'List tenants for the current environment.',
  })
  .input(
    type({
      'tenant_id?': type('string'),
      'name?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListTenantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflows = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}/workflows',
    tags: ['Objects', 'Preferences'],
    summary: 'Update workflows in preference set',
    description: "Updates the workflow preferences for an object's preference set.",
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollectionIdMessages = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{id}/messages',
    tags: ['Messages', 'Objects'],
    summary: 'List messages',
    description:
      'Returns a paginated list of messages for a specific object in the given collection. Allows filtering by message status and provides various sorting options.',
  })
  .input(
    type({
      collection: type('string'),
      id: type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tenant?': type('string'),
      'channel_id?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
      ),
      'engagement_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
      ),
      'message_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'source?': type('string'),
      'workflow_run_id?': type('string.uuid'),
      'workflow_recipient_run_id?': type('string.uuid'),
      'trigger_data?': type('string'),
      'inserted_at.gt?': type('string'),
      'inserted_at.gte?': type('string'),
      'inserted_at.lt?': type('string'),
      'inserted_at.lte?': type('string'),
    }),
  )
  .output(ListMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Notify = os
  .route({
    method: 'POST',
    path: '/v1/notify',
    tags: ['Workflow Triggers'],
    summary: 'Trigger workflow',
    description: 'Triggers a workflow with the given key, actor, recipients, and optional data.',
  })
  .input(NotifyRequestSchema)
  .output(NotifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchArchived = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/archived',
    tags: ['Messages'],
    summary: 'Mark messages as archived',
    description:
      'Marks the given messages as archived. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
  })
  .input(BatchMessagesStatusRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdFeedsId = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/feeds/{id}',
    tags: ['Feeds', 'Users'],
    summary: 'List feed items',
    description:
      'Returns a paginated list of feed items for a user in reverse chronological order, including metadata about the feed. If the user has not yet been identified within Knock, an empty feed will be returned.\n\nYou can customize the response using [response filters](/integrations/in-app/knock#customizing-api-response-content) to exclude or only include specific properties on your resources.\n\n**Notes:**\n* When making this call from a client-side environment, use your publishable key along with a user token.\n* This endpoint’s rate limit is always scoped per-user and per-environment. This is true even for requests made without a signed user token.\n* Any [attachments](/integrations/email/attachments) present in trigger data are automatically excluded from both the `data` and `activities` fields of `UserInAppFeedResponse`.\n',
  })
  .input(
    type({
      user_id: type('string'),
      id: type('string.uuid'),
      'status?': type("'unread' | 'read' | 'unseen' | 'seen' | 'all'"),
      'source?': type('string'),
      'tenant?': type('string'),
      'has_tenant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'archived?': type("'exclude' | 'include' | 'only'"),
      'trigger_data?': type('string'),
      'locale?': type('string'),
      'exclude?': type('string'),
      'mode?': type("'compact' | 'rich'"),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'inserted_at.gt?': type('string'),
      'inserted_at.gte?': type('string'),
      'inserted_at.lt?': type('string'),
      'inserted_at.lte?': type('string'),
    }),
  )
  .output(UserInAppFeedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchUnarchived = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/unarchived',
    tags: ['Messages'],
    summary: 'Mark messages as unarchived',
    description:
      'Marks the given messages as unarchived. This reverses the `archived` state. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
  })
  .input(BatchMessagesStatusRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProvidersMsTeamsChannelIdTeams = os
  .route({
    method: 'GET',
    path: '/v1/providers/ms-teams/{channel_id}/teams',
    tags: ['Providers', 'Microsoft Teams'],
    summary: 'List teams',
    description:
      'Get a list of teams belonging to the Microsoft Entra tenant. By default, archived and private channels are excluded from the results.',
  })
  .input(
    type({
      channel_id: type('string'),
      ms_teams_tenant_object: type('string'),
      'query_options.$filter?': type('string'),
      'query_options.$select?': type('string'),
      'query_options.$top?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query_options.$skiptoken?': type('string'),
    }),
  )
  .output(TeamsForMsTeamsProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersUserIdMerge = os
  .route({
    method: 'POST',
    path: '/v1/users/{user_id}/merge',
    tags: ['Users'],
    summary: 'Merge users',
    description:
      'Merge two users together, where the user specified with the `from_user_id` param will be merged into the user specified by `user_id`.',
  })
  .input(
    type({
      user_id: type('string'),
      from_user_id: type('string').describe('The user ID to merge from.'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectsCollectionBulkSubscriptionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/objects/{collection}/bulk/subscriptions/delete',
    tags: ['Objects', 'Subscriptions', 'Bulk operations'],
    summary: 'Bulk delete subscriptions',
    description:
      "Delete subscriptions for many objects in a single collection type. If a subscription for an object in the collection doesn't exist, it will be skipped.",
  })
  .input(
    type({
      collection: type('string'),
      subscriptions: type(
        type({
          id: type('string').describe('Unique identifier for the object.'),
          recipients: type(RecipientReferenceSchema)
            .array()
            .describe(
              'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
            ),
        }).describe('A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.'),
      )
        .array()
        .describe('A nested list of subscriptions.'),
    }),
  )
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesIdCategories = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}/categories',
    tags: ['Users', 'Preferences'],
    summary: 'Update categories in user preference set',
    description:
      'Updates the categories in a specific user preference set. This operation is deprecated.',
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollection = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}',
    tags: ['Objects'],
    summary: 'List objects in a collection',
    description:
      'Returns a paginated list of objects from the specified collection. Optionally includes preference data for the objects.',
  })
  .input(
    type({
      collection: type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
    }),
  )
  .output(ListObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Users = os
  .route({
    method: 'GET',
    path: '/v1/users',
    tags: ['Users'],
    summary: 'List users',
    description:
      'Retrieve a paginated list of users in the environment. Defaults to 50 users per page.',
  })
  .input(
    type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
      'order?': type("'asc' | 'desc'"),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowRecipientRunsId = os
  .route({
    method: 'GET',
    path: '/v1/workflow_recipient_runs/{id}',
    tags: ['Workflow recipient runs'],
    summary: 'Get a workflow recipient run',
    description: 'Returns a single workflow recipient run with its associated events.',
  })
  .input(type({ id: type('string') }))
  .output(WorkflowRecipientRunDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MessagesMessageIdSeen = os
  .route({
    method: 'PUT',
    path: '/v1/messages/{message_id}/seen',
    tags: ['Messages'],
    summary: 'Mark message as seen',
    description:
      'Marks a message as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MessagesMessageIdSeen = os
  .route({
    method: 'DELETE',
    path: '/v1/messages/{message_id}/seen',
    tags: ['Messages'],
    summary: 'Mark message as unseen',
    description:
      'Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProvidersSlackChannelIdAuthCheck = os
  .route({
    method: 'GET',
    path: '/v1/providers/slack/{channel_id}/auth_check',
    tags: ['Providers', 'Slack'],
    summary: 'Check auth',
    description: 'Check if a Slack channel is authenticated.',
  })
  .input(type({ channel_id: type('string'), access_token_object: type('string') }))
  .output(SlackAuthCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersBulkDelete = os
  .route({
    method: 'POST',
    path: '/v1/users/bulk/delete',
    tags: ['Users', 'Bulk operations'],
    summary: 'Bulk delete users',
    description: 'Permanently deletes up to 1,000 users at a time.',
  })
  .input(BulkDeleteUsersRequestSchema)
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotifyCancel = os
  .route({
    method: 'POST',
    path: '/v1/notify/cancel',
    tags: ['Workflow Triggers'],
    summary: 'Cancel workflow',
    description: 'Cancels a previously triggered workflow using the provided cancellation key.',
    successStatus: 204,
  })
  .input(CancelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesType = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}/channel_types/{type}',
    tags: ['Objects', 'Preferences'],
    summary: 'Update a channel type preference',
    description: "Updates a specific channel type preference for an object's preference set.",
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypes = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}/channel_types',
    tags: ['Objects', 'Preferences'],
    summary: 'Update channel types in preference set',
    description: "Updates the channel type preferences for an object's preference set.",
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersBulkIdentify = os
  .route({
    method: 'POST',
    path: '/v1/users/bulk/identify',
    tags: ['Users', 'Bulk operations'],
    summary: 'Bulk identify users',
    description:
      'Identifies multiple users in a single operation. Allows creating or updating up to 1,000 users in a single batch with various properties, preferences, and channel data.',
  })
  .input(BulkIdentifyUsersRequestSchema)
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TenantsBulkSet = os
  .route({
    method: 'POST',
    path: '/v1/tenants/bulk/set',
    tags: ['Tenants', 'Bulk operations'],
    summary: 'Bulk set tenants',
    description: 'Set or update up to 1,000 tenants in a single operation.',
  })
  .input(BulkSetTenantsRequestSchema)
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudiencesKeyMembers = os
  .route({
    method: 'GET',
    path: '/v1/audiences/{key}/members',
    tags: ['Audiences'],
    summary: 'List members',
    description: 'Returns a paginated list of members for the specified audience.',
  })
  .input(type({ key: type('string') }))
  .output(ListAudienceMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AudiencesKeyMembers = os
  .route({
    method: 'POST',
    path: '/v1/audiences/{key}/members',
    tags: ['Audiences'],
    summary: 'Add members',
    description: 'Adds one or more members to the specified audience.',
    successStatus: 204,
  })
  .input(
    type({
      key: type('string'),
      'create_audience?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      members: type(AudienceMemberRequestSchema)
        .array()
        .describe(
          'A list of audience members to add. You can add up to 1,000 members per request.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AudiencesKeyMembers = os
  .route({
    method: 'DELETE',
    path: '/v1/audiences/{key}/members',
    tags: ['Audiences'],
    summary: 'Remove members',
    description: 'Removes one or more members from the specified audience.',
    successStatus: 204,
  })
  .input(
    type({
      key: type('string'),
      members: type(AudienceMemberRequestSchema)
        .array()
        .describe(
          'A list of audience members to remove. You can remove up to 1,000 members per request.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MessagesMessageIdArchived = os
  .route({
    method: 'PUT',
    path: '/v1/messages/{message_id}/archived',
    tags: ['Messages'],
    summary: 'Archive message',
    description:
      'Archives a message for the user. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MessagesMessageIdArchived = os
  .route({
    method: 'DELETE',
    path: '/v1/messages/{message_id}/archived',
    tags: ['Messages'],
    summary: 'Unarchive message',
    description:
      'Removes a message from the archived state, making it visible in the default message list in the feed again.',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsKeyTrigger = os
  .route({
    method: 'POST',
    path: '/v1/workflows/{key}/trigger',
    tags: ['Workflows'],
    summary: 'Trigger workflow',
    description:
      'Trigger a workflow (specified by the key) to run for the given recipients, using the parameters provided. Returns an identifier for the workflow run request. All workflow runs are executed asynchronously. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
  })
  .input(
    type({
      key: type('string'),
      'actor?': type(RecipientRequestSchema)
        .or('unknown | null')
        .describe(
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        ),
      'cancellation_key?': type('string | null').describe(
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      ),
      'data?': type('unknown | null').describe(
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      ),
      recipients: type(RecipientRequestSchema)
        .array()
        .describe(
          'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
        ),
      'settings?': type(
        type({
          'sandbox_mode?': type('boolean | null').describe(
            'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
          ),
          'skip_delay?': type('boolean | null').describe(
            'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
          ),
        }),
      )
        .or('null')
        .describe('Optional settings that control how this workflow trigger is executed.'),
      'tenant?': type(InlineTenantRequestSchema)
        .or('unknown | null')
        .describe(
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        ),
    }),
  )
  .output(TriggerWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesMessagesMessageIdArchived = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/messages/{message_id}/archived',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as archived',
    description:
      'Records that a guide has been archived by a user, triggering any associated archived events.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
      guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
      guide_key: type('string').describe('The key of the guide.'),
      guide_step_ref: type('string').describe('The step reference of the guide.'),
      'is_final?': type('boolean').describe('Whether the guide is final.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
      'unthrottled?': type('boolean').describe(
        "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
      ),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TenantsBulkDelete = os
  .route({
    method: 'POST',
    path: '/v1/tenants/bulk/delete',
    tags: ['Tenants', 'Bulk operations'],
    summary: 'Bulk delete tenants',
    description:
      'Delete up to 1,000 tenants at a time in a single operation. This operation cannot be undone.',
  })
  .input(
    type({
      tenant_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MessagesMessageIdUnread = os
  .route({
    method: 'DELETE',
    path: '/v1/messages/{message_id}/unread',
    tags: ['Messages'],
    summary: 'Mark message as unread',
    description:
      'Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserId = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}',
    tags: ['Users'],
    summary: 'Get user',
    description: 'Retrieve a specific user by their ID.',
  })
  .input(type({ user_id: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserId = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}',
    tags: ['Users'],
    summary: 'Identify user',
    description:
      'Create or update a user with the provided identification data. When you identify an existing user, the system merges the properties you specify with what is currently set on the user, updating only the fields included in your requests.',
  })
  .input(
    type({
      user_id: type('string'),
      'avatar?': type('string | null').describe('A URL for the avatar of the user.'),
      'channel_data?': type(InlineChannelDataRequestSchema)
        .or('null')
        .describe(
          "Channel-specific information that's needed to deliver a notification to an end provider.",
        ),
      'created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The creation date of the user from your system.'),
      'email?': type('string | null').describe('The primary email address for the user.'),
      'locale?': type('string | null').describe(
        'The locale of the user. Used for [message localization](/concepts/translations).',
      ),
      'name?': type('string | null').describe('Display name of the user.'),
      'phone_number?': type('string | null').describe(
        'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
      ),
      'preferences?': type(InlinePreferenceSetRequestSchema)
        .or('null')
        .describe('A set of preferences for the user.'),
      'timezone?': type('string | null').describe(
        'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{user_id}',
    tags: ['Users'],
    summary: 'Delete user',
    description: 'Permanently delete a user and all associated data.',
    successStatus: 204,
  })
  .input(type({ user_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchInteracted = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/interacted',
    tags: ['Messages'],
    summary: 'Mark messages as interacted',
    description:
      'Marks the given messages as interacted with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(BatchMessagesInteractedRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TenantsId = os
  .route({
    method: 'GET',
    path: '/v1/tenants/{id}',
    tags: ['Tenants'],
    summary: 'Get a tenant',
    description: 'Get a tenant by ID.',
  })
  .input(
    type({
      id: type('string'),
      'resolve_full_preference_settings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TenantsId = os
  .route({
    method: 'PUT',
    path: '/v1/tenants/{id}',
    tags: ['Tenants'],
    summary: 'Set a tenant',
    description:
      'Sets a tenant within an environment, performing an upsert operation. Any existing properties will be merged with the incoming properties.',
  })
  .input(
    type({
      id: type('string'),
      'resolve_full_preference_settings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'channel_data?': type('unknown | null')
        .or(InlineChannelDataRequestSchema)
        .describe('The channel data for the tenant.'),
      'name?': type('string | null').describe('An optional name for the tenant.'),
      'settings?': type({
        'branding?': type({
          'icon_url?': type('string | null').describe(
            'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
          ),
          'logo_url?': type('string | null').describe(
            'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
          ),
          'primary_color?': type('string | null').describe(
            'The primary color for the tenant, provided as a hex value.',
          ),
          'primary_color_contrast?': type('string | null').describe(
            'The primary color contrast for the tenant, provided as a hex value.',
          ),
        }).describe('The branding for the tenant.'),
        'preference_set?': type('unknown | null')
          .or(PreferenceSetRequestSchema)
          .describe(
            'The preference set for the tenant. Used to override the default preference set.',
          ),
      }).describe('The settings for the tenant. Includes branding and preference set.'),
    }),
  )
  .output(SetTenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TenantsId = os
  .route({
    method: 'DELETE',
    path: '/v1/tenants/{id}',
    tags: ['Tenants'],
    summary: 'Delete a tenant',
    description: 'Delete a tenant and all associated data. This operation cannot be undone.',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesMessagesSeen = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/messages/seen',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as seen',
    description:
      'Records that a guide has been seen by a user, triggering any associated seen events.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
      content: type('unknown').describe('The content of the guide.'),
      'data?': type('unknown').describe('The data of the guide.'),
      guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
      guide_key: type('string').describe('The key of the guide.'),
      guide_step_ref: type('string').describe('The step reference of the guide.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MessagesMessageIdUnseen = os
  .route({
    method: 'DELETE',
    path: '/v1/messages/{message_id}/unseen',
    tags: ['Messages'],
    summary: 'Mark message as unseen',
    description:
      'Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollectionObjectIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{object_id}/subscriptions',
    tags: ['Subscriptions', 'Objects'],
    summary: 'List subscriptions',
    description:
      'List subscriptions for an object. Either list the recipients that subscribe to the provided object, or list the objects that the provided object is subscribed to. Determined by the `mode` query parameter.',
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      'mode?': type("'recipient' | 'object'"),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
      'recipients[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RecipientReferenceSchema).array(),
      ),
      'objects[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ObjectReferenceSchema).array(),
      ),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectsCollectionObjectIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/v1/objects/{collection}/{object_id}/subscriptions',
    tags: ['Subscriptions', 'Objects'],
    summary: 'Add subscriptions',
    description:
      'Add subscriptions for an object. If a subscription already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient`.',
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      'properties?': type('unknown | null').describe(
        'The custom properties associated with the subscription relationship.',
      ),
      recipients: type(RecipientRequestSchema)
        .array()
        .describe(
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
        ),
    }),
  )
  .output(SubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObjectsCollectionObjectIdSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/v1/objects/{collection}/{object_id}/subscriptions',
    tags: ['Subscriptions', 'Objects'],
    summary: 'Delete subscriptions',
    description:
      'Delete subscriptions for the specified recipients from an object. Returns the list of deleted subscriptions.',
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      recipients: type(RecipientReferenceSchema)
        .array()
        .describe(
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
        ),
    }),
  )
  .output(SubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}/workflows/{key}',
    tags: ['Objects', 'Preferences'],
    summary: 'Update a workflow preference',
    description: "Updates a specific workflow preference for an object's preference set.",
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MessagesMessageIdRead = os
  .route({
    method: 'PUT',
    path: '/v1/messages/{message_id}/read',
    tags: ['Messages'],
    summary: 'Mark message as read',
    description:
      'Marks a message as `read`. This indicates that the user has read the message content. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MessagesMessageIdRead = os
  .route({
    method: 'DELETE',
    path: '/v1/messages/{message_id}/read',
    tags: ['Messages'],
    summary: 'Mark message as unread',
    description:
      'Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdPreferenceCenterConfig = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/preference_center/config',
    tags: ['Users', 'Preference center'],
    summary: 'Get preference center config',
    description:
      'Returns the preference center config with environment metadata for the given user.',
  })
  .input(type({ user_id: type('string') }))
  .output(PreferenceCenterConfigWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdChannelDataChannelId = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/channel_data/{channel_id}',
    tags: ['Channel data', 'Users'],
    summary: 'Get channel data',
    description: 'Retrieves the channel data for a specific user and channel ID.',
  })
  .input(type({ user_id: type('string'), channel_id: type('string.uuid') }))
  .output(ChannelDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdChannelDataChannelId = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/channel_data/{channel_id}',
    tags: ['Channel data', 'Users'],
    summary: 'Set channel data',
    description:
      'Updates or creates channel data for a specific user and channel ID. If no user exists in the current environment for the given `user_id`, Knock will create the user entry as part of this request.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid'),
      data: type(
        type(
          type(
            type(
              type(
                type(type(PushChannelDataTokensOnlySchema).or(PushChannelDataDevicesOnlySchema)).or(
                  AWSSNSPushChannelDataTargetARNsOnlySchema,
                ),
              ).or(AWSSNSPushChannelDataDevicesOnlySchema),
            ).or(OneSignalChannelDataPlayerIdsOnlySchema),
          ).or(SlackChannelDataSchema),
        ).or(MsTeamsChannelDataSchema),
      )
        .or(DiscordChannelDataSchema)
        .describe('Channel data for a given channel type.'),
    }),
  )
  .output(ChannelDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersUserIdChannelDataChannelId = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{user_id}/channel_data/{channel_id}',
    tags: ['Channel data', 'Users'],
    summary: 'Unset channel data',
    description: 'Deletes channel data for a specific user and channel ID.',
    successStatus: 204,
  })
  .input(type({ user_id: type('string'), channel_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesIdWorkflowsKey = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}/workflows/{key}',
    tags: ['Users', 'Preferences'],
    summary: 'Update workflow in user preference set',
    description:
      'Updates a single workflow in a specific user preference set. This operation is deprecated.',
    deprecated: true,
  })
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Schedules = os
  .route({
    method: 'GET',
    path: '/v1/schedules',
    tags: ['Schedules'],
    summary: 'List schedules',
    description:
      'Returns a paginated list of schedules for the current environment, filtered by workflow and optionally by recipients and tenant.',
  })
  .input(
    type({
      workflow: type('string'),
      'recipients[]?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RecipientReferenceSchema).array(),
        )
        .describe('A list of recipient references to filter by.'),
      'tenant?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Schedules = os
  .route({
    method: 'POST',
    path: '/v1/schedules',
    tags: ['Schedules'],
    summary: 'Create schedules',
    description:
      'Creates one or more schedules for a workflow with the specified recipients, timing, and data. Schedules can be one-time or recurring. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
  })
  .input(CreateSchedulesRequestSchema)
  .output(SchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1Schedules = os
  .route({
    method: 'PUT',
    path: '/v1/schedules',
    tags: ['Schedules'],
    summary: 'Update schedules',
    description:
      'Updates one or more existing schedules with new timing, data, or other properties. All specified schedule IDs will be updated with the same values. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
  })
  .input(UpdateSchedulesRequestSchema)
  .output(SchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Schedules = os
  .route({
    method: 'DELETE',
    path: '/v1/schedules',
    tags: ['Schedules'],
    summary: 'Delete schedules',
    description:
      'Permanently deletes one or more schedules identified by the provided schedule IDs. This operation cannot be undone.',
  })
  .input(DeleteSchedulesRequestSchema)
  .output(SchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollectionObjectIdPreferencesId = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}',
    tags: ['Objects', 'Preferences'],
    summary: 'Get object preference set',
    description: 'Returns the preference set for the specified object and preference set `id`.',
  })
  .input(type({ object_id: type('string'), collection: type('string'), id: type('string') }))
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdPreferencesId = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}',
    tags: ['Objects', 'Preferences'],
    summary: 'Update a preference set',
    description:
      "Sets preferences within the given preference set. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy': 'merge' to merge with existing preferences instead. If no object exists in the current environment for the given `:collection` and `:object_id`, Knock will create the object as part of this request. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences).",
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      id: type('string'),
      '__persistence_strategy__?': type("'merge' | 'replace'").describe(
        "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
      ),
      'categories?': type(
        type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      )
        .or('unknown | null')
        .describe(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      'channel_types?': type(PreferenceSetChannelTypesSchema)
        .or('unknown | null')
        .describe(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      'channels?': type(PreferenceSetChannelsSchema)
        .or('unknown | null')
        .describe(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      'commercial_subscribed?': type(
        type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema),
      )
        .or('unknown | null')
        .describe(
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        ),
      'workflows?': type(
        type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
      )
        .or('unknown | null')
        .describe(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
    }),
  )
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObjectsCollectionObjectIdPreferencesId = os
  .route({
    method: 'DELETE',
    path: '/v1/objects/{collection}/{object_id}/preferences/{id}',
    tags: ['Objects', 'Preferences'],
    summary: 'Delete object preference set',
    description: 'Unsets the preference set for the object, removing it entirely.',
    successStatus: 204,
  })
  .input(type({ object_id: type('string'), collection: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesMessagesMessageIdSeen = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/messages/{message_id}/seen',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as seen',
    description:
      'Records that a guide has been seen by a user, triggering any associated seen events.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
      content: type('unknown').describe('The content of the guide.'),
      'data?': type('unknown').describe('The data of the guide.'),
      guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
      guide_key: type('string').describe('The key of the guide.'),
      guide_step_ref: type('string').describe('The step reference of the guide.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectsCollectionBulkSet = os
  .route({
    method: 'POST',
    path: '/v1/objects/{collection}/bulk/set',
    tags: ['Objects', 'Bulk operations'],
    summary: 'Bulk set objects',
    description: 'Bulk sets up to 1,000 objects at a time in the specified collection.',
  })
  .input(
    type({
      collection: type('string'),
      objects: type(BulkSetObjectRequestSchema).array().describe('A list of objects.'),
    }),
  )
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IntegrationsHightouchEmbeddedDestination = os
  .route({
    method: 'POST',
    path: '/v1/integrations/hightouch/embedded-destination',
    tags: ['Integrations'],
    summary: 'Process a Hightouch RPC request',
    description: 'Processes a Hightouch embedded destination RPC request.',
  })
  .input(
    type({
      id: type('string').describe('The unique identifier for the RPC request.'),
      jsonrpc: type('string').describe('The JSON-RPC version.'),
      method: type('string').describe('The method name to execute.'),
      'params?': type('unknown').describe('The parameters for the method.'),
    }),
  )
  .output(
    type({
      'id?': type('string').describe('The request ID.'),
      'result?': type('unknown').describe('The result of the RPC call.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchUnseen = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/unseen',
    tags: ['Messages'],
    summary: 'Mark messages as unseen',
    description:
      'Marks the given messages as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(BatchMessagesStatusRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollectionIdSchedules = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{id}/schedules',
    tags: ['Schedules', 'Objects'],
    summary: 'List object schedules',
    description: 'Returns a paginated list of schedules for an object.',
  })
  .input(
    type({
      id: type('string'),
      collection: type('string'),
      'tenant?': type('string'),
      'workflow?': type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulesBulkCreate = os
  .route({
    method: 'POST',
    path: '/v1/schedules/bulk/create',
    tags: ['Objects', 'Bulk operations'],
    summary: 'Create schedules in bulk',
    description:
      'Bulk creates up to 1,000 schedules at a time. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.',
  })
  .input(BulkCreateSchedulesRequestSchema)
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObjectsCollectionObjectIdChannelDataChannelId = os
  .route({
    method: 'GET',
    path: '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}',
    tags: ['Channel data', 'Objects'],
    summary: 'Get channel data',
    description: 'Returns the channel data for the specified object and channel.',
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      channel_id: type('string.uuid'),
    }),
  )
  .output(ChannelDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObjectsCollectionObjectIdChannelDataChannelId = os
  .route({
    method: 'PUT',
    path: '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}',
    tags: ['Channel data', 'Objects'],
    summary: 'Set channel data',
    description:
      'Sets the channel data for the specified object and channel. If no object exists in the current environment for the given `collection` and `object_id`, Knock will create the object as part of this request.',
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      channel_id: type('string.uuid'),
      data: type(
        type(
          type(
            type(
              type(
                type(type(PushChannelDataTokensOnlySchema).or(PushChannelDataDevicesOnlySchema)).or(
                  AWSSNSPushChannelDataTargetARNsOnlySchema,
                ),
              ).or(AWSSNSPushChannelDataDevicesOnlySchema),
            ).or(OneSignalChannelDataPlayerIdsOnlySchema),
          ).or(SlackChannelDataSchema),
        ).or(MsTeamsChannelDataSchema),
      )
        .or(DiscordChannelDataSchema)
        .describe('Channel data for a given channel type.'),
    }),
  )
  .output(ChannelDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObjectsCollectionObjectIdChannelDataChannelId = os
  .route({
    method: 'DELETE',
    path: '/v1/objects/{collection}/{object_id}/channel_data/{channel_id}',
    tags: ['Channel data', 'Objects'],
    summary: 'Unset channel data',
    description: 'Unsets the channel data for the specified object and channel.',
    successStatus: 204,
  })
  .input(
    type({
      object_id: type('string'),
      collection: type('string'),
      channel_id: type('string.uuid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchUnread = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/unread',
    tags: ['Messages'],
    summary: 'Mark messages as unread',
    description:
      'Marks the given messages as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(BatchMessagesStatusRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProvidersSlackChannelIdChannels = os
  .route({
    method: 'GET',
    path: '/v1/providers/slack/{channel_id}/channels',
    tags: ['Providers', 'Slack'],
    summary: 'List channels',
    description: 'List Slack channels for a Slack workspace.',
  })
  .input(
    type({
      channel_id: type('string'),
      access_token_object: type('string'),
      'query_options.cursor?': type('string'),
      'query_options.limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query_options.exclude_archived?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'query_options.types?': type('string'),
      'query_options.team_id?': type('string'),
    }),
  )
  .output(ChannelsForSlackProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowRecipientRuns = os
  .route({
    method: 'GET',
    path: '/v1/workflow_recipient_runs',
    tags: ['Workflow recipient runs'],
    summary: 'List workflow recipient runs',
    description: 'Returns a paginated list of workflow recipient runs for the current environment.',
  })
  .input(
    type({
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'workflow?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'queued' | 'processing' | 'paused' | 'completed' | 'cancelled' | 'exited'").array(),
      ),
      'tenant?': type('string'),
      'has_errors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recipient?': RecipientReferenceSchema,
      'starting_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ending_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ListWorkflowRecipientRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchSeen = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/seen',
    tags: ['Messages'],
    summary: 'Mark messages as seen',
    description:
      'Marks the given messages as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(BatchMessagesStatusRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersBulkPreferences = os
  .route({
    method: 'POST',
    path: '/v1/users/bulk/preferences',
    tags: ['Users', 'Bulk operations'],
    summary: 'Bulk set preferences',
    description:
      "Bulk sets the preferences for up to 1,000 users at a time. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences). Note that this is a destructive operation and will replace any existing users' preferences with the preferences sent.",
  })
  .input(BulkSetUserPreferencesRequestSchema)
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MessagesBatchRead = os
  .route({
    method: 'POST',
    path: '/v1/messages/batch/read',
    tags: ['Messages'],
    summary: 'Mark messages as read',
    description:
      'Marks the given messages as `read`. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).',
  })
  .input(BatchMessagesStatusRequestSchema)
  .output(type(MessageSchema).array().describe('The list of messages that were updated.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessagesBatchContent = os
  .route({
    method: 'GET',
    path: '/v1/messages/batch/content',
    tags: ['Messages'],
    summary: 'Batch get message contents',
    description: 'Get the contents of multiple messages in a single request.',
  })
  .input(
    type({
      message_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(MessageContentsSchema).array().describe('A list of `MessageContents`'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessagesMessageIdDeliveryLogs = os
  .route({
    method: 'GET',
    path: '/v1/messages/{message_id}/delivery_logs',
    tags: ['Messages'],
    summary: 'List delivery logs',
    description: 'Returns a paginated list of delivery logs for the specified message.',
  })
  .input(
    type({
      message_id: type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListMessageDeliveryLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdGuidesMessagesMessageIdInteracted = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/guides/messages/{message_id}/interacted',
    tags: ['Guides', 'Users'],
    summary: 'Mark guide as interacted',
    description:
      'Records that a user has interacted with a guide, triggering any associated interacted events.',
  })
  .input(
    type({
      user_id: type('string'),
      channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
      guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
      guide_key: type('string').describe('The key of the guide.'),
      guide_step_ref: type('string').describe('The step reference of the guide.'),
      'metadata?': type('unknown').describe('Metadata about the interaction.'),
      'tenant?': type('string').describe('The tenant ID of the guide.'),
    }),
  )
  .output(GuideActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MessagesMessageId = os
  .route({
    method: 'GET',
    path: '/v1/messages/{message_id}',
    tags: ['Messages'],
    summary: 'Get message',
    description: 'Retrieves a specific message by its ID.',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChannelsChannelIdMessagesBulkAction = os
  .route({
    method: 'POST',
    path: '/v1/channels/{channel_id}/messages/bulk/{action}',
    tags: ['Messages', 'Bulk operations'],
    summary: 'Bulk update message statuses for channel',
    description:
      'Bulk update the status of messages for a specific channel. The channel is specified by the `channel_id` parameter. The action to perform is specified by the `action` parameter, where the action is a status change action (e.g. `archive`, `unarchive`).',
  })
  .input(
    type({
      channel_id: type('string.uuid'),
      action: type(
        "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'interacted' | 'archive' | 'unarchive' | 'delete'",
      ),
      'archived?': type("'exclude' | 'include' | 'only'").describe(
        'Limits the results to messages with the given archived status.',
      ),
      'delivery_status?': type(
        "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
      ).describe('Limits the results to messages with the given delivery status.'),
      'engagement_status?': type(
        "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
      ).describe('Limits the results to messages with the given engagement status.'),
      'has_tenant?': type('boolean').describe(
        'Limits the results to messages that have a tenant or not.',
      ),
      'newer_than?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Limits the results to messages inserted after the given date.'),
      'older_than?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Limits the results to messages inserted before the given date.'),
      'recipient_ids?': type('string[]').describe(
        'Limits the results to messages with the given recipient IDs.',
      ),
      'tenants?': type('string[]').describe(
        'Limits the results to messages with the given tenant IDs.',
      ),
      'trigger_data?': type('string').describe(
        'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
      ),
      'workflows?': type('string[]').describe(
        'Limits the results to messages with the given workflow keys.',
      ),
    }),
  )
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1MessagesMessageIdUnarchived = os
  .route({
    method: 'DELETE',
    path: '/v1/messages/{message_id}/unarchived',
    tags: ['Messages'],
    summary: 'Unarchive message',
    description:
      'Removes a message from the archived state, making it visible in the default message list in the feed again.',
  })
  .input(type({ message_id: type('string') }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BulkOperationsId = os
  .route({
    method: 'GET',
    path: '/v1/bulk_operations/{id}',
    tags: ['Bulk operations'],
    summary: 'Get bulk operation',
    description: 'Retrieves a bulk operation (if it exists) and displays the current state of it.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdPreferences = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/preferences',
    tags: ['Users', 'Preferences'],
    summary: 'List user preference sets',
    description: 'Retrieves a list of all preference sets for a specific user.',
  })
  .input(type({ user_id: type('string') }))
  .output(type(PreferenceSetSchema).array().describe('A list of preference sets for the user.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserIdPreferencesId = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}/preferences/{id}',
    tags: ['Users', 'Preferences'],
    summary: 'Get user preference set',
    description:
      'Retrieves a specific preference set for a user identified by the preference set ID.',
  })
  .input(type({ user_id: type('string'), id: type('string'), 'tenant?': type('string') }))
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1UsersUserIdPreferencesId = os
  .route({
    method: 'PUT',
    path: '/v1/users/{user_id}/preferences/{id}',
    tags: ['Users', 'Preferences'],
    summary: 'Update user preference set',
    description:
      "Updates a complete preference set for a user. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy__': 'merge' to merge with existing preferences instead.",
  })
  .input(
    type({
      user_id: type('string'),
      id: type('string'),
      '__persistence_strategy__?': type("'merge' | 'replace'").describe(
        "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
      ),
      'categories?': type(
        type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      )
        .or('unknown | null')
        .describe(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      'channel_types?': type(PreferenceSetChannelTypesSchema)
        .or('unknown | null')
        .describe(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      'channels?': type(PreferenceSetChannelsSchema)
        .or('unknown | null')
        .describe(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      'commercial_subscribed?': type(
        type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema),
      )
        .or('unknown | null')
        .describe(
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        ),
      'workflows?': type(
        type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
      )
        .or('unknown | null')
        .describe(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
    }),
  )
  .output(PreferenceSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1UsersUserIdPreferencesId = os
  .route({
    method: 'DELETE',
    path: '/v1/users/{user_id}/preferences/{id}',
    tags: ['Users', 'Preferences'],
    summary: 'Delete user preference set',
    description: 'Unsets the preference set for the user, removing it entirely.',
    successStatus: 204,
  })
  .input(type({ user_id: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObjectsCollectionBulkSubscriptionsAdd = os
  .route({
    method: 'POST',
    path: '/v1/objects/{collection}/bulk/subscriptions/add',
    tags: ['Objects', 'Subscriptions', 'Bulk operations'],
    summary: 'Bulk add subscriptions',
    description:
      'Add subscriptions for all objects in a single collection. If a subscription for an object in the collection already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient` field.',
  })
  .input(
    type({
      collection: type('string'),
      subscriptions: type(
        type({
          id: type('string').describe('Unique identifier for the object.'),
          'properties?': type('unknown | null').describe(
            'The custom properties associated with the subscription relationship.',
          ),
          recipients: type(RecipientRequestSchema)
            .array()
            .describe(
              'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
            ),
        }).describe('A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.'),
      )
        .array()
        .describe('A nested list of subscriptions.'),
    }),
  )
  .output(BulkOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UsersUserIdPreferenceCenterSignedUrl = os
  .route({
    method: 'POST',
    path: '/v1/users/{user_id}/preference_center/signed_url',
    tags: ['Users', 'Preference center'],
    summary: 'Create preference center signed URL',
    description:
      'Generates a signed preference center URL and token for the given user in the current environment.',
  })
  .input(type({ user_id: type('string') }))
  .output(PreferenceCenterSignedUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
