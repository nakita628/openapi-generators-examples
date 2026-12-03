import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          id: Schema.String,
          channel_data: Schema.optionalKey(InlineChannelDataRequestSchema),
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional name for the object.',
            }),
          ),
          preferences: Schema.optionalKey(InlinePreferenceSetRequestSchema),
          timezone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesInteracted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the channel.',
          }),
          guide_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the guide.',
          }),
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          guide_step_ref: Schema.String.annotate({
            description: 'The step reference of the guide.',
          }),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Metadata about the interaction.' }),
          ),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsCensusCustomDestination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique identifier for the RPC request.' }),
          jsonrpc: Schema.String.annotate({ description: 'The JSON-RPC version.' }),
          method: Schema.String.annotate({ description: 'The method name to execute.' }),
          params: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The parameters for the method.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The request ID.' })),
          result: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The result of the RPC call.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          include: Schema.optionalKey(Schema.Array(Schema.Literal('preferences'))),
          'objects[]': Schema.optionalKey(Schema.Array(RecipientReferenceSchema)),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          cancellation_key: Schema.String.annotate({
            description:
              'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
          }),
          recipients: Schema.optionalKey(
            Schema.NullOr(Schema.Array(RecipientReferenceSchema)).annotate({
              description:
                'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the channel.',
          }),
          guide_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the guide.',
          }),
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          guide_step_ref: Schema.String.annotate({
            description: 'The step reference of the guide.',
          }),
          is_final: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the guide is final.' }),
          ),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
          unthrottled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdChannelTypes: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdCategories: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Messages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tenant: Schema.optionalKey(Schema.String),
          channel_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          engagement_status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          message_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          workflow_categories: Schema.optionalKey(Schema.Array(Schema.String)),
          source: Schema.optionalKey(Schema.String),
          workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trigger_data: Schema.optionalKey(Schema.String),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdChannelTypesType: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          ms_teams_tenant_object: Schema.String,
          team_id: Schema.String,
          'query_options.$filter': Schema.optionalKey(Schema.String),
          'query_options.$select': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelsForMsTeamsProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdInteracted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String,
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Metadata about the interaction.',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMessageEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tenant: Schema.optionalKey(Schema.String),
          channel_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          engagement_status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          message_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          workflow_categories: Schema.optionalKey(Schema.Array(Schema.String)),
          source: Schema.optionalKey(Schema.String),
          workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trigger_data: Schema.optionalKey(Schema.String),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
          user_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersSlackChannelIdRevokeAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.String, access_token_object: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.optionalKey(
            Schema.String.annotate({ description: 'OK response.', jsonSchemaExamples: ['ok'] }),
          ),
        }).annotate({
          description: 'A response indicating the operation was successful.',
          jsonSchemaExamples: [{ ok: 'ok' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          object_ids: Schema.Array(Schema.String).annotate({
            description: 'List of object IDs to delete.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdWorkflows: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdGuidesChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
          tenant: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuidesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          workflow: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKey: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategoriesKey: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageContentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdAuthCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.String, ms_teams_tenant_object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MsTeamsAuthCheckResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersMsTeamsChannelIdRevokeAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.String, ms_teams_tenant_object: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.optionalKey(
            Schema.String.annotate({ description: 'OK response.', jsonSchemaExamples: ['ok'] }),
          ),
        }).annotate({
          description: 'A response indicating the operation was successful.',
          jsonSchemaExamples: [{ ok: 'ok' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserInAppFeedSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesEngagementsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(PreferenceSetSchema).annotate({
          description: 'A list of preference sets for the object',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String,
          trigger_data: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tenants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTenantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflows: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tenant: Schema.optionalKey(Schema.String),
          channel_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          engagement_status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          message_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          workflow_categories: Schema.optionalKey(Schema.Array(Schema.String)),
          source: Schema.optionalKey(Schema.String),
          workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trigger_data: Schema.optionalKey(Schema.String),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
          collection: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Notify: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyRequestSchema))
    .output(Schema.toStandardSchemaV1(NotifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchArchived: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(Schema.Literals(['unread', 'read', 'unseen', 'seen', 'all'])),
          source: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          has_tenant: Schema.optionalKey(Schema.Boolean),
          workflow_categories: Schema.optionalKey(Schema.Array(Schema.String)),
          archived: Schema.optionalKey(Schema.Literals(['exclude', 'include', 'only'])),
          trigger_data: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          mode: Schema.Literals(['compact', 'rich']).pipe(
            Schema.withDecodingDefault(Effect.succeed('rich')),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'inserted_at.gt': Schema.optionalKey(Schema.String),
          'inserted_at.gte': Schema.optionalKey(Schema.String),
          'inserted_at.lt': Schema.optionalKey(Schema.String),
          'inserted_at.lte': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserInAppFeedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnarchived: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          ms_teams_tenant_object: Schema.String,
          'query_options.$filter': Schema.optionalKey(Schema.String),
          'query_options.$select': Schema.optionalKey(Schema.String),
          'query_options.$top': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'query_options.$skiptoken': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamsForMsTeamsProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          from_user_id: Schema.String.annotate({ description: 'The user ID to merge from.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          subscriptions: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
              recipients: Schema.Array(RecipientReferenceSchema).annotate({
                description:
                  'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              }),
            }).annotate({
              description:
                'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
            }),
          ).annotate({ description: 'A nested list of subscriptions.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategories: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          collection: Schema.String,
          include: Schema.optionalKey(Schema.Array(Schema.Literal('preferences'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListObjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.Literal('preferences'))),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRunsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowRecipientRunDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdSeen: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.String, access_token_object: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SlackAuthCheckResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BulkDeleteUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotifyCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesType: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdChannelTypes: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersBulkIdentify: t.procedure
    .input(Schema.toStandardSchemaV1(BulkIdentifyUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkSet: t.procedure
    .input(Schema.toStandardSchemaV1(BulkSetTenantsRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudiencesKeyMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListAudienceMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudiencesKeyMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          create_audience: Schema.optionalKey(Schema.Boolean),
          members: Schema.Array(AudienceMemberRequestSchema).annotate({
            description:
              'A list of audience members to add. You can add up to 1,000 members per request.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesKeyMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          members: Schema.Array(AudienceMemberRequestSchema).annotate({
            description:
              'A list of audience members to remove. You can remove up to 1,000 members per request.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdArchived: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          actor: Schema.optionalKey(
            Schema.Union([RecipientRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
            }),
          ),
          cancellation_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
            }),
          ),
          recipients: Schema.Array(RecipientRequestSchema).annotate({
            description:
              'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
          }),
          settings: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                sandbox_mode: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
                  }),
                ),
                skip_delay: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
                  }),
                ),
              }),
            ).annotate({
              description: 'Optional settings that control how this workflow trigger is executed.',
            }),
          ),
          tenant: Schema.optionalKey(
            Schema.Union([InlineTenantRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdArchived: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the channel.',
          }),
          guide_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the guide.',
          }),
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          guide_step_ref: Schema.String.annotate({
            description: 'The step reference of the guide.',
          }),
          is_final: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the guide is final.' }),
          ),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
          unthrottled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant_ids: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnread: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          avatar: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A URL for the avatar of the user.',
            }),
          ),
          channel_data: Schema.optionalKey(
            Schema.NullOr(InlineChannelDataRequestSchema).annotate({
              description:
                "Channel-specific information that's needed to deliver a notification to an end provider.",
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The creation date of the user from your system.' }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The primary email address for the user.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The locale of the user. Used for [message localization](/concepts/translations).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Display name of the user.' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
            }),
          ),
          preferences: Schema.optionalKey(
            Schema.NullOr(InlinePreferenceSetRequestSchema).annotate({
              description: 'A set of preferences for the user.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchInteracted: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesInteractedRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          resolve_full_preference_settings: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TenantsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          resolve_full_preference_settings: Schema.optionalKey(Schema.Boolean),
          channel_data: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Unknown), InlineChannelDataRequestSchema]).annotate({
              description: 'The channel data for the tenant.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional name for the tenant.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              branding: Schema.optionalKey(
                Schema.Struct({
                  icon_url: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                  ),
                  logo_url: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                  ),
                  primary_color: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The primary color for the tenant, provided as a hex value.',
                    }),
                  ),
                  primary_color_contrast: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The primary color contrast for the tenant, provided as a hex value.',
                    }),
                  ),
                }).annotate({ description: 'The branding for the tenant.' }),
              ),
              preference_set: Schema.optionalKey(
                Schema.Union([Schema.NullOr(Schema.Unknown), PreferenceSetRequestSchema]).annotate({
                  description:
                    'The preference set for the tenant. Used to override the default preference set.',
                }),
              ),
            }).annotate({
              description: 'The settings for the tenant. Includes branding and preference set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetTenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TenantsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesSeen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the channel.',
          }),
          content: Schema.Unknown.annotate({ description: 'The content of the guide.' }),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The data of the guide.' }),
          ),
          guide_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the guide.',
          }),
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          guide_step_ref: Schema.String.annotate({
            description: 'The step reference of the guide.',
          }),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnseen: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['recipient', 'object']).pipe(
            Schema.withDecodingDefault(Effect.succeed('object')),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('preferences'))),
          'recipients[]': Schema.optionalKey(Schema.Array(RecipientReferenceSchema)),
          'objects[]': Schema.optionalKey(Schema.Array(ObjectReferenceSchema)),
          object_id: Schema.String,
          collection: Schema.String,
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          properties: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'The custom properties associated with the subscription relationship.',
            }),
          ),
          recipients: Schema.Array(RecipientRequestSchema).annotate({
            description:
              'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          recipients: Schema.Array(RecipientReferenceSchema).annotate({
            description:
              'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdRead: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PreferenceCenterConfigWithMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
          data: Schema.Union([
            PushChannelDataTokensOnlySchema,
            PushChannelDataDevicesOnlySchema,
            AWSSNSPushChannelDataTargetARNsOnlySchema,
            AWSSNSPushChannelDataDevicesOnlySchema,
            OneSignalChannelDataPlayerIdsOnlySchema,
            SlackChannelDataSchema,
            MsTeamsChannelDataSchema,
            DiscordChannelDataSchema,
          ]).annotate({ description: 'Channel data for a given channel type.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdChannelDataChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdWorkflowsKey: t.procedure
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Schedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow: Schema.String,
          'recipients[]': Schema.optionalKey(
            Schema.Array(RecipientReferenceSchema).annotate({
              description: 'A list of recipient references to filter by.',
            }),
          ),
          tenant: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Schedules: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSchedulesRequestSchema))
    .output(Schema.toStandardSchemaV1(SchedulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Schedules: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSchedulesRequestSchema))
    .output(Schema.toStandardSchemaV1(SchedulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Schedules: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSchedulesRequestSchema))
    .output(Schema.toStandardSchemaV1(SchedulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['default'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['default'],
          }),
          __persistence_strategy__: Schema.optionalKey(
            Schema.Literals(['merge', 'replace']).annotate({
              description:
                "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
            }),
          ),
          categories: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
                description:
                  'An object where the key is the category and the values are the preference settings for that category.',
                jsonSchemaExamples: [
                  { marketing: { channel_types: { email: false } }, transactional: true },
                ],
              }),
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'An object where the key is the category and the values are the preference settings for that category.',
            }),
          ),
          channel_types: Schema.optionalKey(
            Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate(
              {
                description:
                  'An object where the key is the channel type and the values are the preference settings for that channel type.',
              },
            ),
          ),
          channels: Schema.optionalKey(
            Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
            }),
          ),
          commercial_subscribed: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean,
              PreferenceSetCommercialSubscribedSettingSchema,
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
            }),
          ),
          workflows: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
                description:
                  'An object where the key is the workflow key and the values are the preference settings for that workflow.',
                jsonSchemaExamples: [
                  {
                    'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                    'welcome-sequence': true,
                  },
                ],
              }),
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['default'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdSeen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the channel.',
          }),
          content: Schema.Unknown.annotate({ description: 'The content of the guide.' }),
          data: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The data of the guide.' }),
          ),
          guide_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the guide.',
          }),
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          guide_step_ref: Schema.String.annotate({
            description: 'The step reference of the guide.',
          }),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          objects: Schema.Array(BulkSetObjectRequestSchema).annotate({
            description: 'A list of objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsHightouchEmbeddedDestination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique identifier for the RPC request.' }),
          jsonrpc: Schema.String.annotate({ description: 'The JSON-RPC version.' }),
          method: Schema.String.annotate({ description: 'The method name to execute.' }),
          params: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The parameters for the method.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The request ID.' })),
          result: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The result of the RPC call.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnseen: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          collection: Schema.String,
          tenant: Schema.optionalKey(Schema.String),
          workflow: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulesBulkCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BulkCreateSchedulesRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
          data: Schema.Union([
            PushChannelDataTokensOnlySchema,
            PushChannelDataDevicesOnlySchema,
            AWSSNSPushChannelDataTargetARNsOnlySchema,
            AWSSNSPushChannelDataDevicesOnlySchema,
            OneSignalChannelDataPlayerIdsOnlySchema,
            SlackChannelDataSchema,
            MsTeamsChannelDataSchema,
            DiscordChannelDataSchema,
          ]).annotate({ description: 'Channel data for a given channel type.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          collection: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnread: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          access_token_object: Schema.String,
          'query_options.cursor': Schema.optionalKey(Schema.String),
          'query_options.limit': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'query_options.exclude_archived': Schema.optionalKey(Schema.Boolean),
          'query_options.types': Schema.optionalKey(Schema.String),
          'query_options.team_id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelsForSlackProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          workflow: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'queued',
                'processing',
                'paused',
                'completed',
                'cancelled',
                'exited',
              ]),
            ),
          ),
          tenant: Schema.optionalKey(Schema.String),
          has_errors: Schema.optionalKey(Schema.Boolean),
          recipient: Schema.optionalKey(RecipientReferenceSchema),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowRecipientRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchSeen: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(BulkSetUserPreferencesRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchRead: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          MessageSchema.annotate({
            jsonSchemaExamples: [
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
        ).annotate({
          description: 'The list of messages that were updated.',
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_ids: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(MessageContentsSchema).annotate({
          description: 'A list of `MessageContents`',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMessageDeliveryLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdInteracted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channel_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the channel.',
          }),
          guide_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique identifier for the guide.',
          }),
          guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
          guide_step_ref: Schema.String.annotate({
            description: 'The step reference of the guide.',
          }),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Metadata about the interaction.' }),
          ),
          tenant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuideActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChannelsChannelIdMessagesBulkAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String.check(Schema.isUUID()),
          action: Schema.Literals([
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
          archived: Schema.optionalKey(
            Schema.Literals(['exclude', 'include', 'only']).annotate({
              description: 'Limits the results to messages with the given archived status.',
            }),
          ),
          delivery_status: Schema.optionalKey(
            Schema.Literals([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]).annotate({
              description: 'Limits the results to messages with the given delivery status.',
            }),
          ),
          engagement_status: Schema.optionalKey(
            Schema.Literals([
              'seen',
              'unseen',
              'read',
              'unread',
              'archived',
              'unarchived',
              'link_clicked',
              'interacted',
            ]).annotate({
              description: 'Limits the results to messages with the given engagement status.',
            }),
          ),
          has_tenant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Limits the results to messages that have a tenant or not.',
            }),
          ),
          newer_than: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Limits the results to messages inserted after the given date.',
            }),
          ),
          older_than: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Limits the results to messages inserted before the given date.',
            }),
          ),
          recipient_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Limits the results to messages with the given recipient IDs.',
            }),
          ),
          tenants: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Limits the results to messages with the given tenant IDs.',
            }),
          ),
          trigger_data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
            }),
          ),
          workflows: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Limits the results to messages with the given workflow keys.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnarchived: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        MessageSchema.annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferences: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(PreferenceSetSchema).annotate({
          description: 'A list of preference sets for the user.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['default'],
          }),
          tenant: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['default'],
          }),
          __persistence_strategy__: Schema.optionalKey(
            Schema.Literals(['merge', 'replace']).annotate({
              description:
                "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
            }),
          ),
          categories: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
                description:
                  'An object where the key is the category and the values are the preference settings for that category.',
                jsonSchemaExamples: [
                  { marketing: { channel_types: { email: false } }, transactional: true },
                ],
              }),
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'An object where the key is the category and the values are the preference settings for that category.',
            }),
          ),
          channel_types: Schema.optionalKey(
            Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate(
              {
                description:
                  'An object where the key is the channel type and the values are the preference settings for that channel type.',
              },
            ),
          ),
          channels: Schema.optionalKey(
            Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
            }),
          ),
          commercial_subscribed: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean,
              PreferenceSetCommercialSubscribedSettingSchema,
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
            }),
          ),
          workflows: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
                description:
                  'An object where the key is the workflow key and the values are the preference settings for that workflow.',
                jsonSchemaExamples: [
                  {
                    'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                    'welcome-sequence': true,
                  },
                ],
              }),
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreferenceSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
            jsonSchemaExamples: ['default'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          subscriptions: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
              properties: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description:
                    'The custom properties associated with the subscription relationship.',
                }),
              ),
              recipients: Schema.Array(RecipientRequestSchema).annotate({
                description:
                  'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              }),
            }).annotate({
              description:
                'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
            }),
          ).annotate({ description: 'A nested list of subscriptions.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdPreferenceCenterSignedUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PreferenceCenterSignedUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
