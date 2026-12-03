import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BanRequestSchema,
  CampaignUpdateableFieldsRequestSchema,
  ChannelMemberRequestSchema,
  ChannelRequestSchema,
  ChannelStateResponseSchema,
  ChannelsResponseSchema,
  CheckPushRequestSchema,
  CheckPushResponseSchema,
  CheckSQSRequestSchema,
  CheckSQSResponseSchema,
  ConnectRequestSchema,
  CreateBlockListRequestSchema,
  CreateCallResponseSchema,
  CreateCampaignRequestSchema,
  CreateCampaignResponseSchema,
  CreateChannelTypeRequestSchema,
  CreateChannelTypeResponseSchema,
  CreateCommandRequestSchema,
  CreateCommandResponseSchema,
  CreateDeviceRequestSchema,
  CreateImportRequestSchema,
  CreateImportResponseSchema,
  CreateImportURLRequestSchema,
  CreateImportURLResponseSchema,
  CreateRoleRequestSchema,
  CreateRoleResponseSchema,
  CreateSegmentRequestSchema,
  CreateSegmentResponseSchema,
  DeactivateUserResponseSchema,
  DeactivateUsersRequestSchema,
  DeactivateUsersResponseSchema,
  DeleteCampaignResponseSchema,
  DeleteChannelResponseSchema,
  DeleteChannelsRequestSchema,
  DeleteChannelsResponseSchema,
  DeleteCommandResponseSchema,
  DeleteSegmentResponseSchema,
  DeleteUserResponseSchema,
  DeleteUsersRequestSchema,
  DeleteUsersResponseSchema,
  EventRequestSchema,
  EventResponseSchema,
  ExportChannelsRequestSchema,
  ExportChannelsResponseSchema,
  ExportUserResponseSchema,
  ExportUsersRequestSchema,
  ExportUsersResponseSchema,
  FileDeleteResponseSchema,
  FileUploadResponseSchema,
  FlagRequestSchema,
  FlagResponseSchema,
  GetApplicationResponseSchema,
  GetBlockListResponseSchema,
  GetCallTokenRequestSchema,
  GetCallTokenResponseSchema,
  GetCommandResponseSchema,
  GetCustomPermissionResponseSchema,
  GetExportChannelsStatusResponseSchema,
  GetImportResponseSchema,
  GetManyMessagesResponseSchema,
  GetOGResponseSchema,
  GetRateLimitsResponseSchema,
  GetReactionsResponseSchema,
  GetRepliesResponseSchema,
  GetTaskResponseSchema,
  GuestRequestSchema,
  GuestResponseSchema,
  HideChannelResponseSchema,
  ImageUploadResponseSchema,
  ListBlockListResponseSchema,
  ListChannelTypesResponseSchema,
  ListCommandsResponseSchema,
  ListDevicesResponseSchema,
  ListImportsResponseSchema,
  ListPermissionsResponseSchema,
  ListPushProvidersResponseSchema,
  ListRolesResponseSchema,
  MarkChannelsReadRequestSchema,
  MarkReadResponseSchema,
  MembersResponseSchema,
  MessagePaginationParamsRequestSchema,
  MessageRequestSchema,
  MessageResponseSchema,
  MessageWithPendingMetadataResponseSchema,
  MuteChannelRequestSchema,
  MuteChannelResponseSchema,
  MuteUserRequestSchema,
  MuteUserResponseSchema,
  PaginationParamsRequestSchema,
  PolicyRequestSchema,
  QueryBannedUsersRequestSchema,
  QueryBannedUsersResponseSchema,
  QueryCampaignsRequestSchema,
  QueryCampaignsResponseSchema,
  QueryMembersRequestSchema,
  QueryMessageFlagsRequestSchema,
  QueryMessageFlagsResponseSchema,
  QueryRecipientsRequestSchema,
  QueryRecipientsResponseSchema,
  QuerySegmentsRequestSchema,
  QuerySegmentsResponseSchema,
  QueryUsersRequestSchema,
  ReactionRemovalResponseSchema,
  ReactionRequestSchema,
  ReactionResponseSchema,
  ReactivateUserResponseSchema,
  ReactivateUsersRequestSchema,
  ReactivateUsersResponseSchema,
  ResponseSchema,
  RestoreUsersRequestSchema,
  ResumeCampaignResponseSchema,
  ScheduleCampaignResponseSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SegmentUpdateableFieldsRequestSchema,
  ShowChannelResponseSchema,
  SortParamRequestSchema,
  StopCampaignResponseSchema,
  StopWatchingResponseSchema,
  SyncResponseSchema,
  TestCampaignResponseSchema,
  ThresholdsRequestSchema,
  TruncateChannelResponseSchema,
  UnmuteChannelRequestSchema,
  UnmuteResponseSchema,
  UnmuteUserRequestSchema,
  UpdateAppRequestSchema,
  UpdateCampaignResponseSchema,
  UpdateChannelPartialResponseSchema,
  UpdateChannelResponseSchema,
  UpdateChannelTypeResponseSchema,
  UpdateCommandResponseSchema,
  UpdateSegmentResponseSchema,
  UpdateUserPartialRequestSchema,
  UpdateUsersRequestSchema,
  UpdateUsersResponseSchema,
  UpsertPushProviderRequestSchema,
  UpsertPushProviderResponseSchema,
  UserCustomEventRequestSchema,
  UserObjectRequestSchema,
  UsersResponseSchema,
} from './components'

