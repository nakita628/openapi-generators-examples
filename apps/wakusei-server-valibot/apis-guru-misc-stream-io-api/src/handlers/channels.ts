import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
      filter_conditions: v.optional(v.record(v.string(), v.any())),
      limit: v.optional(v.pipe(v.number(), v.description('Number of channels to limit'))),
      member_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('Number of members to limit'),
        ),
      ),
      message_limit: v.optional(
        v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Number of messages to limit')),
      ),
      offset: v.optional(v.pipe(v.number(), v.description('Channel pagination offset'))),
      presence: v.optional(v.boolean()),
      sort: v.pipe(v.array(SortParamRequestSchema), v.description('List of sort parameters')),
      state: v.optional(
        v.pipe(v.boolean(), v.description('Whether to update channel state or not')),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
      watch: v.optional(
        v.pipe(v.boolean(), v.description('Whether to start watching found channels or not')),
      ),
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
    v.object({
      type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Channel type'),
        v.metadata({ writeOnly: true }),
      ),
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
      data: v.optional(ChannelRequestSchema),
      members: v.optional(PaginationParamsRequestSchema),
      messages: v.optional(MessagePaginationParamsRequestSchema),
      presence: v.optional(v.pipe(v.boolean(), v.description('Fetch user presence info'))),
      state: v.optional(v.pipe(v.boolean(), v.description('Refresh channel state'))),
      watch: v.optional(v.pipe(v.boolean(), v.description('Start watching the channel'))),
      watchers: v.optional(PaginationParamsRequestSchema),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      accept_invite: v.optional(
        v.pipe(v.boolean(), v.description('Set to `true` to accept the invite')),
      ),
      add_members: v.optional(
        v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description('List of user IDs to add to the channel'),
        ),
      ),
      add_moderators: v.pipe(
        v.array(v.string()),
        v.description('List of user IDs to make channel moderators'),
      ),
      assign_roles: v.optional(
        v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description(
            'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
          ),
        ),
      ),
      cooldown: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(120)),
          v.description('Sets cool down period for the channel in seconds'),
        ),
      ),
      data: v.optional(ChannelRequestSchema),
      demote_moderators: v.pipe(
        v.array(v.string()),
        v.description('List of user IDs to take away moderators status from'),
      ),
      hide_history: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Set to `true` to hide channel's history when adding new members"),
        ),
      ),
      invites: v.optional(
        v.pipe(
          v.array(ChannelMemberRequestSchema),
          v.description('List of user IDs to invite to the channel'),
        ),
      ),
      message: v.optional(MessageRequestSchema),
      reject_invite: v.optional(
        v.pipe(v.boolean(), v.description('Set to `true` to reject the invite')),
      ),
      remove_members: v.pipe(
        v.array(v.string()),
        v.description('List of user IDs to remove from the channel'),
      ),
      skip_push: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When `message` is set disables all push notifications for it'),
        ),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Channel type to interact with'),
        v.metadata({ writeOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Channel ID to interact with'),
        v.metadata({ writeOnly: true }),
      ),
      hard_delete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      set: v.record(v.string(), v.any()),
      unset: v.array(v.string()),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      options: v.optional(v.record(v.string(), v.any())),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(
        v.pipe(v.string(), v.description('**Server-side only**. User ID which server acts upon')),
      ),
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
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Channel type to interact with'),
        v.metadata({ writeOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Channel ID to interact with'),
        v.metadata({ writeOnly: true }),
      ),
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
  .input(
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    }),
  )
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
    v.object({
      type: v.string(),
      id: v.string(),
      url: v.optional(
        v.pipe(v.string(), v.description('File URL to delete'), v.metadata({ writeOnly: true })),
      ),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      clear_history: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to clear message history of the channel or not'),
        ),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
  .input(
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    }),
  )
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
    v.object({
      type: v.string(),
      id: v.string(),
      url: v.optional(
        v.pipe(v.string(), v.description('File URL to delete'), v.metadata({ writeOnly: true })),
      ),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      force_moderation: v.optional(
        v.pipe(v.boolean(), v.description('Enable moderation on server-side requests')),
      ),
      is_pending_message: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Make the message a pending message. This message will not be viewable to others until it is committed.',
          ),
        ),
      ),
      message: MessageRequestSchema,
      pending_message_metadata: v.optional(v.record(v.string(), v.string())),
      skip_enrich_url: v.optional(
        v.pipe(v.boolean(), v.description('Do not try to enrich the links within message')),
      ),
      skip_push: v.optional(
        v.pipe(v.boolean(), v.description('Disables all push notifications for this message')),
      ),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      ids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('List of comma-separated IDs'),
        ),
      ),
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
    v.object({
      type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Channel type'),
        v.metadata({ writeOnly: true }),
      ),
      id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Channel ID'),
        v.metadata({ writeOnly: true }),
      ),
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
      data: v.optional(ChannelRequestSchema),
      members: v.optional(PaginationParamsRequestSchema),
      messages: v.optional(MessagePaginationParamsRequestSchema),
      presence: v.optional(v.pipe(v.boolean(), v.description('Fetch user presence info'))),
      state: v.optional(v.pipe(v.boolean(), v.description('Refresh channel state'))),
      watch: v.optional(v.pipe(v.boolean(), v.description('Start watching the channel'))),
      watchers: v.optional(PaginationParamsRequestSchema),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      message_id: v.optional(
        v.pipe(
          v.string(),
          v.description('ID of the message that is considered last read by client'),
        ),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      hard_delete: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Permanently delete channel data (messages, reactions, etc.)'),
        ),
      ),
      message: v.optional(MessageRequestSchema),
      skip_push: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When `message` is set disables all push notifications for it'),
        ),
      ),
      truncated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
          ),
        ),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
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
    v.object({
      type: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      message_id: v.pipe(
        v.string(),
        v.description('ID of the message from where the channel is marked unread'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
