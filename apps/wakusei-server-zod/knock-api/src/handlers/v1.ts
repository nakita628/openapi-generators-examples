import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ collection: z.string(), id: z.string() }))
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
    z.object({
      collection: z.string(),
      id: z.string(),
      channel_data: InlineChannelDataRequestSchema.exactOptional(),
      locale: z
        .string()
        .nullable()
        .meta({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'An optional name for the object.' })
        .exactOptional(),
      preferences: InlinePreferenceSetRequestSchema.exactOptional(),
      timezone: z
        .string()
        .nullable()
        .meta({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        })
        .exactOptional(),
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
  .input(z.object({ collection: z.string(), id: z.string() }))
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
      guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
      metadata: z.any().meta({ description: 'Metadata about the interaction.' }).exactOptional(),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
    z.object({
      id: z.string().meta({ description: 'The unique identifier for the RPC request.' }),
      jsonrpc: z.string().meta({ description: 'The JSON-RPC version.' }),
      method: z.string().meta({ description: 'The method name to execute.' }),
      params: z.any().meta({ description: 'The parameters for the method.' }).exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'The request ID.' }).exactOptional(),
      result: z.any().meta({ description: 'The result of the RPC call.' }).exactOptional(),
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
    z.object({
      user_id: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('preferences')),
        )
        .exactOptional(),
      'objects[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RecipientReferenceSchema),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      key: z.string(),
      cancellation_key: z
        .string()
        .meta({
          description:
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        }),
      recipients: z
        .array(RecipientReferenceSchema)
        .nullable()
        .meta({
          description:
            'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
        })
        .exactOptional(),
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
      guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
      is_final: z.boolean().meta({ description: 'Whether the guide is final.' }).exactOptional(),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
      unthrottled: z
        .boolean()
        .meta({
          description:
            "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
        })
        .exactOptional(),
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
    z.object({
      user_id: z.string(),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
    z.object({
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      tenant: z.string().exactOptional(),
      channel_id: z.string().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          ),
        )
        .exactOptional(),
      engagement_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'seen',
              'unseen',
              'read',
              'unread',
              'archived',
              'unarchived',
              'link_clicked',
              'interacted',
            ]),
          ),
        )
        .exactOptional(),
      message_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      workflow_categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      workflow_run_id: z.uuid().exactOptional(),
      workflow_recipient_run_id: z.uuid().exactOptional(),
      trigger_data: z.string().exactOptional(),
      'inserted_at.gt': z.string().exactOptional(),
      'inserted_at.gte': z.string().exactOptional(),
      'inserted_at.lt': z.string().exactOptional(),
      'inserted_at.lte': z.string().exactOptional(),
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
    z.object({
      channel_id: z.string(),
      ms_teams_tenant_object: z.string(),
      team_id: z.string(),
      'query_options.$filter': z.string().exactOptional(),
      'query_options.$select': z.string().exactOptional(),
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
    z.object({
      message_id: z.string(),
      metadata: z
        .any()
        .meta({ description: 'Metadata about the interaction.', examples: [{ key: 'value' }] })
        .exactOptional(),
    }),
  )
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen', 'interacted'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: '2025-01-01T00:03:00Z',
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
    z.object({
      message_id: z.string(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      user_id: z.string(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      tenant: z.string().exactOptional(),
      channel_id: z.string().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          ),
        )
        .exactOptional(),
      engagement_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'seen',
              'unseen',
              'read',
              'unread',
              'archived',
              'unarchived',
              'link_clicked',
              'interacted',
            ]),
          ),
        )
        .exactOptional(),
      message_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      workflow_categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      workflow_run_id: z.uuid().exactOptional(),
      workflow_recipient_run_id: z.uuid().exactOptional(),
      trigger_data: z.string().exactOptional(),
      'inserted_at.gt': z.string().exactOptional(),
      'inserted_at.gte': z.string().exactOptional(),
      'inserted_at.lt': z.string().exactOptional(),
      'inserted_at.lte': z.string().exactOptional(),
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
  .input(z.object({ channel_id: z.string(), access_token_object: z.string() }))
  .output(
    z
      .object({
        ok: z
          .string()
          .meta({ description: 'OK response.', examples: ['ok'] })
          .exactOptional(),
      })
      .meta({
        description: 'A response indicating the operation was successful.',
        examples: [{ ok: 'ok' }],
      }),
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
    z.object({
      collection: z.string(),
      object_ids: z.array(z.string()).meta({ description: 'List of object IDs to delete.' }),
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid(),
      tenant: z.string().exactOptional(),
      data: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
    z.object({
      user_id: z.string(),
      workflow: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ message_id: z.string() }))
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
  .input(z.object({ channel_id: z.string(), ms_teams_tenant_object: z.string() }))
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
  .input(z.object({ channel_id: z.string(), ms_teams_tenant_object: z.string() }))
  .output(
    z
      .object({
        ok: z
          .string()
          .meta({ description: 'OK response.', examples: ['ok'] })
          .exactOptional(),
      })
      .meta({
        description: 'A response indicating the operation was successful.',
        examples: [{ ok: 'ok' }],
      }),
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
  .input(z.object({ user_id: z.string(), id: z.uuid() }))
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
    z.object({
      user_id: z.string(),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
  .input(z.object({ object_id: z.string(), collection: z.string() }))
  .output(
    z
      .array(PreferenceSetSchema)
      .meta({
        description: 'A list of preference sets for the object',
        examples: [
          [
            {
              categories: { marketing: false, transactional: { channel_types: { email: false } } },
              channel_types: {
                email: true,
                push: false,
                sms: {
                  conditions: [
                    { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
                  ],
                },
              },
              commercial_subscribed: true,
              id: 'default',
              workflows: null,
            },
          ],
        ],
      }),
  )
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
    z.object({
      message_id: z.string(),
      trigger_data: z.string().exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      tenant_id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      collection: z.string(),
      id: z.string(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      tenant: z.string().exactOptional(),
      channel_id: z.string().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          ),
        )
        .exactOptional(),
      engagement_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'seen',
              'unseen',
              'read',
              'unread',
              'archived',
              'unarchived',
              'link_clicked',
              'interacted',
            ]),
          ),
        )
        .exactOptional(),
      message_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      workflow_categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      workflow_run_id: z.uuid().exactOptional(),
      workflow_recipient_run_id: z.uuid().exactOptional(),
      trigger_data: z.string().exactOptional(),
      'inserted_at.gt': z.string().exactOptional(),
      'inserted_at.gte': z.string().exactOptional(),
      'inserted_at.lt': z.string().exactOptional(),
      'inserted_at.lte': z.string().exactOptional(),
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: '2025-01-01T00:04:00Z',
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen', 'archived'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: '2025-01-01T00:04:00Z',
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen', 'archived'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
    z.object({
      user_id: z.string(),
      id: z.uuid(),
      status: z.enum(['unread', 'read', 'unseen', 'seen', 'all']).exactOptional(),
      source: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      has_tenant: z.stringbool().exactOptional(),
      workflow_categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      archived: z.enum(['exclude', 'include', 'only']).exactOptional(),
      trigger_data: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      mode: z.enum(['compact', 'rich']).default('rich').exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'inserted_at.gt': z.string().exactOptional(),
      'inserted_at.gte': z.string().exactOptional(),
      'inserted_at.lt': z.string().exactOptional(),
      'inserted_at.lte': z.string().exactOptional(),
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
    z.object({
      channel_id: z.string(),
      ms_teams_tenant_object: z.string(),
      'query_options.$filter': z.string().exactOptional(),
      'query_options.$select': z.string().exactOptional(),
      'query_options.$top': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'query_options.$skiptoken': z.string().exactOptional(),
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
    z.object({
      user_id: z.string(),
      from_user_id: z.string().meta({ description: 'The user ID to merge from.' }),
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
    z.object({
      collection: z.string(),
      subscriptions: z
        .array(
          z
            .object({
              id: z.string().meta({ description: 'Unique identifier for the object.' }),
              recipients: z
                .array(RecipientReferenceSchema)
                .meta({
                  description:
                    'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
                }),
            })
            .meta({
              description:
                'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
            }),
        )
        .meta({ description: 'A nested list of subscriptions.' }),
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
    z.object({
      collection: z.string(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('preferences')),
        )
        .exactOptional(),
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
    z.object({
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('preferences')),
        )
        .exactOptional(),
      order: z.enum(['asc', 'desc']).exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: [],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: null,
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProvidersSlackChannelIdAuthCheck = os
  .route({
    method: 'GET',
    path: '/v1/providers/slack/{channel_id}/auth_check',
    tags: ['Providers', 'Slack'],
    summary: 'Check auth',
    description: 'Check if a Slack channel is authenticated.',
  })
  .input(z.object({ channel_id: z.string(), access_token_object: z.string() }))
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
  .input(z.object({ key: z.string() }))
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
    z.object({
      key: z.string(),
      create_audience: z.stringbool().exactOptional(),
      members: z
        .array(AudienceMemberRequestSchema)
        .meta({
          description:
            'A list of audience members to add. You can add up to 1,000 members per request.',
        }),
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
    z.object({
      key: z.string(),
      members: z
        .array(AudienceMemberRequestSchema)
        .meta({
          description:
            'A list of audience members to remove. You can remove up to 1,000 members per request.',
        }),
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: '2025-01-01T00:04:00Z',
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen', 'archived'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
    z.object({
      key: z.string(),
      actor: z
        .union([RecipientRequestSchema, z.any().nullable()])
        .meta({
          description:
            'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        })
        .exactOptional(),
      cancellation_key: z
        .string()
        .nullable()
        .meta({
          description:
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        })
        .exactOptional(),
      data: z
        .any()
        .nullable()
        .meta({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        })
        .exactOptional(),
      recipients: z
        .array(RecipientRequestSchema)
        .meta({
          description:
            'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
        }),
      settings: z
        .object({
          sandbox_mode: z
            .boolean()
            .nullable()
            .meta({
              description:
                'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
            })
            .exactOptional(),
          skip_delay: z
            .boolean()
            .nullable()
            .meta({
              description:
                'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description: 'Optional settings that control how this workflow trigger is executed.',
        })
        .exactOptional(),
      tenant: z
        .union([InlineTenantRequestSchema, z.any().nullable()])
        .meta({
          description:
            'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        })
        .exactOptional(),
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
      guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
      is_final: z.boolean().meta({ description: 'Whether the guide is final.' }).exactOptional(),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
      unthrottled: z
        .boolean()
        .meta({
          description:
            "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
        })
        .exactOptional(),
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
    z.object({
      tenant_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserId = os
  .route({
    method: 'GET',
    path: '/v1/users/{user_id}',
    tags: ['Users'],
    summary: 'Get user',
    description: 'Retrieve a specific user by their ID.',
  })
  .input(z.object({ user_id: z.string() }))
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
    z.object({
      user_id: z.string(),
      avatar: z
        .string()
        .nullable()
        .meta({ description: 'A URL for the avatar of the user.' })
        .exactOptional(),
      channel_data: InlineChannelDataRequestSchema.nullable()
        .meta({
          description:
            "Channel-specific information that's needed to deliver a notification to an end provider.",
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'The creation date of the user from your system.' })
        .exactOptional(),
      email: z
        .string()
        .nullable()
        .meta({ description: 'The primary email address for the user.' })
        .exactOptional(),
      locale: z
        .string()
        .nullable()
        .meta({
          description:
            'The locale of the user. Used for [message localization](/concepts/translations).',
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'Display name of the user.' })
        .exactOptional(),
      phone_number: z
        .string()
        .nullable()
        .meta({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        })
        .exactOptional(),
      preferences: InlinePreferenceSetRequestSchema.nullable()
        .meta({ description: 'A set of preferences for the user.' })
        .exactOptional(),
      timezone: z
        .string()
        .nullable()
        .meta({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        })
        .exactOptional(),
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
  .input(z.object({ user_id: z.string() }))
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen', 'interacted'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: '2025-01-01T00:03:00Z',
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen', 'interacted'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: '2025-01-01T00:03:00Z',
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
    z.object({ id: z.string(), resolve_full_preference_settings: z.stringbool().exactOptional() }),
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
    z.object({
      id: z.string(),
      resolve_full_preference_settings: z.stringbool().exactOptional(),
      channel_data: z
        .xor([z.any().nullable(), InlineChannelDataRequestSchema])
        .meta({ description: 'The channel data for the tenant.' })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'An optional name for the tenant.' })
        .exactOptional(),
      settings: z
        .object({
          branding: z
            .object({
              icon_url: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                })
                .exactOptional(),
              logo_url: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                })
                .exactOptional(),
              primary_color: z
                .string()
                .nullable()
                .meta({ description: 'The primary color for the tenant, provided as a hex value.' })
                .exactOptional(),
              primary_color_contrast: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The primary color contrast for the tenant, provided as a hex value.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The branding for the tenant.' })
            .exactOptional(),
          preference_set: z
            .xor([z.any().nullable(), PreferenceSetRequestSchema])
            .meta({
              description:
                'The preference set for the tenant. Used to override the default preference set.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the tenant. Includes branding and preference set.' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
      content: z.any().meta({ description: 'The content of the guide.' }),
      data: z.any().meta({ description: 'The data of the guide.' }).exactOptional(),
      guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: [],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: null,
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
    z.object({
      object_id: z.string(),
      collection: z.string(),
      mode: z.enum(['recipient', 'object']).default('object').exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('preferences')),
        )
        .exactOptional(),
      'recipients[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RecipientReferenceSchema),
        )
        .exactOptional(),
      'objects[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ObjectReferenceSchema),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      object_id: z.string(),
      collection: z.string(),
      properties: z
        .any()
        .nullable()
        .meta({
          description: 'The custom properties associated with the subscription relationship.',
        })
        .exactOptional(),
      recipients: z
        .array(RecipientRequestSchema)
        .meta({
          description:
            'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
        }),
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
    z.object({
      object_id: z.string(),
      collection: z.string(),
      recipients: z
        .array(RecipientReferenceSchema)
        .meta({
          description:
            'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
        }),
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen', 'read'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: '2025-01-01T00:02:00Z',
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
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
  .input(z.object({ user_id: z.string() }))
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
  .input(z.object({ user_id: z.string(), channel_id: z.uuid() }))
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid(),
      data: z
        .xor([
          PushChannelDataTokensOnlySchema,
          PushChannelDataDevicesOnlySchema,
          AWSSNSPushChannelDataTargetARNsOnlySchema,
          AWSSNSPushChannelDataDevicesOnlySchema,
          OneSignalChannelDataPlayerIdsOnlySchema,
          SlackChannelDataSchema,
          MsTeamsChannelDataSchema,
          DiscordChannelDataSchema,
        ])
        .meta({ description: 'Channel data for a given channel type.' }),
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
  .input(z.object({ user_id: z.string(), channel_id: z.uuid() }))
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
    z.object({
      workflow: z.string(),
      'recipients[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RecipientReferenceSchema),
        )
        .meta({ description: 'A list of recipient references to filter by.' })
        .exactOptional(),
      tenant: z.string().exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(
    z.object({
      object_id: z.string(),
      collection: z.string(),
      id: z
        .string()
        .default('default')
        .meta({ examples: ['default'] }),
    }),
  )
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
    z.object({
      object_id: z.string(),
      collection: z.string(),
      id: z
        .string()
        .default('default')
        .meta({ examples: ['default'] }),
      __persistence_strategy__: z
        .enum(['merge', 'replace'])
        .meta({
          description:
            "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
        })
        .exactOptional(),
      categories: z
        .union([
          z
            .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
            .meta({
              description:
                'An object where the key is the category and the values are the preference settings for that category.',
              examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
            }),
          z.any().nullable(),
        ])
        .meta({
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        })
        .exactOptional(),
      channel_types: z
        .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
        .meta({
          description:
            'An object where the key is the channel type and the values are the preference settings for that channel type.',
        })
        .exactOptional(),
      channels: z
        .union([PreferenceSetChannelsSchema, z.any().nullable()])
        .meta({
          description:
            'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        })
        .exactOptional(),
      commercial_subscribed: z
        .union([z.boolean(), PreferenceSetCommercialSubscribedSettingSchema, z.any().nullable()])
        .meta({
          description:
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        })
        .exactOptional(),
      workflows: z
        .union([
          z
            .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
            .meta({
              description:
                'An object where the key is the workflow key and the values are the preference settings for that workflow.',
              examples: [
                {
                  'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                  'welcome-sequence': true,
                },
              ],
            }),
          z.any().nullable(),
        ])
        .meta({
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        })
        .exactOptional(),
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
  .input(
    z.object({
      object_id: z.string(),
      collection: z.string(),
      id: z
        .string()
        .default('default')
        .meta({ examples: ['default'] }),
    }),
  )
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
      content: z.any().meta({ description: 'The content of the guide.' }),
      data: z.any().meta({ description: 'The data of the guide.' }).exactOptional(),
      guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
    z.object({
      collection: z.string(),
      objects: z.array(BulkSetObjectRequestSchema).meta({ description: 'A list of objects.' }),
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
    z.object({
      id: z.string().meta({ description: 'The unique identifier for the RPC request.' }),
      jsonrpc: z.string().meta({ description: 'The JSON-RPC version.' }),
      method: z.string().meta({ description: 'The method name to execute.' }),
      params: z.any().meta({ description: 'The parameters for the method.' }).exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'The request ID.' }).exactOptional(),
      result: z.any().meta({ description: 'The result of the RPC call.' }).exactOptional(),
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: [],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: null,
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: [],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: null,
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
    z.object({
      id: z.string(),
      collection: z.string(),
      tenant: z.string().exactOptional(),
      workflow: z.string().exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }))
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
    z.object({
      object_id: z.string(),
      collection: z.string(),
      channel_id: z.uuid(),
      data: z
        .xor([
          PushChannelDataTokensOnlySchema,
          PushChannelDataDevicesOnlySchema,
          AWSSNSPushChannelDataTargetARNsOnlySchema,
          AWSSNSPushChannelDataDevicesOnlySchema,
          OneSignalChannelDataPlayerIdsOnlySchema,
          SlackChannelDataSchema,
          MsTeamsChannelDataSchema,
          DiscordChannelDataSchema,
        ])
        .meta({ description: 'Channel data for a given channel type.' }),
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
  .input(z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }))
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
    z.object({
      channel_id: z.string(),
      access_token_object: z.string(),
      'query_options.cursor': z.string().exactOptional(),
      'query_options.limit': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'query_options.exclude_archived': z.stringbool().exactOptional(),
      'query_options.types': z.string().exactOptional(),
      'query_options.team_id': z.string().exactOptional(),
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
    z.object({
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      workflow: z.string().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited'])),
        )
        .exactOptional(),
      tenant: z.string().exactOptional(),
      has_errors: z.stringbool().exactOptional(),
      recipient: RecipientReferenceSchema.exactOptional(),
      starting_at: z.iso.datetime({ offset: true }).exactOptional(),
      ending_at: z.iso.datetime({ offset: true }).exactOptional(),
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: null,
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
  .output(
    z
      .array(
        MessageSchema.meta({
          examples: [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen', 'read'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: '2025-01-01T00:02:00Z',
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        }),
      )
      .meta({
        description: 'The list of messages that were updated.',
        examples: [
          [
            {
              __typename: 'Message',
              actors: ['user_123'],
              archived_at: null,
              channel_id: '123e4567-e89b-12d3-a456-426614174000',
              clicked_at: null,
              data: { foo: 'bar' },
              engagement_statuses: ['seen', 'read'],
              id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
              inserted_at: '2021-01-01T00:00:00Z',
              interacted_at: null,
              link_clicked_at: null,
              metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
              read_at: '2025-01-01T00:02:00Z',
              recipient: 'user_123',
              scheduled_at: null,
              seen_at: '2025-01-01T00:01:00Z',
              source: {
                __typename: 'NotificationSource',
                categories: ['collaboration'],
                key: 'comment-created',
                version_id: '123e4567-e89b-12d3-a456-426614174000',
              },
              status: 'sent',
              tenant: 'tenant_123',
              updated_at: '2021-01-01T00:00:00Z',
              workflow: 'comment-created',
            },
          ],
        ],
      }),
  )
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
    z.object({
      message_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(
    z
      .array(MessageContentsSchema)
      .meta({
        description: 'A list of `MessageContents`',
        examples: [
          [
            {
              __typename: 'MessageContent',
              data: {
                __typename: 'MessageSmsContent',
                body: 'URGENT: Power failure detected in perimeter fencing. Backup generators failed to engage. Technical team dispatched. Maintain lockdown protocols.',
                to: '+15553982647',
              },
              inserted_at: '1993-06-11T20:30:00Z',
              message_id: '2w3YUpTTOxuDvZFji8OMsKrG176',
            },
          ],
        ],
      }),
  )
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
    z.object({
      message_id: z.string(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      user_id: z.string(),
      channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
      guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
      guide_key: z.string().meta({ description: 'The key of the guide.' }),
      guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
      metadata: z.any().meta({ description: 'Metadata about the interaction.' }).exactOptional(),
      tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
  .input(z.object({ message_id: z.string() }))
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
    z.object({
      channel_id: z.uuid(),
      action: z.enum([
        'seen',
        'unseen',
        'read',
        'unread',
        'archived',
        'unarchived',
        'interacted',
        'archive',
        'unarchive',
        'delete',
      ]),
      archived: z
        .enum(['exclude', 'include', 'only'])
        .meta({ description: 'Limits the results to messages with the given archived status.' })
        .exactOptional(),
      delivery_status: z
        .enum([
          'queued',
          'sent',
          'delivered',
          'delivery_attempted',
          'undelivered',
          'not_sent',
          'bounced',
        ])
        .meta({ description: 'Limits the results to messages with the given delivery status.' })
        .exactOptional(),
      engagement_status: z
        .enum([
          'seen',
          'unseen',
          'read',
          'unread',
          'archived',
          'unarchived',
          'link_clicked',
          'interacted',
        ])
        .meta({ description: 'Limits the results to messages with the given engagement status.' })
        .exactOptional(),
      has_tenant: z
        .boolean()
        .meta({ description: 'Limits the results to messages that have a tenant or not.' })
        .exactOptional(),
      newer_than: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Limits the results to messages inserted after the given date.' })
        .exactOptional(),
      older_than: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Limits the results to messages inserted before the given date.' })
        .exactOptional(),
      recipient_ids: z
        .array(z.string())
        .meta({ description: 'Limits the results to messages with the given recipient IDs.' })
        .exactOptional(),
      tenants: z
        .array(z.string())
        .meta({ description: 'Limits the results to messages with the given tenant IDs.' })
        .exactOptional(),
      trigger_data: z
        .string()
        .meta({
          description:
            'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
        })
        .exactOptional(),
      workflows: z
        .array(z.string())
        .meta({ description: 'Limits the results to messages with the given workflow keys.' })
        .exactOptional(),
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
  .input(z.object({ message_id: z.string() }))
  .output(
    MessageSchema.meta({
      examples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BulkOperationsId = os
  .route({
    method: 'GET',
    path: '/v1/bulk_operations/{id}',
    tags: ['Bulk operations'],
    summary: 'Get bulk operation',
    description: 'Retrieves a bulk operation (if it exists) and displays the current state of it.',
  })
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ user_id: z.string() }))
  .output(
    z
      .array(PreferenceSetSchema)
      .meta({
        description: 'A list of preference sets for the user.',
        examples: [
          [
            {
              categories: { marketing: false, transactional: { channel_types: { email: false } } },
              channel_types: {
                email: true,
                push: false,
                sms: {
                  conditions: [
                    { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
                  ],
                },
              },
              commercial_subscribed: true,
              id: 'default',
              workflows: null,
            },
          ],
        ],
      }),
  )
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
  .input(
    z.object({
      user_id: z.string(),
      id: z
        .string()
        .default('default')
        .meta({ examples: ['default'] }),
      tenant: z.string().exactOptional(),
    }),
  )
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
    z.object({
      user_id: z.string(),
      id: z
        .string()
        .default('default')
        .meta({ examples: ['default'] }),
      __persistence_strategy__: z
        .enum(['merge', 'replace'])
        .meta({
          description:
            "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
        })
        .exactOptional(),
      categories: z
        .union([
          z
            .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
            .meta({
              description:
                'An object where the key is the category and the values are the preference settings for that category.',
              examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
            }),
          z.any().nullable(),
        ])
        .meta({
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        })
        .exactOptional(),
      channel_types: z
        .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
        .meta({
          description:
            'An object where the key is the channel type and the values are the preference settings for that channel type.',
        })
        .exactOptional(),
      channels: z
        .union([PreferenceSetChannelsSchema, z.any().nullable()])
        .meta({
          description:
            'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        })
        .exactOptional(),
      commercial_subscribed: z
        .union([z.boolean(), PreferenceSetCommercialSubscribedSettingSchema, z.any().nullable()])
        .meta({
          description:
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        })
        .exactOptional(),
      workflows: z
        .union([
          z
            .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
            .meta({
              description:
                'An object where the key is the workflow key and the values are the preference settings for that workflow.',
              examples: [
                {
                  'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                  'welcome-sequence': true,
                },
              ],
            }),
          z.any().nullable(),
        ])
        .meta({
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        })
        .exactOptional(),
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
  .input(
    z.object({
      user_id: z.string(),
      id: z
        .string()
        .default('default')
        .meta({ examples: ['default'] }),
    }),
  )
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
    z.object({
      collection: z.string(),
      subscriptions: z
        .array(
          z
            .object({
              id: z.string().meta({ description: 'Unique identifier for the object.' }),
              properties: z
                .any()
                .nullable()
                .meta({
                  description:
                    'The custom properties associated with the subscription relationship.',
                })
                .exactOptional(),
              recipients: z
                .array(RecipientRequestSchema)
                .meta({
                  description:
                    'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
                }),
            })
            .meta({
              description:
                'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
            }),
        )
        .meta({ description: 'A nested list of subscriptions.' }),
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
  .input(z.object({ user_id: z.string() }))
  .output(PreferenceCenterSignedUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
