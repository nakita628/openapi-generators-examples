import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ target: IdSchema, message: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTarget = os
  .route({
    method: 'GET',
    path: '/channels/{target}',
    tags: ['Channel Information'],
    summary: 'Fetch Channel',
    description: 'Fetch channel by its id.',
  })
  .input(type({ target: IdSchema }))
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
    type({
      target: IdSchema,
      'leave_silently?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to not send a leave message'),
      ),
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
    type({
      target: IdSchema,
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Channel name'),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .or('null')
        .describe('Channel description'),
      'owner?': type('string | null').describe('Group owner'),
      'icon?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Icon\n\nProvide an Autumn attachment Id.'),
      'nsfw?': type('boolean | null').describe('Whether this channel is age-restricted'),
      'archived?': type('boolean | null').describe('Whether this channel is archived'),
      'voice?': type(VoiceInformationSchema)
        .or('null')
        .describe('Voice Information for voice channels'),
      'slowmode?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 21600n || ctx.mustBe('at most 21600')),
      )
        .or('null')
        .describe("The channel's slow mode delay in seconds, up to 6 hours"),
      'remove?': type(FieldsChannelSchema).array().describe('Fields to remove from channel'),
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
  .input(type({ target: IdSchema }))
  .output(type(UserSchema).array())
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
    type({
      target: IdSchema,
      'max_uses?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      )
        .or('null')
        .describe('Maximum number of times this invite can be used'),
      'expires?': type(ISO8601TimestampSchema)
        .or('null')
        .describe('Number of seconds until this invite expires'),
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
    type({
      target: IdSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        )
          .or('null')
          .describe(
            'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
          ),
      ),
      'before?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Message id before which messages should be fetched'),
      'after?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Message id after which messages should be fetched'),
      'sort?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageSortSchema).or('null').describe('Message sort direction'),
      ),
      'nearby?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe(
          "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
        ),
      'include_users?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to include user (and member, if server channel) objects'),
      ),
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
    type({
      target: IdSchema,
      'nonce?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      )
        .or('null')
        .describe(
          'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
        ),
      'content?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
        ),
      )
        .or('null')
        .describe('Message content to send'),
      'attachments?': type('string[] | null').describe('Attachments to include in message'),
      'replies?': type(type(ReplyIntentSchema).array()).or('null').describe('Messages to reply to'),
      'embeds?': type(type(SendableEmbedSchema).array())
        .or('null')
        .describe(
          'Embeds to include in message\n\nText embed content contributes to the content length cap',
        ),
      'masquerade?': type(MasqueradeSchema)
        .or('null')
        .describe('Masquerade to apply to this message'),
      'interactions?': type(InteractionsSchema)
        .or('null')
        .describe('Information about how this message should be interacted with'),
      'flags?': type(
        'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
      ).describe(
        'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
      ),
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
    type({
      target: IdSchema,
      'query?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      )
        .or('null')
        .describe(
          'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
        ),
      'pinned?': type('boolean | null').describe(
        'Whether to only search for pinned messages, cannot be sent with `query`.',
      ),
      'limit?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      )
        .or('null')
        .describe('Maximum number of messages to fetch'),
      'before?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Message id before which messages should be fetched'),
      'after?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Message id after which messages should be fetched'),
      'sort?': MessageSortSchema.describe(
        'Message sort direction\n\nBy default, it will be sorted by latest.',
      ),
      'include_users?': type('boolean | null').describe(
        'Whether to include user (and member, if server channel) objects',
      ),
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
  .input(type({ target: IdSchema, msg: IdSchema }))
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
  .input(type({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTargetMessagesMsg = os
  .route({
    method: 'GET',
    path: '/channels/{target}/messages/{msg}',
    tags: ['Messaging'],
    summary: 'Fetch Message',
    description: 'Retrieves a message by its id.',
  })
  .input(type({ target: IdSchema, msg: IdSchema }))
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
  .input(type({ target: IdSchema, msg: IdSchema }))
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
    type({
      target: IdSchema,
      msg: IdSchema,
      'content?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('New message content'),
      'embeds?': type(type(type(SendableEmbedSchema).array()).and(type('0 <= unknown[] <= 10')))
        .or('null')
        .describe('Embeds to include in the message'),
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
    type({
      target: IdSchema,
      ids: type('string[]').and(type('1 <= unknown[] <= 100')).describe('Message IDs'),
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
  .input(type({ group_id: IdSchema, member_id: IdSchema }))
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
  .input(type({ group_id: IdSchema, member_id: IdSchema }))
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
    type({
      target: IdSchema,
      'node?': type('string | null').describe('Name of the node to join'),
      'force_disconnect?': type('boolean | null').describe(
        'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
      ),
      'recipients?': type('string[] | null').describe(
        'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
      ),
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
  .input(type({ target: IdSchema, target_user: IdSchema }))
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
    type({
      target: IdSchema,
      role_id: type('string'),
      permissions: OverrideSchema.describe('Allow / deny values to set for this role'),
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
  .input(type({ target: IdSchema }))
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
  .input(type({ target: IdSchema, msg: IdSchema, emoji: IdSchema }))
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
    type({
      target: IdSchema,
      msg: IdSchema,
      emoji: IdSchema,
      'user_id?': type('string | null').describe("Remove a specific user's reaction"),
      'remove_all?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Remove all reactions'),
      ),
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
  .input(type({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdWebhooks = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/webhooks',
    tags: ['Webhooks'],
    summary: 'Gets all webhooks',
    description: 'Gets all webhooks inside the channel',
  })
  .input(type({ channel_id: IdSchema }))
  .output(type(WebhookSchema).array())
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
    type({
      channel_id: IdSchema,
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'avatar?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
