import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChannelMemberRequestSchema,
  ChannelRequestSchema,
  ChannelStateResponseSchema,
  ChannelsResponseSchema,
  CreateCallResponseSchema,
  DeleteChannelResponseSchema,
  DeleteChannelsRequestSchema,
  DeleteChannelsResponseSchema,
  EventRequestSchema,
  EventResponseSchema,
  FileDeleteResponseSchema,
  FileUploadResponseSchema,
  GetManyMessagesResponseSchema,
  HideChannelResponseSchema,
  ImageUploadResponseSchema,
  MarkChannelsReadRequestSchema,
  MarkReadResponseSchema,
  MessagePaginationParamsRequestSchema,
  MessageRequestSchema,
  MessageWithPendingMetadataResponseSchema,
  PaginationParamsRequestSchema,
  ResponseSchema,
  ShowChannelResponseSchema,
  SortParamRequestSchema,
  StopWatchingResponseSchema,
  TruncateChannelResponseSchema,
  UpdateChannelPartialResponseSchema,
  UpdateChannelResponseSchema,
  UserObjectRequestSchema,
} from '../components'

export const postChannels = os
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
  .output(ChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsDelete = os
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
  .output(DeleteChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsRead = os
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
  .output(MarkReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeQuery = os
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
  .output(ChannelStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeId = os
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
  .output(UpdateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTypeId = os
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
  .output(DeleteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelsTypeId = os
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
  .output(UpdateChannelPartialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdCall = os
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
  .output(CreateCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdEvent = os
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
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdFile = os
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
  .output(FileUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTypeIdFile = os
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
  .output(FileDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdHide = os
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
  .output(HideChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdImage = os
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
  .output(ImageUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTypeIdImage = os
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
  .output(FileDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdMessage = os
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
      'skip_enrich_url?': type('boolean').describe('Do not try to enrich the links within message'),
      'skip_push?': type('boolean').describe('Disables all push notifications for this message'),
    }),
  )
  .output(MessageWithPendingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTypeIdMessages = os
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
  .output(GetManyMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdQuery = os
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
  .output(ChannelStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdRead = os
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
  .output(MarkReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdShow = os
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
  .output(ShowChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdStopWatching = os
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
  .output(StopWatchingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdTruncate = os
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
  .output(TruncateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTypeIdUnread = os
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
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
