import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ target: IdSchema, message: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTarget = os
  .route({
    method: 'GET',
    path: '/channels/{target}',
    tags: ['Channel Information'],
    summary: 'Fetch Channel',
    description: 'Fetch channel by its id.',
  })
  .input(v.object({ target: IdSchema }))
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
    v.object({
      target: IdSchema,
      leave_silently: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Whether to not send a leave message'),
        ),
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
    v.object({
      target: IdSchema,
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Channel name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Channel description'),
        ),
      ),
      owner: v.optional(v.pipe(v.nullable(v.string()), v.description('Group owner'))),
      icon: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Icon\n\nProvide an Autumn attachment Id.'),
        ),
      ),
      nsfw: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is age-restricted')),
      ),
      archived: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is archived')),
      ),
      voice: v.optional(
        v.pipe(
          v.nullable(VoiceInformationSchema),
          v.description('Voice Information for voice channels'),
        ),
      ),
      slowmode: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
              v.maxValue(21600n),
            ),
          ),
          v.description("The channel's slow mode delay in seconds, up to 6 hours"),
        ),
      ),
      remove: v.optional(
        v.pipe(
          v.optional(v.array(FieldsChannelSchema), []),
          v.description('Fields to remove from channel'),
        ),
      ),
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
  .input(v.object({ target: IdSchema }))
  .output(v.array(UserSchema))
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
    v.object({
      target: IdSchema,
      max_uses: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
          ),
          v.description('Maximum number of times this invite can be used'),
        ),
      ),
      expires: v.optional(
        v.pipe(
          v.nullable(ISO8601TimestampSchema),
          v.description('Number of seconds until this invite expires'),
        ),
      ),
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
    v.object({
      target: IdSchema,
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(100n),
              ),
            ),
          ),
          v.description(
            'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Message id before which messages should be fetched'),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Message id after which messages should be fetched'),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(MessageSortSchema),
          ),
          v.description('Message sort direction'),
        ),
      ),
      nearby: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description(
            "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
          ),
        ),
      ),
      include_users: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Whether to include user (and member, if server channel) objects'),
        ),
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
    v.object({
      target: IdSchema,
      nonce: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          v.description(
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          ),
        ),
      ),
      content: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
          v.description('Message content to send'),
        ),
      ),
      attachments: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Attachments to include in message')),
      ),
      replies: v.optional(
        v.pipe(v.nullable(v.array(ReplyIntentSchema)), v.description('Messages to reply to')),
      ),
      embeds: v.optional(
        v.pipe(
          v.nullable(v.array(SendableEmbedSchema)),
          v.description(
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
          ),
        ),
      ),
      masquerade: v.optional(
        v.pipe(v.nullable(MasqueradeSchema), v.description('Masquerade to apply to this message')),
      ),
      interactions: v.optional(
        v.pipe(
          v.nullable(InteractionsSchema),
          v.description('Information about how this message should be interacted with'),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          ),
          v.description(
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
          ),
        ),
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
    v.object({
      target: IdSchema,
      query: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          v.description(
            'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
          ),
        ),
      ),
      pinned: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether to only search for pinned messages, cannot be sent with `query`.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
          ),
          v.description('Maximum number of messages to fetch'),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Message id before which messages should be fetched'),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Message id after which messages should be fetched'),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(MessageSortSchema, 'Relevance'),
          v.description('Message sort direction\n\nBy default, it will be sorted by latest.'),
        ),
      ),
      include_users: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether to include user (and member, if server channel) objects'),
        ),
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
  .input(v.object({ target: IdSchema, msg: IdSchema }))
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
  .input(v.object({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsTargetMessagesMsg = os
  .route({
    method: 'GET',
    path: '/channels/{target}/messages/{msg}',
    tags: ['Messaging'],
    summary: 'Fetch Message',
    description: 'Retrieves a message by its id.',
  })
  .input(v.object({ target: IdSchema, msg: IdSchema }))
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
  .input(v.object({ target: IdSchema, msg: IdSchema }))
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
    v.object({
      target: IdSchema,
      msg: IdSchema,
      content: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('New message content'),
        ),
      ),
      embeds: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.array(SendableEmbedSchema), v.minLength(0), v.maxLength(10))),
          v.description('Embeds to include in the message'),
        ),
      ),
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
    v.object({
      target: IdSchema,
      ids: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
        v.description('Message IDs'),
      ),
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
  .input(v.object({ group_id: IdSchema, member_id: IdSchema }))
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
  .input(v.object({ group_id: IdSchema, member_id: IdSchema }))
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
    v.object({
      target: IdSchema,
      node: v.optional(v.pipe(v.nullable(v.string()), v.description('Name of the node to join'))),
      force_disconnect: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
          ),
        ),
      ),
      recipients: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
          ),
        ),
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
  .input(v.object({ target: IdSchema, target_user: IdSchema }))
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
    v.object({
      target: IdSchema,
      role_id: v.string(),
      permissions: v.pipe(
        OverrideSchema,
        v.description('Allow / deny values to set for this role'),
      ),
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
  .input(v.object({ target: IdSchema }))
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
  .input(v.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema }))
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
    v.object({
      target: IdSchema,
      msg: IdSchema,
      emoji: IdSchema,
      user_id: v.optional(
        v.pipe(v.nullable(v.string()), v.description("Remove a specific user's reaction")),
      ),
      remove_all: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Remove all reactions'),
        ),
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
  .input(v.object({ target: IdSchema, msg: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdWebhooks = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/webhooks',
    tags: ['Webhooks'],
    summary: 'Gets all webhooks',
    description: 'Gets all webhooks inside the channel',
  })
  .input(v.object({ channel_id: IdSchema }))
  .output(v.array(WebhookSchema))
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
    v.object({
      channel_id: IdSchema,
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      avatar: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)))),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
