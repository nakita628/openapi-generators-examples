import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ name: type('string').describe('Block list name') }))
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
    .input(type({ name: type('string'), 'Name?': type('string'), 'words?': type('string[]') }))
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
    .input(type({ name: type('string').describe('Block list name') }))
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
      type({
        call_id: type('string'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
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
    .input(type({ 'payload?': QueryCampaignsRequestSchema }))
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
    .input(type({ id: type('string'), campaign: CampaignUpdateableFieldsRequestSchema }))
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
      type({
        id: type('string'),
        'recipients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), 'scheduled_for?': type('number >= 0') }))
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), users: type('string[]') }))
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
      type({
        'client_id?': type('string'),
        'connection_id?': type('string'),
        'filter_conditions?': type({ '[string]': 'unknown' }),
        'limit?': type('number').describe('Number of channels to limit'),
        'member_limit?': type('number >= 0 & number <= 100').describe('Number of members to limit'),
        'message_limit?': type('number >= 0').describe('Number of messages to limit'),
        'offset?': type('number').describe('Channel pagination offset'),
        'presence?': type('boolean'),
        sort: type(SortParamRequestSchema).array().describe('List of sort parameters'),
        'state?': type('boolean').describe('Whether to update channel state or not'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
        'watch?': type('boolean').describe('Whether to start watching found channels or not'),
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
      type({
        type: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Channel type'),
        'client_id?': type('string'),
        'connection_id?': type('string'),
        'data?': ChannelRequestSchema,
        'members?': PaginationParamsRequestSchema,
        'messages?': MessagePaginationParamsRequestSchema,
        'presence?': type('boolean').describe('Fetch user presence info'),
        'state?': type('boolean').describe('Refresh channel state'),
        'watch?': type('boolean').describe('Start watching the channel'),
        'watchers?': PaginationParamsRequestSchema,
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
      type({
        type: type('string'),
        id: type('string'),
        'accept_invite?': type('boolean').describe('Set to `true` to accept the invite'),
        'add_members?': type(ChannelMemberRequestSchema)
          .array()
          .describe('List of user IDs to add to the channel'),
        add_moderators: type('string[]').describe('List of user IDs to make channel moderators'),
        'assign_roles?': type(ChannelMemberRequestSchema)
          .array()
          .describe(
            'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
          ),
        'cooldown?': type('number >= 0 & number <= 120').describe(
          'Sets cool down period for the channel in seconds',
        ),
        'data?': ChannelRequestSchema,
        demote_moderators: type('string[]').describe(
          'List of user IDs to take away moderators status from',
        ),
        'hide_history?': type('boolean').describe(
          "Set to `true` to hide channel's history when adding new members",
        ),
        'invites?': type(ChannelMemberRequestSchema)
          .array()
          .describe('List of user IDs to invite to the channel'),
        'message?': MessageRequestSchema,
        'reject_invite?': type('boolean').describe('Set to `true` to reject the invite'),
        remove_members: type('string[]').describe('List of user IDs to remove from the channel'),
        'skip_push?': type('boolean').describe(
          'When `message` is set disables all push notifications for it',
        ),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
      type({
        type: type('string').describe('Channel type to interact with'),
        id: type('string').describe('Channel ID to interact with'),
        'hard_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        type: type('string'),
        id: type('string'),
        set: type({ '[string]': 'unknown' }),
        unset: type('string[]'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
      type({
        type: type('string'),
        id: type('string'),
        'options?': type({ '[string]': 'unknown' }),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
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
      type({
        type: type('string').describe('Channel type to interact with'),
        id: type('string').describe('Channel ID to interact with'),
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
    .input(type({ type: type('string'), id: type('string') }))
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
      type({
        type: type('string'),
        id: type('string'),
        'url?': type('string').describe('File URL to delete'),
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
      type({
        type: type('string'),
        id: type('string'),
        'clear_history?': type('boolean').describe(
          'Whether to clear message history of the channel or not',
        ),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
    .input(type({ type: type('string'), id: type('string') }))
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
      type({
        type: type('string'),
        id: type('string'),
        'url?': type('string').describe('File URL to delete'),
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
      type({
        type: type('string'),
        id: type('string'),
        'force_moderation?': type('boolean').describe('Enable moderation on server-side requests'),
        'is_pending_message?': type('boolean').describe(
          'Make the message a pending message. This message will not be viewable to others until it is committed.',
        ),
        message: MessageRequestSchema,
        'pending_message_metadata?': type({ '[string]': 'string' }),
        'skip_enrich_url?': type('boolean').describe(
          'Do not try to enrich the links within message',
        ),
        'skip_push?': type('boolean').describe('Disables all push notifications for this message'),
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
      type({
        type: type('string'),
        id: type('string'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('List of comma-separated IDs'),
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
      type({
        type: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Channel type'),
        id: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Channel ID'),
        'client_id?': type('string'),
        'connection_id?': type('string'),
        'data?': ChannelRequestSchema,
        'members?': PaginationParamsRequestSchema,
        'messages?': MessagePaginationParamsRequestSchema,
        'presence?': type('boolean').describe('Fetch user presence info'),
        'state?': type('boolean').describe('Refresh channel state'),
        'watch?': type('boolean').describe('Start watching the channel'),
        'watchers?': PaginationParamsRequestSchema,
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
      type({
        type: type('string'),
        id: type('string'),
        'message_id?': type('string').describe(
          'ID of the message that is considered last read by client',
        ),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
      type({
        type: type('string'),
        id: type('string'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
      type({
        type: type('string'),
        id: type('string'),
        'client_id?': type('string'),
        'connection_id?': type('string'),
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
      type({
        type: type('string'),
        id: type('string'),
        'hard_delete?': type('boolean').describe(
          'Permanently delete channel data (messages, reactions, etc.)',
        ),
        'message?': MessageRequestSchema,
        'skip_push?': type('boolean').describe(
          'When `message` is set disables all push notifications for it',
        ),
        'truncated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
        ),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
      type({
        type: type('string'),
        id: type('string'),
        message_id: type('string').describe(
          'ID of the message from where the channel is marked unread',
        ),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
    .input(type({ name: type('string').describe('Channel type name') }))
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
      type({
        name: type('string'),
        'NameFromPath?': type('string'),
        automod: type("'disabled' | 'simple' | 'AI'"),
        'automod_behavior?': type("'flag' | 'block'"),
        'automod_thresholds?': ThresholdsRequestSchema,
        'blocklist?': type('string'),
        'blocklist_behavior?': type("'flag' | 'block'"),
        'commands?': type('string[]').describe('List of commands that channel supports'),
        'connect_events?': type('boolean'),
        'custom_events?': type('boolean'),
        'grants?': type({ '[string]': 'string[]' }),
        'max_message_length?': type('number <= 20000'),
        'message_retention?': type('string'),
        'mutes?': type('boolean'),
        'permissions?': type(PolicyRequestSchema).array(),
        'push_notifications?': type('boolean'),
        'quotes?': type('boolean'),
        'reactions?': type('boolean'),
        'read_events?': type('boolean'),
        'reminders?': type('boolean'),
        'replies?': type('boolean'),
        'search?': type('boolean'),
        'typing_events?': type('boolean'),
        'uploads?': type('boolean'),
        'url_enrichment?': type('boolean'),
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
    .input(type({ name: type('string').describe('Channel type name') }))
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
    .input(type({ name: type('string') }))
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
      type({
        name: type('string').describe('Unique command name'),
        'Name?': type('string'),
        'args?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Arguments help text, shown in commands auto-completion'),
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Description, shown in commands auto-completion'),
        'set?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Set name used for grouping commands'),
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
    .input(type({ name: type('string') }))
    .output(DeleteCommandResponseSchema),
  getConnect: oc
    .route({
      method: 'GET',
      path: '/connect',
      tags: ['Users'],
      summary: 'Connect (WebSocket)',
      description: 'Establishes WebSocket connection for user',
    })
    .input(type({ 'json?': ConnectRequestSchema })),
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
      type({
        'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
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
      type({
        'id?': type('string').describe('Device ID to delete'),
        'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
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
    .input(type({ id: type('string').describe('Task ID') }))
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
    .input(type({ id: type('string') }))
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
      type({
        'json?': ConnectRequestSchema,
        'connection_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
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
    .input(type({ 'payload?': QueryMembersRequestSchema }))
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
    .input(type({ id: type('string').describe('Message ID') }))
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
      type({
        id: type('string'),
        message: MessageRequestSchema,
        'pending_message_metadata?': type({ '[string]': 'string' }),
        'skip_enrich_url?': type('boolean').describe(
          'Do not try to enrich the links within message',
        ),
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
      type({
        id: type('string'),
        set: type({ '[string]': 'unknown' }).describe('Sets new field values'),
        'skip_enrich_url?': type('boolean').describe(
          'Do not try to enrich the links within message',
        ),
        unset: type('string[]').describe('Array of field names to unset'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
      type({
        id: type('string').describe('Message ID to delete'),
        'hard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Delete all message reactions and replies as well'),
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
      type({
        id: type('string').describe('Message ID'),
        'ID?': type('string'),
        form_data: type({ '[string]': 'string' }).describe('Data to execute command with'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string').describe('Message ID to send reaction for'),
        'ID?': type('string'),
        'enforce_unique?': type('boolean').describe(
          'Whether to replace all existing user reactions',
        ),
        reaction: ReactionRequestSchema,
        'skip_push?': type('boolean').describe('Skips any mobile push notifications'),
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
      type({
        id: type('string').describe('Message ID to remove reaction from'),
        type: type('string').describe('Reaction type to remove'),
        'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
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
      type({
        id: type('string').describe('Message ID'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Number of records to return'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Number of records to offset'),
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
      type({
        id: type('string'),
        language: type
          .enumerated(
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
          )
          .describe('Language to translate message to'),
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
      type({
        parent_id: type('string').describe('ID of a message which replies to return'),
        'id_gte?': type('string'),
        'id_gt?': type('string'),
        'id_lte?': type('string'),
        'id_lt?': type('string'),
        'created_at_after_or_equal?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_before_or_equal?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id_around?': type('string'),
        'created_at_around?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
      type({ 'target_user_id?': type('string'), 'type?': type('string'), 'id?': type('string') }),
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
    .input(type({ 'payload?': QueryMessageFlagsRequestSchema }))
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
    .input(type({ 'url?': type('string').describe('URL to be scraped') }))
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
    .input(type({ id: type('string').describe('Permission ID') }))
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
      type({
        type: type("'apn' | 'firebase' | 'huawei' | 'xiaomi'"),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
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
    .input(type({ 'payload?': QueryBannedUsersRequestSchema }))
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
      type({
        'server_side?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include server-side platform limits or not'),
        'android?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include Android platform limits or not'),
        'ios?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include iOS platform limits or not'),
        'web?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include web platform limits or not'),
        'endpoints?': type('string').describe(
          'Specific endpoints to show limits for, as a comma-separated list of values',
        ),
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
    .input(type({ 'payload?': QueryRecipientsRequestSchema }))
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
    .input(type({ name: type('string').describe('Role name') }))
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
    .input(type({ 'payload?': SearchRequestSchema.describe('JSON object with search payload') }))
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
    .input(type({ 'payload?': QuerySegmentsRequestSchema }))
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
    .input(type({ id: type('string'), segment: SegmentUpdateableFieldsRequestSchema }))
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
    .input(type({ id: type('string') }))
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
      type({
        'with_inaccessible_cids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("If set to true this will add 'inaccessible_cids' to response type"),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
          ),
        'client_id?': type('string'),
        'connection_id?': type('string'),
        'channel_cids?': type('string[]').describe('List of channel CIDs to sync'),
        last_sync_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date from which synchronization should happen'),
        'user?': UserObjectRequestSchema,
        'user_id?': type('string'),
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
    .input(type({ id: type('string').describe('Task ID') }))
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
    .input(type({ 'payload?': QueryUsersRequestSchema }))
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
      type({
        user_id: type('string').describe('ID of user to delete'),
        'mark_messages_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Delete user messages'),
        'hard_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Delete all user data (messages, reactions, etc.)'),
        'delete_conversation_channels?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Delete all one-to-one channels of the user'),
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
      type({
        user_id: type('string'),
        'created_by_id?': type('string').describe('ID of the user who deactivated the user'),
        'mark_messages_deleted?': type('boolean').describe('Makes messages appear to be deleted'),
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
    .input(type({ user_id: type('string'), event: UserCustomEventRequestSchema }))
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
    .input(type({ user_id: type('string') }))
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
      type({
        user_id: type('string'),
        'created_by_id?': type('string').describe("ID of the user who's reactivating the user"),
        'name?': type('string').describe('Set this field to put new name for the user'),
        'restore_messages?': type('boolean').describe('Restore previously deleted messages'),
      }),
    )
    .output(ReactivateUserResponseSchema),
}
