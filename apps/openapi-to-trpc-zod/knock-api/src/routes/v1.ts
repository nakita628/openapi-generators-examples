import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ObjectsCollectionId: t.procedure
    .input(z.object({ collection: z.string(), id: z.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionId: t.procedure
    .input(z.object({ collection: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesInteracted: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsCensusCustomDestination: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSubscriptions: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        include: z.array(z.literal('preferences')).exactOptional(),
        'objects[]': z.array(RecipientReferenceSchema).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesArchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdGuidesMessagesArchived: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        guide_key: z.string().meta({ description: 'The key of the guide.' }),
        tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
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
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        tenant: z.string().exactOptional(),
        channel_id: z.string().exactOptional(),
        status: z
          .array(
            z.enum([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          )
          .exactOptional(),
        engagement_status: z
          .array(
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
          )
          .exactOptional(),
        message_ids: z.array(z.string()).exactOptional(),
        workflow_categories: z.array(z.string()).exactOptional(),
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
      z.object({
        channel_id: z.string(),
        ms_teams_tenant_object: z.string(),
        team_id: z.string(),
        'query_options.$filter': z.string().exactOptional(),
        'query_options.$select': z.string().exactOptional(),
      }),
    )
    .output(ChannelsForMsTeamsProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdInteracted: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdEvents: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(ListMessageEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdMessages: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        tenant: z.string().exactOptional(),
        channel_id: z.string().exactOptional(),
        status: z
          .array(
            z.enum([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          )
          .exactOptional(),
        engagement_status: z
          .array(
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
          )
          .exactOptional(),
        message_ids: z.array(z.string()).exactOptional(),
        workflow_categories: z.array(z.string()).exactOptional(),
        source: z.string().exactOptional(),
        workflow_run_id: z.uuid().exactOptional(),
        workflow_recipient_run_id: z.uuid().exactOptional(),
        trigger_data: z.string().exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
        user_id: z.string(),
      }),
    )
    .output(ListMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersSlackChannelIdRevokeAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkDelete: t.procedure
    .input(
      z.object({
        collection: z.string(),
        object_ids: z.array(z.string()).meta({ description: 'List of object IDs to delete.' }),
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
      z.object({
        user_id: z.string(),
        channel_id: z.uuid(),
        tenant: z.string().exactOptional(),
        data: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(GuidesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdSchedules: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        workflow: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .input(z.object({ message_id: z.string() }))
    .output(MessageContentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdAuthCheck: t.procedure
    .input(z.object({ channel_id: z.string(), ms_teams_tenant_object: z.string() }))
    .output(MsTeamsAuthCheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProvidersMsTeamsChannelIdRevokeAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsIdSettings: t.procedure
    .input(z.object({ user_id: z.string(), id: z.uuid() }))
    .output(UserInAppFeedSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesEngagementsReset: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        guide_key: z.string().meta({ description: 'The key of the guide.' }),
        tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
      }),
    )
    .output(GuideActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdPreferences: t.procedure
    .input(z.object({ object_id: z.string(), collection: z.string() }))
    .output(
      z
        .array(PreferenceSetSchema)
        .meta({
          description: 'A list of preference sets for the object',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdActivities: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        trigger_data: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(ListActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tenants: t.procedure
    .input(
      z.object({
        tenant_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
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
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        tenant: z.string().exactOptional(),
        channel_id: z.string().exactOptional(),
        status: z
          .array(
            z.enum([
              'queued',
              'sent',
              'delivered',
              'delivery_attempted',
              'undelivered',
              'not_sent',
              'bounced',
            ]),
          )
          .exactOptional(),
        engagement_status: z
          .array(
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
          )
          .exactOptional(),
        message_ids: z.array(z.string()).exactOptional(),
        workflow_categories: z.array(z.string()).exactOptional(),
        source: z.string().exactOptional(),
        workflow_run_id: z.uuid().exactOptional(),
        workflow_recipient_run_id: z.uuid().exactOptional(),
        trigger_data: z.string().exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
        collection: z.string(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdFeedsId: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        id: z.uuid(),
        status: z.enum(['unread', 'read', 'unseen', 'seen', 'all']).exactOptional(),
        source: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        has_tenant: z.boolean().exactOptional(),
        workflow_categories: z.array(z.string()).exactOptional(),
        archived: z.enum(['exclude', 'include', 'only']).exactOptional(),
        trigger_data: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        mode: z.enum(['compact', 'rich']).default('rich').exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        'inserted_at.gt': z.string().exactOptional(),
        'inserted_at.gte': z.string().exactOptional(),
        'inserted_at.lt': z.string().exactOptional(),
        'inserted_at.lte': z.string().exactOptional(),
      }),
    )
    .output(UserInAppFeedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnarchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersMsTeamsChannelIdTeams: t.procedure
    .input(
      z.object({
        channel_id: z.string(),
        ms_teams_tenant_object: z.string(),
        'query_options.$filter': z.string().exactOptional(),
        'query_options.$select': z.string().exactOptional(),
        'query_options.$top': z.int().exactOptional(),
        'query_options.$skiptoken': z.string().exactOptional(),
      }),
    )
    .output(TeamsForMsTeamsProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdMerge: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        from_user_id: z.string().meta({ description: 'The user ID to merge from.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesIdCategories: t.procedure.output(PreferenceSetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectsCollection: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        collection: z.string(),
        include: z.array(z.literal('preferences')).exactOptional(),
      }),
    )
    .output(ListObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      z.object({
        include: z.array(z.literal('preferences')).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRunsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WorkflowRecipientRunDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdSeen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdSeen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersSlackChannelIdAuthCheck: t.procedure
    .input(z.object({ channel_id: z.string(), access_token_object: z.string() }))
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
    .input(z.object({ key: z.string() }))
    .output(ListAudienceMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudiencesKeyMembers: t.procedure
    .input(
      z.object({
        key: z.string(),
        create_audience: z.boolean().exactOptional(),
        members: z
          .array(AudienceMemberRequestSchema)
          .meta({
            description:
              'A list of audience members to add. You can add up to 1,000 members per request.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudiencesKeyMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdArchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdArchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsKeyTrigger: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdArchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TenantsBulkDelete: t.procedure
    .input(z.object({ tenant_ids: z.array(z.string()) }))
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnread: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserId: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserId: t.procedure.input(z.object({ user_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1MessagesBatchInteracted: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TenantsId: t.procedure
    .input(
      z.object({ id: z.string(), resolve_full_preference_settings: z.boolean().exactOptional() }),
    )
    .output(TenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TenantsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        resolve_full_preference_settings: z.boolean().exactOptional(),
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
                  .meta({
                    description: 'The primary color for the tenant, provided as a hex value.',
                  })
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
          .meta({
            description: 'The settings for the tenant. Includes branding and preference set.',
          })
          .exactOptional(),
      }),
    )
    .output(SetTenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TenantsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1UsersUserIdGuidesMessagesSeen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnseen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionObjectIdSubscriptions: t.procedure
    .input(
      z.object({
        mode: z.enum(['recipient', 'object']).default('object').exactOptional(),
        include: z.array(z.literal('preferences')).exactOptional(),
        'recipients[]': z.array(RecipientReferenceSchema).exactOptional(),
        'objects[]': z.array(ObjectReferenceSchema).exactOptional(),
        object_id: z.string(),
        collection: z.string(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionObjectIdSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKey: t.procedure
    .output(PreferenceSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MessagesMessageIdRead: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdRead: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferenceCenterConfig: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(PreferenceCenterConfigWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdChannelDataChannelId: t.procedure
    .input(z.object({ user_id: z.string(), channel_id: z.uuid() }))
    .output(ChannelDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdChannelDataChannelId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdChannelDataChannelId: t.procedure
    .input(z.object({ user_id: z.string(), channel_id: z.uuid() }))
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
      z.object({
        workflow: z.string(),
        'recipients[]': z
          .array(RecipientReferenceSchema)
          .meta({ description: 'A list of recipient references to filter by.' })
          .exactOptional(),
        tenant: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdPreferencesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdPreferencesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdSeen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSet: t.procedure
    .input(
      z.object({
        collection: z.string(),
        objects: z.array(BulkSetObjectRequestSchema).meta({ description: 'A list of objects.' }),
      }),
    )
    .output(BulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsHightouchEmbeddedDestination: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnseen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectsCollectionIdSchedules: t.procedure
    .input(
      z.object({
        id: z.string(),
        collection: z.string(),
        tenant: z.string().exactOptional(),
        workflow: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .input(z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }))
    .output(ChannelDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectsCollectionObjectIdChannelDataChannelId: t.procedure
    .input(z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchUnread: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProvidersSlackChannelIdChannels: t.procedure
    .input(
      z.object({
        channel_id: z.string(),
        access_token_object: z.string(),
        'query_options.cursor': z.string().exactOptional(),
        'query_options.limit': z.int().exactOptional(),
        'query_options.exclude_archived': z.boolean().exactOptional(),
        'query_options.types': z.string().exactOptional(),
        'query_options.team_id': z.string().exactOptional(),
      }),
    )
    .output(ChannelsForSlackProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowRecipientRuns: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        workflow: z.string().exactOptional(),
        status: z
          .array(z.enum(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited']))
          .exactOptional(),
        tenant: z.string().exactOptional(),
        has_errors: z.boolean().exactOptional(),
        recipient: RecipientReferenceSchema.exactOptional(),
        starting_at: z.iso.datetime({ offset: true }).exactOptional(),
        ending_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListWorkflowRecipientRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MessagesBatchSeen: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesBatchContent: t.procedure
    .input(z.object({ message_ids: z.array(z.string()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageIdDeliveryLogs: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(ListMessageDeliveryLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdGuidesMessagesMessageIdInteracted: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MessagesMessageId: t.procedure
    .input(z.object({ message_id: z.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChannelsChannelIdMessagesBulkAction: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MessagesMessageIdUnarchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkOperationsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BulkOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferences: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(
      z
        .array(PreferenceSetSchema)
        .meta({
          description: 'A list of preference sets for the user.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUserIdPreferencesId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUserIdPreferencesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersUserIdPreferencesId: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        id: z
          .string()
          .default('default')
          .meta({ examples: ['default'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectsCollectionBulkSubscriptionsAdd: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersUserIdPreferenceCenterSignedUrl: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(PreferenceCenterSignedUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
