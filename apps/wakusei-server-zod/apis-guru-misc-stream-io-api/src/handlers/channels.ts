import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      type: z.string().meta({ description: 'Channel type to interact with', writeOnly: true }),
      id: z.string().meta({ description: 'Channel ID to interact with', writeOnly: true }),
      hard_delete: z.stringbool().exactOptional(),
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
    z.object({
      type: z.string().meta({ writeOnly: true }),
      id: z.string().meta({ writeOnly: true }),
      set: z.record(z.string(), z.any()),
      unset: z.array(z.string()),
      user: UserObjectRequestSchema.exactOptional(),
      user_id: z.string().exactOptional(),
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
    z.object({
      type: z.string().meta({ description: 'Channel type to interact with', writeOnly: true }),
      id: z.string().meta({ description: 'Channel ID to interact with', writeOnly: true }),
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
    z.object({
      type: z.string().meta({ writeOnly: true }),
      id: z.string().meta({ writeOnly: true }),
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
    z.object({
      type: z.string(),
      id: z.string(),
      url: z.string().meta({ description: 'File URL to delete', writeOnly: true }).exactOptional(),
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
    z.object({
      type: z.string().meta({ writeOnly: true }),
      id: z.string().meta({ writeOnly: true }),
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
    z.object({
      type: z.string(),
      id: z.string(),
      url: z.string().meta({ description: 'File URL to delete', writeOnly: true }).exactOptional(),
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
    z.object({
      type: z.string().meta({ writeOnly: true }),
      id: z.string().meta({ writeOnly: true }),
      user: UserObjectRequestSchema.exactOptional(),
      user_id: z.string().exactOptional(),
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
    z.object({
      type: z.string().meta({ writeOnly: true }),
      id: z.string().meta({ writeOnly: true }),
      client_id: z.string().exactOptional(),
      connection_id: z.string().exactOptional(),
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
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
