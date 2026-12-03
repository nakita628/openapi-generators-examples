import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BulkMessageResponseSchema,
  ChannelSchema,
  CreateVoiceUserResponseSchema,
  DataCreateGroupSchema,
  FieldsChannelSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InteractionsSchema,
  InviteSchema,
  MasqueradeSchema,
  MessageSchema,
  MessageSortSchema,
  OverrideSchema,
  ReplyIntentSchema,
  SendableEmbedSchema,
  UserSchema,
  VoiceInformationSchema,
  WebhookSchema,
} from '../components'

export const putChannelsTargetAckMessage = os
  .route({
    method: 'PUT',
    path: '/channels/{target}/ack/{message}',
    tags: ['Messaging'],
    summary: 'Acknowledge Message',
    description:
      "Lets the server and all other clients know that we've seen this message id in this channel.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, message: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTarget = os
  .route({
    method: 'GET',
    path: '/channels/{target}',
    tags: ['Channel Information'],
    summary: 'Fetch Channel',
    description: 'Fetch channel by its id.',
  })
  .input(z.object({ target: IdSchema }))
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTarget = os
  .route({
    method: 'DELETE',
    path: '/channels/{target}',
    tags: ['Channel Information'],
    summary: 'Close Channel',
    description: 'Deletes a server channel, leaves a group or closes a group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: IdSchema,
      leave_silently: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Whether to not send a leave message' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelsTarget = os
  .route({
    method: 'PATCH',
    path: '/channels/{target}',
    tags: ['Channel Information'],
    summary: 'Edit Channel',
    description: 'Edit a channel object by its id.',
  })
  .input(
    z.object({
      target: IdSchema,
      name: z
        .string()
        .min(1)
        .max(32)
        .nullable()
        .meta({ description: 'Channel name' })
        .exactOptional(),
      description: z
        .string()
        .min(0)
        .max(1024)
        .nullable()
        .meta({ description: 'Channel description' })
        .exactOptional(),
      owner: z.string().nullable().meta({ description: 'Group owner' }).exactOptional(),
      icon: z
        .string()
        .min(1)
        .max(128)
        .nullable()
        .meta({ description: 'Icon\n\nProvide an Autumn attachment Id.' })
        .exactOptional(),
      nsfw: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether this channel is age-restricted' })
        .exactOptional(),
      archived: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether this channel is archived' })
        .exactOptional(),
      voice: VoiceInformationSchema.nullable()
        .meta({ description: 'Voice Information for voice channels' })
        .exactOptional(),
      slowmode: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n).max(21600n))
        .nullable()
        .meta({ description: "The channel's slow mode delay in seconds, up to 6 hours" })
        .exactOptional(),
      remove: z
        .array(FieldsChannelSchema)
        .default([])
        .meta({ description: 'Fields to remove from channel' })
        .exactOptional(),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTargetMembers = os
  .route({
    method: 'GET',
    path: '/channels/{target}/members',
    tags: ['Groups'],
    summary: 'Fetch Group Members',
    description:
      'Retrieves all users who are part of this group.\n\nThis may not return full user information if users are not friends but have mutual connections.',
  })
  .input(z.object({ target: IdSchema }))
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTargetInvites = os
  .route({
    method: 'POST',
    path: '/channels/{target}/invites',
    tags: ['Channel Invites'],
    summary: 'Create Invite',
    description: 'Creates an invite to this channel.\n\nChannel must be a `TextChannel`.',
  })
  .input(
    z.object({
      target: IdSchema,
      max_uses: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(1n).max(100n))
        .nullable()
        .meta({ description: 'Maximum number of times this invite can be used' })
        .exactOptional(),
      expires: ISO8601TimestampSchema.nullable()
        .meta({ description: 'Number of seconds until this invite expires' })
        .exactOptional(),
    }),
  )
  .output(InviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTargetMessages = os
  .route({
    method: 'GET',
    path: '/channels/{target}/messages',
    tags: ['Messaging'],
    summary: 'Fetch Messages',
    description: 'Fetch multiple messages.',
  })
  .input(
    z.object({
      target: IdSchema,
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64().min(1n).max(100n))
            .nullable()
            .meta({
              description:
                'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            }),
        )
        .exactOptional(),
      before: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Message id before which messages should be fetched' })
        .exactOptional(),
      after: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Message id after which messages should be fetched' })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          MessageSortSchema.nullable().meta({ description: 'Message sort direction' }),
        )
        .exactOptional(),
      nearby: z
        .string()
        .length(26)
        .nullable()
        .meta({
          description:
            "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
        })
        .exactOptional(),
      include_users: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Whether to include user (and member, if server channel) objects',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(BulkMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTargetMessages = os
  .route({
    method: 'POST',
    path: '/channels/{target}/messages',
    tags: ['Messaging'],
    summary: 'Send Message',
    description: 'Sends a message to the given channel.',
  })
  .input(
    z.object({
      target: IdSchema,
      nonce: z
        .string()
        .min(1)
        .max(64)
        .nullable()
        .meta({
          description:
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
        })
        .exactOptional(),
      content: z
        .string()
        .min(0)
        .nullable()
        .meta({ description: 'Message content to send' })
        .exactOptional(),
      attachments: z
        .array(z.string())
        .nullable()
        .meta({ description: 'Attachments to include in message' })
        .exactOptional(),
      replies: z
        .array(ReplyIntentSchema)
        .nullable()
        .meta({ description: 'Messages to reply to' })
        .exactOptional(),
      embeds: z
        .array(SendableEmbedSchema)
        .nullable()
        .meta({
          description:
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
        })
        .exactOptional(),
      masquerade: MasqueradeSchema.nullable()
        .meta({ description: 'Masquerade to apply to this message' })
        .exactOptional(),
      interactions: InteractionsSchema.nullable()
        .meta({ description: 'Information about how this message should be interacted with' })
        .exactOptional(),
      flags: z
        .uint32()
        .min(0)
        .nullable()
        .meta({
          description:
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
        })
        .exactOptional(),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTargetSearch = os
  .route({
    method: 'POST',
    path: '/channels/{target}/search',
    tags: ['Messaging'],
    summary: 'Search for Messages',
    description: 'This route searches for messages within the given parameters.',
  })
  .input(
    z.object({
      target: IdSchema,
      query: z
        .string()
        .min(1)
        .max(64)
        .nullable()
        .meta({
          description:
            'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
        })
        .exactOptional(),
      pinned: z
        .boolean()
        .nullable()
        .meta({
          description: 'Whether to only search for pinned messages, cannot be sent with `query`.',
        })
        .exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(100n))
        .nullable()
        .meta({ description: 'Maximum number of messages to fetch' })
        .exactOptional(),
      before: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Message id before which messages should be fetched' })
        .exactOptional(),
      after: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Message id after which messages should be fetched' })
        .exactOptional(),
      sort: MessageSortSchema.default('Relevance')
        .meta({ description: 'Message sort direction\n\nBy default, it will be sorted by latest.' })
        .exactOptional(),
      include_users: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether to include user (and member, if server channel) objects' })
        .exactOptional(),
    }),
  )
  .output(BulkMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTargetMessagesMsgPin = os
  .route({
    method: 'POST',
    path: '/channels/{target}/messages/{msg}/pin',
    tags: ['Messaging'],
    summary: 'Pins a message',
    description: 'Pins a message by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTargetMessagesMsgPin = os
  .route({
    method: 'DELETE',
    path: '/channels/{target}/messages/{msg}/pin',
    tags: ['Messaging'],
    summary: 'Unpins a message',
    description: 'Unpins a message by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTargetMessagesMsg = os
  .route({
    method: 'GET',
    path: '/channels/{target}/messages/{msg}',
    tags: ['Messaging'],
    summary: 'Fetch Message',
    description: 'Retrieves a message by its id.',
  })
  .input(z.object({ target: IdSchema, msg: IdSchema }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTargetMessagesMsg = os
  .route({
    method: 'DELETE',
    path: '/channels/{target}/messages/{msg}',
    tags: ['Messaging'],
    summary: 'Delete Message',
    description: "Delete a message you've sent or one you have permission to delete.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelsTargetMessagesMsg = os
  .route({
    method: 'PATCH',
    path: '/channels/{target}/messages/{msg}',
    tags: ['Messaging'],
    summary: 'Edit Message',
    description: "Edits a message that you've previously sent.",
  })
  .input(
    z.object({
      target: IdSchema,
      msg: IdSchema,
      content: z
        .string()
        .min(1)
        .nullable()
        .meta({ description: 'New message content' })
        .exactOptional(),
      embeds: z
        .array(SendableEmbedSchema)
        .min(0)
        .max(10)
        .nullable()
        .meta({ description: 'Embeds to include in the message' })
        .exactOptional(),
    }),
  )
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTargetMessagesBulk = os
  .route({
    method: 'DELETE',
    path: '/channels/{target}/messages/bulk',
    tags: ['Messaging'],
    summary: 'Bulk Delete Messages',
    description:
      "Delete multiple messages you've sent or one you have permission to delete.\n\nThis will always require `ManageMessages` permission regardless of whether you own the message or not.\n\nMessages must have been sent within the past 1 week.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: IdSchema,
      ids: z.array(z.string()).min(1).max(100).meta({ description: 'Message IDs' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsCreate = os
  .route({
    method: 'POST',
    path: '/channels/create',
    tags: ['Groups'],
    summary: 'Create Group',
    description: 'Create a new group channel.',
  })
  .input(DataCreateGroupSchema)
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsGroupIdRecipientsMemberId = os
  .route({
    method: 'PUT',
    path: '/channels/{group_id}/recipients/{member_id}',
    tags: ['Groups'],
    summary: 'Add Member to Group',
    description: 'Adds another user to the group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ group_id: IdSchema, member_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsGroupIdRecipientsMemberId = os
  .route({
    method: 'DELETE',
    path: '/channels/{group_id}/recipients/{member_id}',
    tags: ['Groups'],
    summary: 'Remove Member from Group',
    description: 'Removes a user from the group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ group_id: IdSchema, member_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsTargetJoinCall = os
  .route({
    method: 'POST',
    path: '/channels/{target}/join_call',
    tags: ['Voice'],
    summary: 'Join Call',
    description: 'Asks the voice server for a token to join the call.',
  })
  .input(
    z.object({
      target: IdSchema,
      node: z.string().nullable().meta({ description: 'Name of the node to join' }).exactOptional(),
      force_disconnect: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
        })
        .exactOptional(),
      recipients: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateVoiceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsTargetEndRingTargetUser = os
  .route({
    method: 'PUT',
    path: '/channels/{target}/end_ring/{target_user}',
    tags: ['Voice'],
    summary: 'Stop Ring',
    description:
      'Stops ringing a specific user in a dm call. You must be in the call to use this endpoint, returns NotConnected otherwise. Only valid in DM/Group channels, will return NoEffect in servers. Returns NotFound if the user is not in the dm/group channel',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, target_user: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsTargetPermissionsRoleId = os
  .route({
    method: 'PUT',
    path: '/channels/{target}/permissions/{role_id}',
    tags: ['Channel Permissions'],
    summary: 'Set Role Permission',
    description:
      'Sets permissions for the specified role in this channel.\n\nChannel must be a `TextChannel`.',
  })
  .input(
    z.object({
      target: IdSchema,
      role_id: z.string(),
      permissions: OverrideSchema.meta({ description: 'Allow / deny values to set for this role' }),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsTargetPermissionsDefault = os
  .route({
    method: 'PUT',
    path: '/channels/{target}/permissions/default',
    tags: ['Channel Permissions'],
    summary: 'Set Default Permission',
    description:
      'Sets permissions for the default role in this channel.\n\nChannel must be a `Group` or `TextChannel`.',
  })
  .input(z.object({ target: IdSchema }))
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsTargetMessagesMsgReactionsEmoji = os
  .route({
    method: 'PUT',
    path: '/channels/{target}/messages/{msg}/reactions/{emoji}',
    tags: ['Interactions'],
    summary: 'Add Reaction to Message',
    description: 'React to a given message.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTargetMessagesMsgReactionsEmoji = os
  .route({
    method: 'DELETE',
    path: '/channels/{target}/messages/{msg}/reactions/{emoji}',
    tags: ['Interactions'],
    summary: 'Remove Reaction(s) to Message',
    description:
      "Remove your own, someone else's or all of a given reaction.\n\nRequires `ManageMessages` if changing others' reactions.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: IdSchema,
      msg: IdSchema,
      emoji: IdSchema,
      user_id: z
        .string()
        .nullable()
        .meta({ description: "Remove a specific user's reaction" })
        .exactOptional(),
      remove_all: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Remove all reactions' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsTargetMessagesMsgReactions = os
  .route({
    method: 'DELETE',
    path: '/channels/{target}/messages/{msg}/reactions',
    tags: ['Interactions'],
    summary: 'Remove All Reactions from Message',
    description:
      "Remove your own, someone else's or all of a given reaction.\n\nRequires `ManageMessages` permission.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdWebhooks = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/webhooks',
    tags: ['Webhooks'],
    summary: 'Gets all webhooks',
    description: 'Gets all webhooks inside the channel',
  })
  .input(z.object({ channel_id: IdSchema }))
  .output(z.array(WebhookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelIdWebhooks = os
  .route({
    method: 'POST',
    path: '/channels/{channel_id}/webhooks',
    tags: ['Webhooks'],
    summary: 'Creates a webhook',
    description: 'Creates a webhook which 3rd party platforms can use to send messages',
  })
  .input(
    z.object({
      channel_id: IdSchema,
      name: z.string().min(1).max(32),
      avatar: z.string().min(1).max(128).nullable().exactOptional(),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
