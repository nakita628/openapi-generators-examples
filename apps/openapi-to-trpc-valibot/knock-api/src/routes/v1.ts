import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ObjectsCollectionId: t.procedure
    .input(v.object({ collection: v.string(), id: v.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionId: t.procedure
    .input(
      v.object({
        collection: v.string(),
        id: v.string(),
        channel_data: v.optional(InlineChannelDataRequestSchema),
        locale: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The locale of the object. Used for [message localization](/concepts/translations).',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('An optional name for the object.')),
        ),
        preferences: v.optional(InlinePreferenceSetRequestSchema),
        timezone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            ),
          ),
        ),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionId: t.procedure
    .input(v.object({ collection: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesInteracted: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the channel.'),
        ),
        guide_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the guide.'),
        ),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
        metadata: v.optional(v.pipe(v.any(), v.description('Metadata about the interaction.'))),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsCensusCustomDestination: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the RPC request.')),
        jsonrpc: v.pipe(v.string(), v.description('The JSON-RPC version.')),
        method: v.pipe(v.string(), v.description('The method name to execute.')),
        params: v.optional(v.pipe(v.any(), v.description('The parameters for the method.'))),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The request ID.')),
          result: v.pipe(v.any(), v.description('The result of the RPC call.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSubscriptions: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        include: v.optional(v.array(v.literal('preferences'))),
        'objects[]': v.optional(v.array(RecipientReferenceSchema)),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyCancel: t.procedure
    .input(
      v.object({
        key: v.string(),
        cancellation_key: v.pipe(
          v.string(),
          v.description(
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
          ),
        ),
        recipients: v.optional(
          v.pipe(
            v.nullable(v.array(RecipientReferenceSchema)),
            v.description(
              'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the channel.'),
        ),
        guide_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the guide.'),
        ),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
        is_final: v.optional(v.pipe(v.boolean(), v.description('Whether the guide is final.'))),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
        unthrottled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
            ),
          ),
        ),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdChannelTypes: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdCategories: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Messages: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          tenant: v.string(),
          channel_id: v.string(),
          status: v.array(
            v.picklist([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          ),
          engagement_status: v.array(
            v.picklist([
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
          message_ids: v.array(v.string()),
          workflow_categories: v.array(v.string()),
          source: v.string(),
          workflow_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          workflow_recipient_run_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          trigger_data: v.string(),
          'inserted_at.gt': v.string(),
          'inserted_at.gte': v.string(),
          'inserted_at.lt': v.string(),
          'inserted_at.lte': v.string(),
        }),
      ),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdChannelTypesType: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdChannels: t.procedure
    .input(
      v.object({
        channel_id: v.string(),
        ms_teams_tenant_object: v.string(),
        team_id: v.string(),
        'query_options.$filter': v.optional(v.string()),
        'query_options.$select': v.optional(v.string()),
      }),
    )
    .output(ChannelsForMsTeamsProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdInteracted: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        metadata: v.optional(
          v.pipe(
            v.any(),
            v.description('Metadata about the interaction.'),
            v.metadata({ examples: [{ key: 'value' }] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdEvents: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListMessageEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdMessages: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        tenant: v.optional(v.string()),
        channel_id: v.optional(v.string()),
        status: v.optional(
          v.array(
            v.picklist([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          ),
        ),
        engagement_status: v.optional(
          v.array(
            v.picklist([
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
        ),
        message_ids: v.optional(v.array(v.string())),
        workflow_categories: v.optional(v.array(v.string())),
        source: v.optional(v.string()),
        workflow_run_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        workflow_recipient_run_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        trigger_data: v.optional(v.string()),
        'inserted_at.gt': v.optional(v.string()),
        'inserted_at.gte': v.optional(v.string()),
        'inserted_at.lt': v.optional(v.string()),
        'inserted_at.lte': v.optional(v.string()),
        user_id: v.string(),
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersSlackChannelIdRevokeAccess: t.procedure
    .input(v.object({ channel_id: v.string(), access_token_object: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            ok: v.pipe(v.string(), v.description('OK response.'), v.metadata({ examples: ['ok'] })),
          }),
        ),
        v.description('A response indicating the operation was successful.'),
        v.metadata({ examples: [{ ok: 'ok' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkDelete: t.procedure
    .input(
      v.object({
        collection: v.string(),
        object_ids: v.pipe(v.array(v.string()), v.description('List of object IDs to delete.')),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdWorkflows: t.procedure.output(PreferenceSetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersUserIdGuidesChannelId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tenant: v.optional(v.string()),
        data: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(GuidesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSchedules: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        workflow: v.optional(v.string()),
        tenant: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategoriesKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdContent: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(MessageContentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdAuthCheck: t.procedure
    .input(v.object({ channel_id: v.string(), ms_teams_tenant_object: v.string() }))
    .output(MsTeamsAuthCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersMsTeamsChannelIdRevokeAccess: t.procedure
    .input(v.object({ channel_id: v.string(), ms_teams_tenant_object: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            ok: v.pipe(v.string(), v.description('OK response.'), v.metadata({ examples: ['ok'] })),
          }),
        ),
        v.description('A response indicating the operation was successful.'),
        v.metadata({ examples: [{ ok: 'ok' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsIdSettings: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserInAppFeedSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesEngagementsReset: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferences: t.procedure
    .input(v.object({ object_id: v.string(), collection: v.string() }))
    .output(
      v.pipe(
        v.array(PreferenceSetSchema),
        v.description('A list of preference sets for the object'),
        v.metadata({
          examples: [
            [
              {
                categories: {
                  marketing: false,
                  transactional: { channel_types: { email: false } },
                },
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdActivities: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        trigger_data: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tenants: t.procedure
    .input(
      v.partial(
        v.object({
          tenant_id: v.string(),
          name: v.string(),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(ListTenantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflows: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionIdMessages: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        tenant: v.optional(v.string()),
        channel_id: v.optional(v.string()),
        status: v.optional(
          v.array(
            v.picklist([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          ),
        ),
        engagement_status: v.optional(
          v.array(
            v.picklist([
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
        ),
        message_ids: v.optional(v.array(v.string())),
        workflow_categories: v.optional(v.array(v.string())),
        source: v.optional(v.string()),
        workflow_run_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        workflow_recipient_run_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        trigger_data: v.optional(v.string()),
        'inserted_at.gt': v.optional(v.string()),
        'inserted_at.gte': v.optional(v.string()),
        'inserted_at.lt': v.optional(v.string()),
        'inserted_at.lte': v.optional(v.string()),
        collection: v.string(),
        id: v.string(),
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Notify: t.procedure
    .input(NotifyRequestSchema)
    .output(NotifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchArchived: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(v.picklist(['unread', 'read', 'unseen', 'seen', 'all'])),
        source: v.optional(v.string()),
        tenant: v.optional(v.string()),
        has_tenant: v.optional(v.boolean()),
        workflow_categories: v.optional(v.array(v.string())),
        archived: v.optional(v.picklist(['exclude', 'include', 'only'])),
        trigger_data: v.optional(v.string()),
        locale: v.optional(v.string()),
        exclude: v.optional(v.string()),
        mode: v.optional(v.picklist(['compact', 'rich']), 'rich'),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        'inserted_at.gt': v.optional(v.string()),
        'inserted_at.gte': v.optional(v.string()),
        'inserted_at.lt': v.optional(v.string()),
        'inserted_at.lte': v.optional(v.string()),
      }),
    )
    .output(UserInAppFeedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnarchived: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdTeams: t.procedure
    .input(
      v.object({
        channel_id: v.string(),
        ms_teams_tenant_object: v.string(),
        'query_options.$filter': v.optional(v.string()),
        'query_options.$select': v.optional(v.string()),
        'query_options.$top': v.optional(v.pipe(v.number(), v.integer())),
        'query_options.$skiptoken': v.optional(v.string()),
      }),
    )
    .output(TeamsForMsTeamsProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdMerge: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        from_user_id: v.pipe(v.string(), v.description('The user ID to merge from.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsDelete: t.procedure
    .input(
      v.object({
        collection: v.string(),
        subscriptions: v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
                recipients: v.pipe(
                  v.array(RecipientReferenceSchema),
                  v.description(
                    'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
                  ),
                ),
              }),
              v.description(
                'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
              ),
            ),
          ),
          v.description('A nested list of subscriptions.'),
        ),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategories: t.procedure.output(PreferenceSetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectsCollection: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        collection: v.string(),
        include: v.optional(v.array(v.literal('preferences'))),
      }),
    )
    .output(ListObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.array(v.literal('preferences')),
          order: v.picklist(['asc', 'desc']),
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRunsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(WorkflowRecipientRunDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdSeen: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdSeen: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersSlackChannelIdAuthCheck: t.procedure
    .input(v.object({ channel_id: v.string(), access_token_object: v.string() }))
    .output(SlackAuthCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkDelete: t.procedure
    .input(BulkDeleteUsersRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotifyCancel: t.procedure.input(CancelRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesType: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypes: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkIdentify: t.procedure
    .input(BulkIdentifyUsersRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkSet: t.procedure
    .input(BulkSetTenantsRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudiencesKeyMembers: t.procedure
    .input(v.object({ key: v.string() }))
    .output(ListAudienceMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudiencesKeyMembers: t.procedure
    .input(
      v.object({
        key: v.string(),
        create_audience: v.optional(v.boolean()),
        members: v.pipe(
          v.array(AudienceMemberRequestSchema),
          v.description(
            'A list of audience members to add. You can add up to 1,000 members per request.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesKeyMembers: t.procedure
    .input(
      v.object({
        key: v.string(),
        members: v.pipe(
          v.array(AudienceMemberRequestSchema),
          v.description(
            'A list of audience members to remove. You can remove up to 1,000 members per request.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdArchived: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdArchived: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyTrigger: t.procedure
    .input(
      v.object({
        key: v.string(),
        actor: v.optional(
          v.pipe(
            v.union([RecipientRequestSchema, v.nullable(v.any())]),
            v.description(
              'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
            ),
          ),
        ),
        cancellation_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
            ),
          ),
        ),
        recipients: v.pipe(
          v.array(RecipientRequestSchema),
          v.description(
            'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  sandbox_mode: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
                    ),
                  ),
                  skip_delay: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Optional settings that control how this workflow trigger is executed.'),
          ),
        ),
        tenant: v.optional(
          v.pipe(
            v.union([InlineTenantRequestSchema, v.nullable(v.any())]),
            v.description(
              'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
            ),
          ),
        ),
      }),
    )
    .output(TriggerWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdArchived: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the channel.'),
        ),
        guide_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the guide.'),
        ),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
        is_final: v.optional(v.pipe(v.boolean(), v.description('Whether the guide is final.'))),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
        unthrottled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
            ),
          ),
        ),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkDelete: t.procedure
    .input(v.object({ tenant_ids: v.array(v.string()) }))
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnread: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserId: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        avatar: v.optional(
          v.pipe(v.nullable(v.string()), v.description('A URL for the avatar of the user.')),
        ),
        channel_data: v.optional(
          v.pipe(
            v.nullable(InlineChannelDataRequestSchema),
            v.description(
              "Channel-specific information that's needed to deliver a notification to an end provider.",
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The creation date of the user from your system.'),
          ),
        ),
        email: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The primary email address for the user.')),
        ),
        locale: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The locale of the user. Used for [message localization](/concepts/translations).',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Display name of the user.')),
        ),
        phone_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
            ),
          ),
        ),
        preferences: v.optional(
          v.pipe(
            v.nullable(InlinePreferenceSetRequestSchema),
            v.description('A set of preferences for the user.'),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            ),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserId: t.procedure.input(v.object({ user_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1MessagesBatchInteracted: t.procedure
    .input(BatchMessagesInteractedRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TenantsId: t.procedure
    .input(v.object({ id: v.string(), resolve_full_preference_settings: v.optional(v.boolean()) }))
    .output(TenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TenantsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        resolve_full_preference_settings: v.optional(v.boolean()),
        channel_data: v.optional(
          v.pipe(
            v.union([v.nullable(v.any()), InlineChannelDataRequestSchema]),
            v.description('The channel data for the tenant.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('An optional name for the tenant.')),
        ),
        settings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                branding: v.pipe(
                  v.partial(
                    v.object({
                      icon_url: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                        ),
                      ),
                      logo_url: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                        ),
                      ),
                      primary_color: v.pipe(
                        v.nullable(v.string()),
                        v.description('The primary color for the tenant, provided as a hex value.'),
                      ),
                      primary_color_contrast: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The primary color contrast for the tenant, provided as a hex value.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The branding for the tenant.'),
                ),
                preference_set: v.pipe(
                  v.union([v.nullable(v.any()), PreferenceSetRequestSchema]),
                  v.description(
                    'The preference set for the tenant. Used to override the default preference set.',
                  ),
                ),
              }),
            ),
            v.description('The settings for the tenant. Includes branding and preference set.'),
          ),
        ),
      }),
    )
    .output(SetTenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TenantsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1UsersUserIdGuidesMessagesSeen: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the channel.'),
        ),
        content: v.pipe(v.any(), v.description('The content of the guide.')),
        data: v.optional(v.pipe(v.any(), v.description('The data of the guide.'))),
        guide_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the guide.'),
        ),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnseen: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      v.object({
        mode: v.optional(v.picklist(['recipient', 'object']), 'object'),
        include: v.optional(v.array(v.literal('preferences'))),
        'recipients[]': v.optional(v.array(RecipientReferenceSchema)),
        'objects[]': v.optional(v.array(ObjectReferenceSchema)),
        object_id: v.string(),
        collection: v.string(),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        properties: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description('The custom properties associated with the subscription relationship.'),
          ),
        ),
        recipients: v.pipe(
          v.array(RecipientRequestSchema),
          v.description(
            'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          ),
        ),
      }),
    )
    .output(SubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        recipients: v.pipe(
          v.array(RecipientReferenceSchema),
          v.description(
            'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          ),
        ),
      }),
    )
    .output(SubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdRead: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdRead: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferenceCenterConfig: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(PreferenceCenterConfigWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ChannelDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        data: v.pipe(
          v.union([
            PushChannelDataTokensOnlySchema,
            PushChannelDataDevicesOnlySchema,
            AWSSNSPushChannelDataTargetARNsOnlySchema,
            AWSSNSPushChannelDataDevicesOnlySchema,
            OneSignalChannelDataPlayerIdsOnlySchema,
            SlackChannelDataSchema,
            MsTeamsChannelDataSchema,
            DiscordChannelDataSchema,
          ]),
          v.description('Channel data for a given channel type.'),
        ),
      }),
    )
    .output(ChannelDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdWorkflowsKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Schedules: t.procedure
    .input(
      v.object({
        workflow: v.string(),
        'recipients[]': v.optional(
          v.pipe(
            v.array(RecipientReferenceSchema),
            v.description('A list of recipient references to filter by.'),
          ),
        ),
        tenant: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Schedules: t.procedure
    .input(UpdateSchedulesRequestSchema)
    .output(SchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Schedules: t.procedure
    .input(CreateSchedulesRequestSchema)
    .output(SchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Schedules: t.procedure
    .input(DeleteSchedulesRequestSchema)
    .output(SchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    )
    .output(PreferenceSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
        __persistence_strategy__: v.optional(
          v.pipe(
            v.picklist(['merge', 'replace']),
            v.description(
              "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
                v.description(
                  'An object where the key is the category and the values are the preference settings for that category.',
                ),
                v.metadata({
                  examples: [
                    { marketing: { channel_types: { email: false } }, transactional: true },
                  ],
                }),
              ),
              v.nullable(v.any()),
            ]),
            v.description(
              'An object where the key is the category and the values are the preference settings for that category.',
            ),
          ),
        ),
        channel_types: v.optional(
          v.pipe(
            v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
            v.description(
              'An object where the key is the channel type and the values are the preference settings for that channel type.',
            ),
          ),
        ),
        channels: v.optional(
          v.pipe(
            v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
            v.description(
              'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
            ),
          ),
        ),
        commercial_subscribed: v.optional(
          v.pipe(
            v.union([
              v.boolean(),
              PreferenceSetCommercialSubscribedSettingSchema,
              v.nullable(v.any()),
            ]),
            v.description(
              'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
            ),
          ),
        ),
        workflows: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
                v.description(
                  'An object where the key is the workflow key and the values are the preference settings for that workflow.',
                ),
                v.metadata({
                  examples: [
                    {
                      'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                      'welcome-sequence': true,
                    },
                  ],
                }),
              ),
              v.nullable(v.any()),
            ]),
            v.description(
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            ),
          ),
        ),
      }),
    )
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdSeen: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the channel.'),
        ),
        content: v.pipe(v.any(), v.description('The content of the guide.')),
        data: v.optional(v.pipe(v.any(), v.description('The data of the guide.'))),
        guide_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the guide.'),
        ),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSet: t.procedure
    .input(
      v.object({
        collection: v.string(),
        objects: v.pipe(v.array(BulkSetObjectRequestSchema), v.description('A list of objects.')),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsHightouchEmbeddedDestination: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the RPC request.')),
        jsonrpc: v.pipe(v.string(), v.description('The JSON-RPC version.')),
        method: v.pipe(v.string(), v.description('The method name to execute.')),
        params: v.optional(v.pipe(v.any(), v.description('The parameters for the method.'))),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The request ID.')),
          result: v.pipe(v.any(), v.description('The result of the RPC call.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnseen: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionIdSchedules: t.procedure
    .input(
      v.object({
        id: v.string(),
        collection: v.string(),
        tenant: v.optional(v.string()),
        workflow: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulesBulkCreate: t.procedure
    .input(BulkCreateSchedulesRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ChannelDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        data: v.pipe(
          v.union([
            PushChannelDataTokensOnlySchema,
            PushChannelDataDevicesOnlySchema,
            AWSSNSPushChannelDataTargetARNsOnlySchema,
            AWSSNSPushChannelDataDevicesOnlySchema,
            OneSignalChannelDataPlayerIdsOnlySchema,
            SlackChannelDataSchema,
            MsTeamsChannelDataSchema,
            DiscordChannelDataSchema,
          ]),
          v.description('Channel data for a given channel type.'),
        ),
      }),
    )
    .output(ChannelDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        collection: v.string(),
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnread: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersSlackChannelIdChannels: t.procedure
    .input(
      v.object({
        channel_id: v.string(),
        access_token_object: v.string(),
        'query_options.cursor': v.optional(v.string()),
        'query_options.limit': v.optional(v.pipe(v.number(), v.integer())),
        'query_options.exclude_archived': v.optional(v.boolean()),
        'query_options.types': v.optional(v.string()),
        'query_options.team_id': v.optional(v.string()),
      }),
    )
    .output(ChannelsForSlackProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRuns: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          workflow: v.string(),
          status: v.array(
            v.picklist(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited']),
          ),
          tenant: v.string(),
          has_errors: v.boolean(),
          recipient: RecipientReferenceSchema,
          starting_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ending_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(ListWorkflowRecipientRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchSeen: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkPreferences: t.procedure
    .input(BulkSetUserPreferencesRequestSchema)
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchRead: t.procedure
    .input(BatchMessagesStatusRequestSchema)
    .output(
      v.pipe(
        v.array(
          v.pipe(
            MessageSchema,
            v.metadata({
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
          ),
        ),
        v.description('The list of messages that were updated.'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesBatchContent: t.procedure
    .input(v.object({ message_ids: v.array(v.string()) }))
    .output(
      v.pipe(
        v.array(MessageContentsSchema),
        v.description('A list of `MessageContents`'),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdDeliveryLogs: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListMessageDeliveryLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdInteracted: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the channel.'),
        ),
        guide_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique identifier for the guide.'),
        ),
        guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
        guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
        metadata: v.optional(v.pipe(v.any(), v.description('Metadata about the interaction.'))),
        tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageId: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChannelsChannelIdMessagesBulkAction: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        action: v.picklist([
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
        archived: v.optional(
          v.pipe(
            v.picklist(['exclude', 'include', 'only']),
            v.description('Limits the results to messages with the given archived status.'),
          ),
        ),
        delivery_status: v.optional(
          v.pipe(
            v.picklist([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
            v.description('Limits the results to messages with the given delivery status.'),
          ),
        ),
        engagement_status: v.optional(
          v.pipe(
            v.picklist([
              'seen',
              'unseen',
              'read',
              'unread',
              'archived',
              'unarchived',
              'link_clicked',
              'interacted',
            ]),
            v.description('Limits the results to messages with the given engagement status.'),
          ),
        ),
        has_tenant: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Limits the results to messages that have a tenant or not.'),
          ),
        ),
        newer_than: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Limits the results to messages inserted after the given date.'),
          ),
        ),
        older_than: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Limits the results to messages inserted before the given date.'),
          ),
        ),
        recipient_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Limits the results to messages with the given recipient IDs.'),
          ),
        ),
        tenants: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Limits the results to messages with the given tenant IDs.'),
          ),
        ),
        trigger_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
            ),
          ),
        ),
        workflows: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Limits the results to messages with the given workflow keys.'),
          ),
        ),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnarchived: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkOperationsId: t.procedure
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
    .output(BulkOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferences: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(
      v.pipe(
        v.array(PreferenceSetSchema),
        v.description('A list of preference sets for the user.'),
        v.metadata({
          examples: [
            [
              {
                categories: {
                  marketing: false,
                  transactional: { channel_types: { email: false } },
                },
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferencesId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
        tenant: v.optional(v.string()),
      }),
    )
    .output(PreferenceSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
        __persistence_strategy__: v.optional(
          v.pipe(
            v.picklist(['merge', 'replace']),
            v.description(
              "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
                v.description(
                  'An object where the key is the category and the values are the preference settings for that category.',
                ),
                v.metadata({
                  examples: [
                    { marketing: { channel_types: { email: false } }, transactional: true },
                  ],
                }),
              ),
              v.nullable(v.any()),
            ]),
            v.description(
              'An object where the key is the category and the values are the preference settings for that category.',
            ),
          ),
        ),
        channel_types: v.optional(
          v.pipe(
            v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
            v.description(
              'An object where the key is the channel type and the values are the preference settings for that channel type.',
            ),
          ),
        ),
        channels: v.optional(
          v.pipe(
            v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
            v.description(
              'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
            ),
          ),
        ),
        commercial_subscribed: v.optional(
          v.pipe(
            v.union([
              v.boolean(),
              PreferenceSetCommercialSubscribedSettingSchema,
              v.nullable(v.any()),
            ]),
            v.description(
              'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
            ),
          ),
        ),
        workflows: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
                v.description(
                  'An object where the key is the workflow key and the values are the preference settings for that workflow.',
                ),
                v.metadata({
                  examples: [
                    {
                      'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                      'welcome-sequence': true,
                    },
                  ],
                }),
              ),
              v.nullable(v.any()),
            ]),
            v.description(
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            ),
          ),
        ),
      }),
    )
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdPreferencesId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsAdd: t.procedure
    .input(
      v.object({
        collection: v.string(),
        subscriptions: v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
                properties: v.optional(
                  v.pipe(
                    v.nullable(v.any()),
                    v.description(
                      'The custom properties associated with the subscription relationship.',
                    ),
                  ),
                ),
                recipients: v.pipe(
                  v.array(RecipientRequestSchema),
                  v.description(
                    'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
                  ),
                ),
              }),
              v.description(
                'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
              ),
            ),
          ),
          v.description('A nested list of subscriptions.'),
        ),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdPreferenceCenterSignedUrl: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(PreferenceCenterSignedUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