export const contract = {
  getApp: oc
    .route({
      method: 'GET',
      path: '/app',
      tags: ['Settings'],
      summary: 'Get App Settings',
      description: 'This method returns the application settings',
      successDescription: 'Successful response',
    })
    .output(GetApplicationResponseSchema),
  patchApp: oc
    .route({
      method: 'PATCH',
      path: '/app',
      tags: ['Settings'],
      summary: 'Update App Settings',
      description: 'This method updates one or more application settings',
      successDescription: 'Successful response',
    })
    .input(UpdateAppRequestSchema)
    .output(ResponseSchema),
  getBlocklists: oc
    .route({
      method: 'GET',
      path: '/blocklists',
      tags: ['Settings', 'Moderation'],
      summary: 'List block lists',
      description: 'Returns all available block lists',
      successDescription: 'Successful response',
    })
    .output(ListBlockListResponseSchema),
  postBlocklists: oc
    .route({
      method: 'POST',
      path: '/blocklists',
      tags: ['Settings', 'Moderation'],
      summary: 'Create block list',
      description:
        'Creates a new application blocklist, once created the blocklist can be used by any channel type',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateBlockListRequestSchema)
    .output(ResponseSchema),
  getBlocklistsName: oc
    .route({
      method: 'GET',
      path: '/blocklists/{name}',
      tags: ['Settings', 'Moderation'],
      summary: 'Get block list',
      description: 'Returns block list by given name',
      successDescription: 'Successful response',
    })
    .input(z.object({ name: z.string().meta({ description: 'Block list name', writeOnly: true }) }))
    .output(GetBlockListResponseSchema),
  putBlocklistsName: oc
    .route({
      method: 'PUT',
      path: '/blocklists/{name}',
      tags: ['Settings', 'Moderation'],
      summary: 'Update block list',
      description: 'Updates contents of the block list',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string().meta({ writeOnly: true }),
        Name: z.string().meta({ writeOnly: true }).exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ResponseSchema),
  deleteBlocklistsName: oc
    .route({
      method: 'DELETE',
      path: '/blocklists/{name}',
      tags: ['Settings', 'Moderation'],
      summary: 'Delete block list',
      description: 'Deletes previously created application blocklist',
      successDescription: 'Successful response',
    })
    .input(z.object({ name: z.string().meta({ description: 'Block list name', writeOnly: true }) }))
    .output(ResponseSchema),
  postCalls: oc
    .route({
      method: 'POST',
      path: '/calls/',
      summary: 'Get Call Token ()',
      description: 'Retrieves the token to join a call',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(GetCallTokenRequestSchema)
    .output(GetCallTokenResponseSchema),
  postCallsCallId: oc
    .route({
      method: 'POST',
      path: '/calls/{call_id}',
      summary: 'Get Call Token (call_id)',
      description: 'Retrieves the token to join a call',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        call_id: z.string().meta({ writeOnly: true }),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z
          .string()
          .meta({ description: '**Server-side only**. User ID which server acts upon' })
          .exactOptional(),
      }),
    )
    .output(GetCallTokenResponseSchema),
  getCampaigns: oc
    .route({
      method: 'GET',
      path: '/campaigns',
      tags: ['Campaigns'],
      summary: 'Query campaigns',
      description: 'Query campaigns',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QueryCampaignsRequestSchema.exactOptional() }))
    .output(QueryCampaignsResponseSchema),
  postCampaigns: oc
    .route({
      method: 'POST',
      path: '/campaigns',
      tags: ['Campaigns'],
      summary: 'Create campaign',
      description: 'Creates a new campaign',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateCampaignRequestSchema)
    .output(CreateCampaignResponseSchema),
  putCampaignsId: oc
    .route({
      method: 'PUT',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      summary: 'Update campaign',
      description: 'Update an existing campaign',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ writeOnly: true }),
        campaign: CampaignUpdateableFieldsRequestSchema,
      }),
    )
    .output(UpdateCampaignResponseSchema),
  deleteCampaignsId: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{id}',
      tags: ['Campaigns'],
      summary: 'Delete campaign',
      description: 'Delete a campaign',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ writeOnly: true }),
        recipients: z.stringbool().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(DeleteCampaignResponseSchema),
  patchCampaignsIdResume: oc
    .route({
      method: 'PATCH',
      path: '/campaigns/{id}/resume',
      tags: ['Campaigns'],
      summary: 'Resume campaign',
      description: 'Resume a stopped campaign',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
    .output(ResumeCampaignResponseSchema),
  patchCampaignsIdSchedule: oc
    .route({
      method: 'PATCH',
      path: '/campaigns/{id}/schedule',
      tags: ['Campaigns'],
      summary: 'Schedule campaign',
      description: 'Schedule a campaign',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ writeOnly: true }),
        scheduled_for: z.number().min(0).exactOptional(),
      }),
    )
    .output(ScheduleCampaignResponseSchema),
  patchCampaignsIdStop: oc
    .route({
      method: 'PATCH',
      path: '/campaigns/{id}/stop',
      tags: ['Campaigns'],
      summary: 'Stop campaign',
      description: 'Stop a running campaign',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
    .output(StopCampaignResponseSchema),
  postCampaignsIdTest: oc
    .route({
      method: 'POST',
      path: '/campaigns/{id}/test',
      tags: ['Campaigns'],
      summary: 'Test campaign',
      description: 'Test a campaign',
      successStatus: 201,
      successDescription: 'Test campaign response',
    })
    .input(z.object({ id: z.string().meta({ writeOnly: true }), users: z.array(z.string()) }))
    .output(TestCampaignResponseSchema),
  postChannels: oc
    .route({
      method: 'POST',
      path: '/channels',
      tags: ['Channels'],
      summary: 'Query channels',
      description: 'Query channels with filter query',
      successStatus: 201,
      successDescription: 'Channels list',
    })
    .input(
      z.object({
        client_id: z.string().exactOptional(),
        connection_id: z.string().exactOptional(),
        filter_conditions: z.record(z.string(), z.any()).exactOptional(),
        limit: z.number().meta({ description: 'Number of channels to limit' }).exactOptional(),
        member_limit: z
          .number()
          .min(0)
          .max(100)
          .meta({ description: 'Number of members to limit' })
          .exactOptional(),
        message_limit: z
          .number()
          .min(0)
          .meta({ description: 'Number of messages to limit' })
          .exactOptional(),
        offset: z.number().meta({ description: 'Channel pagination offset' }).exactOptional(),
        presence: z.boolean().exactOptional(),
        sort: z.array(SortParamRequestSchema).meta({ description: 'List of sort parameters' }),
        state: z
          .boolean()
          .meta({ description: 'Whether to update channel state or not' })
          .exactOptional(),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
        watch: z
          .boolean()
          .meta({ description: 'Whether to start watching found channels or not' })
          .exactOptional(),
      }),
    )
    .output(ChannelsResponseSchema),
  postChannelsDelete: oc
    .route({
      method: 'POST',
      path: '/channels/delete',
      tags: ['Channels', 'GDPR'],
      summary: 'Deletes channels asynchronously',
      description: 'Allows to delete several channels at once asynchronously',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(DeleteChannelsRequestSchema)
    .output(DeleteChannelsResponseSchema),
  postChannelsRead: oc
    .route({
      method: 'POST',
      path: '/channels/read',
      tags: ['Channels', 'Messages'],
      summary: 'Mark channels as read',
      description:
        'Marks channels as read up to the specific message. If no channels is given, mark all channel as read',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(MarkChannelsReadRequestSchema)
    .output(MarkReadResponseSchema),
  postChannelsTypeQuery: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/query',
      tags: ['Channels'],
      summary: 'Get or create channel (type)',
      description:
        'This method creates a channel or returns an existing one with matching attributes',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().max(64).meta({ description: 'Channel type', writeOnly: true }),
        client_id: z.string().exactOptional(),
        connection_id: z.string().exactOptional(),
        data: ChannelRequestSchema.exactOptional(),
        members: PaginationParamsRequestSchema.exactOptional(),
        messages: MessagePaginationParamsRequestSchema.exactOptional(),
        presence: z.boolean().meta({ description: 'Fetch user presence info' }).exactOptional(),
        state: z.boolean().meta({ description: 'Refresh channel state' }).exactOptional(),
        watch: z.boolean().meta({ description: 'Start watching the channel' }).exactOptional(),
        watchers: PaginationParamsRequestSchema.exactOptional(),
      }),
    )
    .output(ChannelStateResponseSchema),
  postChannelsTypeId: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}',
      tags: ['Channels'],
      summary: 'Update channel',
      description: 'Change channel data',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        accept_invite: z
          .boolean()
          .meta({ description: 'Set to `true` to accept the invite' })
          .exactOptional(),
        add_members: z
          .array(ChannelMemberRequestSchema)
          .meta({ description: 'List of user IDs to add to the channel' })
          .exactOptional(),
        add_moderators: z
          .array(z.string())
          .meta({ description: 'List of user IDs to make channel moderators' }),
        assign_roles: z
          .array(ChannelMemberRequestSchema)
          .meta({
            description:
              'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
          })
          .exactOptional(),
        cooldown: z
          .number()
          .min(0)
          .max(120)
          .meta({ description: 'Sets cool down period for the channel in seconds' })
          .exactOptional(),
        data: ChannelRequestSchema.exactOptional(),
        demote_moderators: z
          .array(z.string())
          .meta({ description: 'List of user IDs to take away moderators status from' }),
        hide_history: z
          .boolean()
          .meta({ description: "Set to `true` to hide channel's history when adding new members" })
          .exactOptional(),
        invites: z
          .array(ChannelMemberRequestSchema)
          .meta({ description: 'List of user IDs to invite to the channel' })
          .exactOptional(),
        message: MessageRequestSchema.exactOptional(),
        reject_invite: z
          .boolean()
          .meta({ description: 'Set to `true` to reject the invite' })
          .exactOptional(),
        remove_members: z
          .array(z.string())
          .meta({ description: 'List of user IDs to remove from the channel' }),
        skip_push: z
          .boolean()
          .meta({ description: 'When `message` is set disables all push notifications for it' })
          .exactOptional(),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(UpdateChannelResponseSchema),
  deleteChannelsTypeId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{type}/{id}',
      tags: ['Channels'],
      summary: 'Delete channel',
      description: 'Deletes channel',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ description: 'Channel type to interact with', writeOnly: true }),
        id: z.string().meta({ description: 'Channel ID to interact with', writeOnly: true }),
        hard_delete: z.stringbool().exactOptional(),
      }),
    )
    .output(DeleteChannelResponseSchema),
  patchChannelsTypeId: oc
    .route({
      method: 'PATCH',
      path: '/channels/{type}/{id}',
      tags: ['Channels'],
      summary: 'Partially update channel',
      description: 'Updates certain fields of the channel',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        set: z.record(z.string(), z.any()),
        unset: z.array(z.string()),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(UpdateChannelPartialResponseSchema),
  postChannelsTypeIdCall: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/call',
      summary: 'Create a call',
      description: 'Creates a call',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        options: z.record(z.string(), z.any()).exactOptional(),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z
          .string()
          .meta({ description: '**Server-side only**. User ID which server acts upon' })
          .exactOptional(),
      }),
    )
    .output(CreateCallResponseSchema),
  postChannelsTypeIdEvent: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/event',
      tags: ['Events'],
      summary: 'Send event',
      description: 'Sends event to the channel',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ description: 'Channel type to interact with', writeOnly: true }),
        id: z.string().meta({ description: 'Channel ID to interact with', writeOnly: true }),
        event: EventRequestSchema,
      }),
    )
    .output(EventResponseSchema),
  postChannelsTypeIdFile: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/file',
      tags: ['Messages', 'Files'],
      summary: 'Upload file',
      description: 'Uploads file',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
      }),
    )
    .output(FileUploadResponseSchema),
  deleteChannelsTypeIdFile: oc
    .route({
      method: 'DELETE',
      path: '/channels/{type}/{id}/file',
      tags: ['Messages', 'Files'],
      summary: 'Delete file',
      description: 'Deletes previously uploaded file',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string(),
        id: z.string(),
        url: z
          .string()
          .meta({ description: 'File URL to delete', writeOnly: true })
          .exactOptional(),
      }),
    )
    .output(FileDeleteResponseSchema),
  postChannelsTypeIdHide: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/hide',
      tags: ['Channels'],
      summary: 'Hide channel',
      description: 'Marks channel as hidden for current user',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        clear_history: z
          .boolean()
          .meta({ description: 'Whether to clear message history of the channel or not' })
          .exactOptional(),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(HideChannelResponseSchema),
  postChannelsTypeIdImage: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/image',
      tags: ['Messages', 'Files'],
      summary: 'Upload image',
      description: 'Uploads image',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
      }),
    )
    .output(ImageUploadResponseSchema),
  deleteChannelsTypeIdImage: oc
    .route({
      method: 'DELETE',
      path: '/channels/{type}/{id}/image',
      tags: ['Messages', 'Files'],
      summary: 'Delete image',
      description: 'Deletes previously uploaded image',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string(),
        id: z.string(),
        url: z
          .string()
          .meta({ description: 'File URL to delete', writeOnly: true })
          .exactOptional(),
      }),
    )
    .output(FileDeleteResponseSchema),
  postChannelsTypeIdMessage: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/message',
      tags: ['Messages'],
      summary: 'Send new message',
      description: 'Sends new message to the specified channel',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        force_moderation: z
          .boolean()
          .meta({ description: 'Enable moderation on server-side requests' })
          .exactOptional(),
        is_pending_message: z
          .boolean()
          .meta({
            description:
              'Make the message a pending message. This message will not be viewable to others until it is committed.',
          })
          .exactOptional(),
        message: MessageRequestSchema,
        pending_message_metadata: z.record(z.string(), z.string()).exactOptional(),
        skip_enrich_url: z
          .boolean()
          .meta({ description: 'Do not try to enrich the links within message' })
          .exactOptional(),
        skip_push: z
          .boolean()
          .meta({ description: 'Disables all push notifications for this message' })
          .exactOptional(),
      }),
    )
    .output(MessageWithPendingMetadataResponseSchema),
  getChannelsTypeIdMessages: oc
    .route({
      method: 'GET',
      path: '/channels/{type}/{id}/messages',
      tags: ['Messages'],
      summary: 'Get many messages',
      description: 'Returns list messages found by IDs',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of comma-separated IDs' })
          .exactOptional(),
      }),
    )
    .output(GetManyMessagesResponseSchema),
  postChannelsTypeIdQuery: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/query',
      tags: ['Channels'],
      summary: 'Get or create channel (type, id)',
      description:
        'This method creates a channel or returns an existing one with matching attributes',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().max(64).meta({ description: 'Channel type', writeOnly: true }),
        id: z.string().max(64).meta({ description: 'Channel ID', writeOnly: true }),
        client_id: z.string().exactOptional(),
        connection_id: z.string().exactOptional(),
        data: ChannelRequestSchema.exactOptional(),
        members: PaginationParamsRequestSchema.exactOptional(),
        messages: MessagePaginationParamsRequestSchema.exactOptional(),
        presence: z.boolean().meta({ description: 'Fetch user presence info' }).exactOptional(),
        state: z.boolean().meta({ description: 'Refresh channel state' }).exactOptional(),
        watch: z.boolean().meta({ description: 'Start watching the channel' }).exactOptional(),
        watchers: PaginationParamsRequestSchema.exactOptional(),
      }),
    )
    .output(ChannelStateResponseSchema),
  postChannelsTypeIdRead: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/read',
      tags: ['Channels', 'Messages'],
      summary: 'Mark read',
      description: 'Marks channel as read up to the specific message',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        message_id: z
          .string()
          .meta({ description: 'ID of the message that is considered last read by client' })
          .exactOptional(),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(MarkReadResponseSchema),
  postChannelsTypeIdShow: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/show',
      tags: ['Channels'],
      summary: 'Show channel',
      description: 'Shows previously hidden channel',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(ShowChannelResponseSchema),
  postChannelsTypeIdStopWatching: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/stop-watching',
      tags: ['Channels'],
      summary: 'Stop watching channel',
      description: 'Call this method to stop receiving channel events',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        client_id: z.string().exactOptional(),
        connection_id: z.string().exactOptional(),
      }),
    )
    .output(StopWatchingResponseSchema),
  postChannelsTypeIdTruncate: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/truncate',
      tags: ['Channels'],
      summary: 'Truncate channel',
      description: 'Truncates channel',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        hard_delete: z
          .boolean()
          .meta({ description: 'Permanently delete channel data (messages, reactions, etc.)' })
          .exactOptional(),
        message: MessageRequestSchema.exactOptional(),
        skip_push: z
          .boolean()
          .meta({ description: 'When `message` is set disables all push notifications for it' })
          .exactOptional(),
        truncated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
          })
          .exactOptional(),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(TruncateChannelResponseSchema),
  postChannelsTypeIdUnread: oc
    .route({
      method: 'POST',
      path: '/channels/{type}/{id}/unread',
      tags: ['Channels', 'Messages'],
      summary: 'Mark unread',
      description: 'Marks channel as unread from a specific message',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.string().meta({ writeOnly: true }),
        id: z.string().meta({ writeOnly: true }),
        message_id: z
          .string()
          .meta({ description: 'ID of the message from where the channel is marked unread' }),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(ResponseSchema),
  getChanneltypes: oc
    .route({
      method: 'GET',
      path: '/channeltypes',
      tags: ['Settings', 'Channel types'],
      summary: 'List channel types',
      description: 'Lists all available channel types',
      successDescription: 'Successful response',
    })
    .output(ListChannelTypesResponseSchema),
  postChanneltypes: oc
    .route({
      method: 'POST',
      path: '/channeltypes',
      tags: ['Settings', 'Channel types'],
      summary: 'Create channel type',
      description: 'Creates new channel type',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateChannelTypeRequestSchema)
    .output(CreateChannelTypeResponseSchema),
  getChanneltypesName: oc
    .route({
      method: 'GET',
      path: '/channeltypes/{name}',
      tags: ['Settings', 'Channel types'],
      summary: 'Get channel type',
      description: 'Gets channel type',
      successDescription: 'Successful response',
    })
    .input(
      z.object({ name: z.string().meta({ description: 'Channel type name', writeOnly: true }) }),
    )
    .output(ResponseSchema),
  putChanneltypesName: oc
    .route({
      method: 'PUT',
      path: '/channeltypes/{name}',
      tags: ['Settings', 'Channel types'],
      summary: 'Update channel type',
      description: 'Updates channel type',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string().meta({ writeOnly: true }),
        NameFromPath: z.string().meta({ writeOnly: true }).exactOptional(),
        automod: z.enum(['disabled', 'simple', 'AI']),
        automod_behavior: z.enum(['flag', 'block']).exactOptional(),
        automod_thresholds: ThresholdsRequestSchema.exactOptional(),
        blocklist: z.string().exactOptional(),
        blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
        commands: z
          .array(z.string())
          .meta({ description: 'List of commands that channel supports' })
          .exactOptional(),
        connect_events: z.boolean().exactOptional(),
        custom_events: z.boolean().exactOptional(),
        grants: z.record(z.string(), z.array(z.string())).exactOptional(),
        max_message_length: z.number().max(20000).exactOptional(),
        message_retention: z.string().exactOptional(),
        mutes: z.boolean().exactOptional(),
        permissions: z.array(PolicyRequestSchema).exactOptional(),
        push_notifications: z.boolean().exactOptional(),
        quotes: z.boolean().exactOptional(),
        reactions: z.boolean().exactOptional(),
        read_events: z.boolean().exactOptional(),
        reminders: z.boolean().exactOptional(),
        replies: z.boolean().exactOptional(),
        search: z.boolean().exactOptional(),
        typing_events: z.boolean().exactOptional(),
        uploads: z.boolean().exactOptional(),
        url_enrichment: z.boolean().exactOptional(),
      }),
    )
    .output(UpdateChannelTypeResponseSchema),
  deleteChanneltypesName: oc
    .route({
      method: 'DELETE',
      path: '/channeltypes/{name}',
      tags: ['Settings', 'Channel types'],
      summary: 'Delete channel type',
      description: 'Deletes channel type',
      successDescription: 'Successful response',
    })
    .input(
      z.object({ name: z.string().meta({ description: 'Channel type name', writeOnly: true }) }),
    )
    .output(ResponseSchema),
  postCheckPush: oc
    .route({
      method: 'POST',
      path: '/check_push',
      tags: ['Settings', 'Testing'],
      summary: 'Check push',
      description:
        'Sends a test message via push, this is a test endpoint to verify your push settings',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CheckPushRequestSchema)
    .output(CheckPushResponseSchema),
  postCheckSqs: oc
    .route({
      method: 'POST',
      path: '/check_sqs',
      tags: ['Settings', 'Testing'],
      summary: 'Check SQS',
      description: 'Validates Amazon SQS credentials',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CheckSQSRequestSchema)
    .output(CheckSQSResponseSchema),
  getCommands: oc
    .route({
      method: 'GET',
      path: '/commands',
      tags: ['Custom commands'],
      summary: 'List commands',
      description: 'Returns all custom commands',
      successDescription: 'Successful response',
    })
    .output(ListCommandsResponseSchema),
  postCommands: oc
    .route({
      method: 'POST',
      path: '/commands',
      tags: ['Custom commands'],
      summary: 'Create command',
      description: 'Creates custom chat command',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateCommandRequestSchema)
    .output(CreateCommandResponseSchema),
  getCommandsName: oc
    .route({
      method: 'GET',
      path: '/commands/{name}',
      tags: ['Custom commands'],
      summary: 'Get command',
      description: 'Returns custom command by its name',
      successDescription: 'Successful response',
    })
    .input(z.object({ name: z.string() }))
    .output(GetCommandResponseSchema),
  putCommandsName: oc
    .route({
      method: 'PUT',
      path: '/commands/{name}',
      tags: ['Custom commands'],
      summary: 'Update command',
      description: 'Updates custom chat command',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'Unique command name', writeOnly: true }),
        Name: z.string().meta({ writeOnly: true }).exactOptional(),
        args: z
          .string()
          .max(255)
          .meta({ description: 'Arguments help text, shown in commands auto-completion' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Description, shown in commands auto-completion' }),
        set: z
          .string()
          .max(255)
          .meta({ description: 'Set name used for grouping commands' })
          .exactOptional(),
      }),
    )
    .output(UpdateCommandResponseSchema),
  deleteCommandsName: oc
    .route({
      method: 'DELETE',
      path: '/commands/{name}',
      tags: ['Custom commands'],
      summary: 'Delete command',
      description: 'Deletes custom chat command',
      successDescription: 'Successful response',
    })
    .input(z.object({ name: z.string() }))
    .output(DeleteCommandResponseSchema),
  getConnect: oc
    .route({
      method: 'GET',
      path: '/connect',
      tags: ['Users'],
      summary: 'Connect (WebSocket)',
      description: 'Establishes WebSocket connection for user',
    })
    .input(z.object({ json: ConnectRequestSchema.exactOptional() })),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/devices',
      tags: ['Devices'],
      summary: 'List devices',
      description: 'Returns all available devices',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        user_id: z
          .string()
          .meta({
            description: '**Server-side only**. User ID which server acts upon',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ListDevicesResponseSchema),
  postDevices: oc
    .route({
      method: 'POST',
      path: '/devices',
      tags: ['Devices', 'Push'],
      summary: 'Create device',
      description:
        'Adds a new device to a user, if the same device already exists the call will have no effect',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateDeviceRequestSchema)
    .output(ResponseSchema),
  deleteDevices: oc
    .route({
      method: 'DELETE',
      path: '/devices',
      tags: ['Devices'],
      summary: 'Delete device',
      description: 'Deletes device',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({ description: 'Device ID to delete', writeOnly: true })
          .exactOptional(),
        user_id: z
          .string()
          .meta({
            description: '**Server-side only**. User ID which server acts upon',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ResponseSchema),
  postExportUsers: oc
    .route({
      method: 'POST',
      path: '/export/users',
      tags: ['Users'],
      summary: 'Export users',
      description: 'Exports user profile, reactions and messages for list of given users',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(ExportUsersRequestSchema)
    .output(ExportUsersResponseSchema),
  postExportChannels: oc
    .route({
      method: 'POST',
      path: '/export_channels',
      tags: ['Channels'],
      summary: 'Export channels',
      description: 'Exports channel data to JSON file',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(ExportChannelsRequestSchema)
    .output(ExportChannelsResponseSchema),
  getExportChannelsId: oc
    .route({
      method: 'GET',
      path: '/export_channels/{id}',
      tags: ['Channels'],
      summary: 'Export channels status',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ description: 'Task ID', writeOnly: true }) }))
    .output(GetExportChannelsStatusResponseSchema),
  postGuest: oc
    .route({
      method: 'POST',
      path: '/guest',
      tags: ['Users'],
      summary: 'Create guest',
      description: 'Creates guest user',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(GuestRequestSchema)
    .output(GuestResponseSchema),
  postImportUrls: oc
    .route({
      method: 'POST',
      path: '/import_urls',
      tags: ['Imports'],
      summary: 'Create import URL',
      description: 'Creates a new import URL',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateImportURLRequestSchema)
    .output(CreateImportURLResponseSchema),
  getImports: oc
    .route({
      method: 'GET',
      path: '/imports',
      tags: ['Imports'],
      summary: 'Get import',
      description: 'Gets an import',
      successDescription: 'Successful response',
    })
    .output(ListImportsResponseSchema),
  postImports: oc
    .route({
      method: 'POST',
      path: '/imports',
      tags: ['Imports'],
      summary: 'Create import',
      description: 'Creates a new import',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateImportRequestSchema)
    .output(CreateImportResponseSchema),
  getImportsId: oc
    .route({
      method: 'GET',
      path: '/imports/{id}',
      tags: ['Imports'],
      summary: 'Get import',
      description: 'Gets an import',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
    .output(GetImportResponseSchema),
  getLongpoll: oc
    .route({
      method: 'GET',
      path: '/longpoll',
      tags: ['Users'],
      summary: 'Long Poll (Transport)',
      description: 'WebSocket fallback transport endpoint',
    })
    .input(
      z.object({
        json: ConnectRequestSchema.exactOptional(),
        connection_id: z.string().max(36).meta({ writeOnly: true }).exactOptional(),
      }),
    ),
  getMembers: oc
    .route({
      method: 'GET',
      path: '/members',
      tags: ['Channels'],
      summary: 'Query members',
      description: 'Find and filter channel members',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QueryMembersRequestSchema.exactOptional() }))
    .output(MembersResponseSchema),
  getMessagesId: oc
    .route({
      method: 'GET',
      path: '/messages/{id}',
      tags: ['Messages'],
      summary: 'Get message',
      description: 'Returns message by ID',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ description: 'Message ID', writeOnly: true }) }))
    .output(MessageWithPendingMetadataResponseSchema),
  postMessagesId: oc
    .route({
      method: 'POST',
      path: '/messages/{id}',
      tags: ['Messages'],
      summary: 'Update message',
      description: 'Updates message with new data',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        message: MessageRequestSchema,
        pending_message_metadata: z.record(z.string(), z.string()).exactOptional(),
        skip_enrich_url: z
          .boolean()
          .meta({ description: 'Do not try to enrich the links within message' })
          .exactOptional(),
      }),
    )
    .output(MessageResponseSchema),
  putMessagesId: oc
    .route({
      method: 'PUT',
      path: '/messages/{id}',
      tags: ['Messages'],
      summary: 'Partially message update',
      description: 'Updates certain fields of the message',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        set: z.record(z.string(), z.any()).meta({ description: 'Sets new field values' }),
        skip_enrich_url: z
          .boolean()
          .meta({ description: 'Do not try to enrich the links within message' })
          .exactOptional(),
        unset: z.array(z.string()).meta({ description: 'Array of field names to unset' }),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(MessageResponseSchema),
  deleteMessagesId: oc
    .route({
      method: 'DELETE',
      path: '/messages/{id}',
      tags: ['Messages'],
      summary: 'Delete message',
      description: 'Deletes message',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Message ID to delete', writeOnly: true }),
        hard: z
          .stringbool()
          .meta({
            description: 'Delete all message reactions and replies as well',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(MessageResponseSchema),
  postMessagesIdAction: oc
    .route({
      method: 'POST',
      path: '/messages/{id}/action',
      tags: ['Messages'],
      summary: 'Run message command action',
      description: 'Executes message command action with given parameters',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Message ID', writeOnly: true }),
        ID: z.string().meta({ writeOnly: true }).exactOptional(),
        form_data: z
          .record(z.string(), z.string())
          .meta({ description: 'Data to execute command with' }),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(MessageResponseSchema),
  postMessagesIdCommit: oc
    .route({
      method: 'POST',
      path: '/messages/{id}/commit',
      summary: 'Commit message',
      description: 'Commits a pending message, which will make it visible in the channel',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
    .output(MessageResponseSchema),
  postMessagesIdReaction: oc
    .route({
      method: 'POST',
      path: '/messages/{id}/reaction',
      tags: ['Messages', 'Reactions'],
      summary: 'Send reaction',
      description: 'Sends reaction to specified message',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Message ID to send reaction for', writeOnly: true }),
        ID: z.string().meta({ writeOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Whether to replace all existing user reactions' })
          .exactOptional(),
        reaction: ReactionRequestSchema,
        skip_push: z
          .boolean()
          .meta({ description: 'Skips any mobile push notifications' })
          .exactOptional(),
      }),
    )
    .output(ReactionResponseSchema),
  deleteMessagesIdReactionType: oc
    .route({
      method: 'DELETE',
      path: '/messages/{id}/reaction/{type}',
      tags: ['Messages', 'Reactions'],
      summary: 'Delete reaction',
      description: 'Removes user reaction from the message',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Message ID to remove reaction from', writeOnly: true }),
        type: z.string().meta({ description: 'Reaction type to remove', writeOnly: true }),
        user_id: z
          .string()
          .meta({
            description: '**Server-side only**. User ID which server acts upon',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ReactionRemovalResponseSchema),
  getMessagesIdReactions: oc
    .route({
      method: 'GET',
      path: '/messages/{id}/reactions',
      tags: ['Messages', 'Reactions'],
      summary: 'Get reactions',
      description: 'Returns list of reactions of specific message',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Message ID', writeOnly: true }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Number of records to return', writeOnly: true })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Number of records to offset', writeOnly: true })
          .exactOptional(),
      }),
    )
    .output(GetReactionsResponseSchema),
  postMessagesIdTranslate: oc
    .route({
      method: 'POST',
      path: '/messages/{id}/translate',
      tags: ['Messages'],
      summary: 'Translate message',
      description: 'Translates message to a given language using automated translation software',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        language: z
          .enum([
            'af',
            'sq',
            'am',
            'ar',
            'az',
            'bn',
            'bs',
            'bg',
            'zh',
            'zh-TW',
            'hr',
            'cs',
            'da',
            'fa-AF',
            'nl',
            'en',
            'et',
            'fi',
            'fr',
            'fr-CA',
            'ka',
            'de',
            'el',
            'ha',
            'he',
            'hi',
            'hu',
            'id',
            'it',
            'ja',
            'ko',
            'lv',
            'ms',
            'no',
            'fa',
            'ps',
            'pl',
            'pt',
            'ro',
            'ru',
            'sr',
            'sk',
            'sl',
            'so',
            'es',
            'es-MX',
            'sw',
            'sv',
            'tl',
            'ta',
            'th',
            'tr',
            'uk',
            'ur',
            'vi',
          ])
          .meta({ description: 'Language to translate message to' }),
      }),
    )
    .output(MessageResponseSchema),
  getMessagesParentIdReplies: oc
    .route({
      method: 'GET',
      path: '/messages/{parent_id}/replies',
      tags: ['Messages'],
      summary: 'Get replies',
      description: 'Returns replies (thread) of the message',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent_id: z
          .string()
          .meta({ description: 'ID of a message which replies to return', writeOnly: true }),
        id_gte: z.string().exactOptional(),
        id_gt: z.string().exactOptional(),
        id_lte: z.string().exactOptional(),
        id_lt: z.string().exactOptional(),
        created_at_after_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_before_or_equal: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_before: z.iso.datetime({ offset: true }).exactOptional(),
        id_around: z.string().exactOptional(),
        created_at_around: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(GetRepliesResponseSchema),
  postModerationBan: oc
    .route({
      method: 'POST',
      path: '/moderation/ban',
      tags: ['Users', 'Moderation'],
      summary: 'Ban user',
      description: 'Restricts user activity either in specific channel or globally',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(BanRequestSchema)
    .output(ResponseSchema),
  deleteModerationBan: oc
    .route({
      method: 'DELETE',
      path: '/moderation/ban',
      tags: ['Users', 'Moderation'],
      summary: 'Unban user',
      description: 'Removes previously applied ban',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        target_user_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .output(ResponseSchema),
  postModerationFlag: oc
    .route({
      method: 'POST',
      path: '/moderation/flag',
      tags: ['Moderation', 'Messages', 'Users'],
      summary: 'Flag',
      description: 'Reports message or user for review by moderators',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(FlagRequestSchema)
    .output(FlagResponseSchema),
  getModerationFlagsMessage: oc
    .route({
      method: 'GET',
      path: '/moderation/flags/message',
      tags: ['Messages', 'Moderation'],
      summary: 'Query Message Flags',
      description: 'Find and filter message flags',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QueryMessageFlagsRequestSchema.exactOptional() }))
    .output(QueryMessageFlagsResponseSchema),
  postModerationMute: oc
    .route({
      method: 'POST',
      path: '/moderation/mute',
      tags: ['Users', 'Moderation'],
      summary: 'Mute user',
      description: 'Mutes one or several users',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(MuteUserRequestSchema)
    .output(MuteUserResponseSchema),
  postModerationMuteChannel: oc
    .route({
      method: 'POST',
      path: '/moderation/mute/channel',
      tags: ['Channels'],
      summary: 'Mute channel',
      description: 'Mutes channel for user',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(MuteChannelRequestSchema)
    .output(MuteChannelResponseSchema),
  postModerationUnflag: oc
    .route({
      method: 'POST',
      path: '/moderation/unflag',
      tags: ['Moderation', 'Messages', 'Users'],
      summary: 'Unflag',
      description: 'Removes previously created user or message flag',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(FlagRequestSchema)
    .output(FlagResponseSchema),
  postModerationUnmute: oc
    .route({
      method: 'POST',
      path: '/moderation/unmute',
      tags: ['Users', 'Moderation'],
      summary: 'Unmute user',
      description: 'Unmutes previously muted user',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(UnmuteUserRequestSchema)
    .output(UnmuteResponseSchema),
  postModerationUnmuteChannel: oc
    .route({
      method: 'POST',
      path: '/moderation/unmute/channel',
      tags: ['Channels'],
      summary: 'Unmute channel',
      description: 'Unmutes channel for user',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(UnmuteChannelRequestSchema)
    .output(UnmuteResponseSchema),
  getOg: oc
    .route({
      method: 'GET',
      path: '/og',
      tags: ['Messages'],
      summary: 'Get OG',
      description: 'Get an OpenGraph attachment for a link',
      successDescription: 'Get OG Attachment',
    })
    .input(
      z.object({
        url: z.string().meta({ description: 'URL to be scraped', writeOnly: true }).exactOptional(),
      }),
    )
    .output(GetOGResponseSchema),
  getPermissions: oc
    .route({
      method: 'GET',
      path: '/permissions',
      tags: ['Permissions V2'],
      summary: 'List permissions',
      description: 'Lists all available permissions',
      successDescription: 'Successful response',
    })
    .output(ListPermissionsResponseSchema),
  getPermissionsId: oc
    .route({
      method: 'GET',
      path: '/permissions/{id}',
      tags: ['Permissions V2'],
      summary: 'Get permission',
      description: 'Gets custom permission',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ description: 'Permission ID', writeOnly: true }) }))
    .output(GetCustomPermissionResponseSchema),
  getPushProviders: oc
    .route({
      method: 'GET',
      path: '/push_providers',
      tags: ['Push', 'Settings'],
      summary: 'List push providers',
      description: 'List details of all push providers.',
      successDescription: 'Successful response',
    })
    .output(ListPushProvidersResponseSchema),
  postPushProviders: oc
    .route({
      method: 'POST',
      path: '/push_providers',
      tags: ['Push', 'Settings'],
      summary: 'Upsert a push provider',
      description: 'Upsert a push provider for v2 with multi bundle/package support',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(UpsertPushProviderRequestSchema)
    .output(UpsertPushProviderResponseSchema),
  deletePushProvidersTypeName: oc
    .route({
      method: 'DELETE',
      path: '/push_providers/{type}/{name}',
      tags: ['Push', 'Settings'],
      summary: 'Delete a push provider',
      description:
        "Delete a push provider from v2 with multi bundle/package support. v1 isn't supported in this endpoint",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        type: z.enum(['apn', 'firebase', 'huawei', 'xiaomi']).meta({ writeOnly: true }),
        name: z.string().min(1).max(36).meta({ writeOnly: true }),
      }),
    )
    .output(ResponseSchema),
  getQueryBannedUsers: oc
    .route({
      method: 'GET',
      path: '/query_banned_users',
      tags: ['Users', 'Moderation'],
      summary: 'Query Banned Users',
      description: 'Find and filter channel scoped or global user bans',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QueryBannedUsersRequestSchema.exactOptional() }))
    .output(QueryBannedUsersResponseSchema),
  getRateLimits: oc
    .route({
      method: 'GET',
      path: '/rate_limits',
      tags: ['Settings'],
      summary: 'Get rate limits',
      description: 'Get rate limits usage and quotas',
      successDescription: 'Get Rate Limits Response',
    })
    .input(
      z.object({
        server_side: z
          .stringbool()
          .meta({
            description: 'Whether to include server-side platform limits or not',
            writeOnly: true,
          })
          .exactOptional(),
        android: z
          .stringbool()
          .meta({
            description: 'Whether to include Android platform limits or not',
            writeOnly: true,
          })
          .exactOptional(),
        ios: z
          .stringbool()
          .meta({ description: 'Whether to include iOS platform limits or not', writeOnly: true })
          .exactOptional(),
        web: z
          .stringbool()
          .meta({ description: 'Whether to include web platform limits or not', writeOnly: true })
          .exactOptional(),
        endpoints: z
          .string()
          .meta({
            description:
              'Specific endpoints to show limits for, as a comma-separated list of values',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GetRateLimitsResponseSchema),
  getRecipients: oc
    .route({
      method: 'GET',
      path: '/recipients',
      tags: ['Campaigns'],
      summary: 'Query recipients',
      description: 'Query recipients',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QueryRecipientsRequestSchema.exactOptional() }))
    .output(QueryRecipientsResponseSchema),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['Permissions V2'],
      summary: 'List roles',
      description: 'Lists all available roles',
      successDescription: 'Successful response',
    })
    .output(ListRolesResponseSchema),
  postRoles: oc
    .route({
      method: 'POST',
      path: '/roles',
      tags: ['Permissions V2'],
      summary: 'Create role',
      description: 'Creates custom role',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateRoleRequestSchema)
    .output(CreateRoleResponseSchema),
  deleteRolesName: oc
    .route({
      method: 'DELETE',
      path: '/roles/{name}',
      tags: ['Permissions V2'],
      summary: 'Delete role',
      description: 'Deletes custom role',
      successDescription: 'Successful response',
    })
    .input(z.object({ name: z.string().meta({ description: 'Role name', writeOnly: true }) }))
    .output(ResponseSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['Channels', 'Messages'],
      summary: 'Search messages',
      description: 'Search messages across channels',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        payload: SearchRequestSchema.meta({
          description: 'JSON object with search payload',
        }).exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
  getSegments: oc
    .route({
      method: 'GET',
      path: '/segments',
      tags: ['Campaigns'],
      summary: 'Query segments',
      description: 'Query segments',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QuerySegmentsRequestSchema.exactOptional() }))
    .output(QuerySegmentsResponseSchema),
  postSegments: oc
    .route({
      method: 'POST',
      path: '/segments',
      tags: ['Campaigns'],
      summary: 'Create segment',
      description: 'Create a segment',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(CreateSegmentRequestSchema)
    .output(CreateSegmentResponseSchema),
  putSegmentsId: oc
    .route({
      method: 'PUT',
      path: '/segments/{id}',
      tags: ['Campaigns'],
      summary: 'Update segment',
      description: 'Update an existing segment',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string().meta({ writeOnly: true }),
        segment: SegmentUpdateableFieldsRequestSchema,
      }),
    )
    .output(UpdateSegmentResponseSchema),
  deleteSegmentsId: oc
    .route({
      method: 'DELETE',
      path: '/segments/{id}',
      tags: ['Campaigns'],
      summary: 'Delete segment',
      description: 'Delete a segment',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
    .output(DeleteSegmentResponseSchema),
  postSync: oc
    .route({
      method: 'POST',
      path: '/sync',
      tags: ['Channels', 'Events'],
      summary: 'Sync',
      description: 'Returns all events happened since client disconnect in specified channels',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        with_inaccessible_cids: z
          .stringbool()
          .meta({
            description: "If set to true this will add 'inaccessible_cids' to response type",
          })
          .exactOptional(),
        watch: z
          .stringbool()
          .meta({
            description:
              'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
          })
          .exactOptional(),
        client_id: z.string().exactOptional(),
        connection_id: z.string().exactOptional(),
        channel_cids: z
          .array(z.string())
          .meta({ description: 'List of channel CIDs to sync' })
          .exactOptional(),
        last_sync_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date from which synchronization should happen' }),
        user: UserObjectRequestSchema.exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(SyncResponseSchema),
  getTasksId: oc
    .route({
      method: 'GET',
      path: '/tasks/{id}',
      tags: ['Tasks'],
      summary: 'Get status of a task',
      description: 'Gets status of a task',
      successDescription: 'Get Task Response',
    })
    .input(z.object({ id: z.string().meta({ description: 'Task ID', writeOnly: true }) }))
    .output(GetTaskResponseSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Query users',
      description: 'Find and filter users',
      successDescription: 'Successful response',
    })
    .input(z.object({ payload: QueryUsersRequestSchema.exactOptional() }))
    .output(UsersResponseSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Upsert users',
      description: 'Update or create users in bulk',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(UpdateUsersRequestSchema)
    .output(UpdateUsersResponseSchema),
  patchUsers: oc
    .route({
      method: 'PATCH',
      path: '/users',
      tags: ['Users'],
      summary: 'Partially update user',
      description: 'Updates certain fields of the user',
      successDescription: 'Successful response',
    })
    .input(UpdateUserPartialRequestSchema)
    .output(UpdateUsersResponseSchema),
  postUsersDeactivate: oc
    .route({
      method: 'POST',
      path: '/users/deactivate',
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Deactivate users',
      description: 'Deactivate users in batches',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(DeactivateUsersRequestSchema)
    .output(DeactivateUsersResponseSchema),
  postUsersDelete: oc
    .route({
      method: 'POST',
      path: '/users/delete',
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Delete Users',
      description: 'Deletes users and optionally all their belongings asynchronously.',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(DeleteUsersRequestSchema)
    .output(DeleteUsersResponseSchema),
  postUsersReactivate: oc
    .route({
      method: 'POST',
      path: '/users/reactivate',
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Reactivate users',
      description: 'Reactivate users in batches',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(ReactivateUsersRequestSchema)
    .output(ReactivateUsersResponseSchema),
  postUsersRestore: oc
    .route({
      method: 'POST',
      path: '/users/restore',
      tags: ['Users'],
      summary: 'Restore users',
      description: 'Restore soft deleted users',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(RestoreUsersRequestSchema)
    .output(ResponseSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Delete user',
      description:
        "Deletes user and optionally all their belongings. The Endpoint is deprecated, please use 'Delete Users' endpoint instead",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        user_id: z.string().meta({ description: 'ID of user to delete' }),
        mark_messages_deleted: z
          .stringbool()
          .meta({ description: 'Delete user messages' })
          .exactOptional(),
        hard_delete: z
          .stringbool()
          .meta({ description: 'Delete all user data (messages, reactions, etc.)' })
          .exactOptional(),
        delete_conversation_channels: z
          .stringbool()
          .meta({ description: 'Delete all one-to-one channels of the user' })
          .exactOptional(),
      }),
    )
    .output(DeleteUserResponseSchema),
  postUsersUserIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/deactivate',
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Deactivate user',
      description: 'Deactivates user with possibility to activate it back',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        user_id: z.string(),
        created_by_id: z
          .string()
          .meta({ description: 'ID of the user who deactivated the user' })
          .exactOptional(),
        mark_messages_deleted: z
          .boolean()
          .meta({ description: 'Makes messages appear to be deleted' })
          .exactOptional(),
      }),
    )
    .output(DeactivateUserResponseSchema),
  postUsersUserIdEvent: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/event',
      tags: ['Events'],
      summary: 'Send user event',
      description: 'Sends a custom event to a user',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        user_id: z.string().meta({ writeOnly: true }),
        event: UserCustomEventRequestSchema,
      }),
    )
    .output(ResponseSchema),
  getUsersUserIdExport: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/export',
      tags: ['Users'],
      summary: 'Export user',
      description:
        "Exports the user's profile, reactions and messages. Raises an error if a user has more than 10k messages or reactions",
      successDescription: 'Successful response',
    })
    .input(z.object({ user_id: z.string() }))
    .output(ExportUserResponseSchema),
  postUsersUserIdReactivate: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/reactivate',
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Reactivate user',
      description: "Activates user who's been deactivated previously",
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        user_id: z.string(),
        created_by_id: z
          .string()
          .meta({ description: "ID of the user who's reactivating the user" })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Set this field to put new name for the user' })
          .exactOptional(),
        restore_messages: z
          .boolean()
          .meta({ description: 'Restore previously deleted messages' })
          .exactOptional(),
      }),
    )
    .output(ReactivateUserResponseSchema),
}
