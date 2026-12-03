import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountInfoSchema,
  AllMemberResponseSchema,
  AuditLogQueryResponseSchema,
  BanListResultSchema,
  BotWithUserResponseSchema,
  BulkMessageResponseSchema,
  CategorySchema,
  ChannelSchema,
  ChannelUnreadSchema,
  CreateServerLegacyResponseSchema,
  CreateVoiceUserResponseSchema,
  DataAccountDeletionSchema,
  DataChangeEmailSchema,
  DataChangePasswordSchema,
  DataChangeUsernameSchema,
  DataCreateAccountSchema,
  DataCreateBotSchema,
  DataCreateGroupSchema,
  DataCreateServerSchema,
  DataHelloSchema,
  DataLoginSchema,
  DataOnboardSchema,
  DataPasswordResetSchema,
  DataReportContentSchema,
  DataResendVerificationSchema,
  DataSendFriendRequestSchema,
  DataSendPasswordResetSchema,
  DataUserProfileSchema,
  DiscoverRequestSchema,
  EmojiParentSchema,
  EmojiSchema,
  FetchBotResponseSchema,
  FetchServerResponseSchema,
  FieldsBotSchema,
  FieldsChannelSchema,
  FieldsMemberSchema,
  FieldsRoleSchema,
  FieldsServerSchema,
  FieldsUserSchema,
  FieldsWebhookSchema,
  FlagResponseSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InteractionsSchema,
  InviteJoinResponseSchema,
  InviteResponseSchema,
  InviteSchema,
  LegacyServerChannelTypeSchema,
  MFAMethodSchema,
  MFAResponseSchema,
  MFATicketSchema,
  MasqueradeSchema,
  MemberQueryResponseSchema,
  MemberResponseSchema,
  MemberSchema,
  MessageSchema,
  MessageSortSchema,
  MultiFactorStatusSchema,
  MutualResponseSchema,
  NewRoleResponseSchema,
  OptionsFetchSettingsSchema,
  OverrideSchema,
  OwnedBotsResponseSchema,
  PublicBotSchema,
  ReplyIntentSchema,
  ResponseLoginSchema,
  ResponseTotpSecretSchema,
  ResponseVerifySchema,
  ResponseWebhookSchema,
  RevoltConfigSchema,
  RoleSchema,
  SendableEmbedSchema,
  ServerBanSchema,
  ServerSchema,
  SessionInfoSchema,
  SystemMessageChannelsSchema,
  UserProfileSchema,
  UserSchema,
  UserStatusSchema,
  VoiceInformationSchema,
  WebPushSubscriptionSchema,
  WebhookSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Core'],
      summary: 'Query Node',
      description: 'Fetch the server configuration for this Revolt instance.',
    })
    .output(RevoltConfigSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/@me',
      tags: ['User Information'],
      summary: 'Fetch Self',
      description: 'Retrieve your user information.',
    })
    .output(UserSchema),
  getUsersTarget: oc
    .route({
      method: 'GET',
      path: '/users/{target}',
      tags: ['User Information'],
      summary: 'Fetch User',
      description: "Retrieve a user's information.",
    })
    .input(z.object({ target: IdSchema }))
    .output(UserSchema),
  patchUsersTarget: oc
    .route({
      method: 'PATCH',
      path: '/users/{target}',
      tags: ['User Information'],
      summary: 'Edit User',
      description: 'Edit currently authenticated user.',
    })
    .input(
      z.object({
        target: IdSchema,
        display_name: z
          .string()
          .regex(/^[^\u200B\n\r]+$/)
          .min(2)
          .max(32)
          .nullable()
          .meta({ description: 'New display name' })
          .exactOptional(),
        pronouns: z
          .string()
          .min(1)
          .max(24)
          .nullable()
          .meta({ description: 'New pronouns' })
          .exactOptional(),
        avatar: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Attachment Id for avatar' })
          .exactOptional(),
        status: UserStatusSchema.nullable()
          .meta({ description: 'New user status' })
          .exactOptional(),
        profile: DataUserProfileSchema.nullable()
          .meta({ description: 'New user profile data\n\nThis is applied as a partial.' })
          .exactOptional(),
        badges: z
          .int32()
          .nullable()
          .meta({ description: 'Bitfield of user badges' })
          .exactOptional(),
        flags: z.int32().nullable().meta({ description: 'Enum of user flags' }).exactOptional(),
        remove: z
          .array(FieldsUserSchema)
          .default([])
          .meta({ description: 'Fields to remove from user object' })
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  getUsersTargetFlags: oc
    .route({
      method: 'GET',
      path: '/users/{target}/flags',
      tags: ['User Information'],
      summary: 'Fetch User Flags',
      description: "Retrieve a user's flags.",
    })
    .input(z.object({ target: IdSchema }))
    .output(FlagResponseSchema),
  patchUsersMeUsername: oc
    .route({
      method: 'PATCH',
      path: '/users/@me/username',
      tags: ['User Information'],
      summary: 'Change Username',
      description: 'Change your username.',
    })
    .input(DataChangeUsernameSchema)
    .output(UserSchema),
  getUsersTargetDefaultAvatar: oc
    .route({
      method: 'GET',
      path: '/users/{target}/default_avatar',
      tags: ['User Information'],
      summary: 'Fetch Default Avatar',
      description: 'This returns a default avatar based on the given id.',
      successDescription: 'Default Avatar Picture',
    })
    .input(z.object({ target: z.string() })),
  getUsersTargetProfile: oc
    .route({
      method: 'GET',
      path: '/users/{target}/profile',
      tags: ['User Information'],
      summary: 'Fetch User Profile',
      description:
        "Retrieve a user's profile data.\n\nWill fail if you do not have permission to access the other user's profile.",
    })
    .input(z.object({ target: IdSchema }))
    .output(UserProfileSchema),
  getUsersDms: oc
    .route({
      method: 'GET',
      path: '/users/dms',
      tags: ['Direct Messaging'],
      summary: 'Fetch Direct Message Channels',
      description:
        'This fetches your direct messages, including any DM and group DM conversations.',
    })
    .output(z.array(ChannelSchema)),
  getUsersTargetDm: oc
    .route({
      method: 'GET',
      path: '/users/{target}/dm',
      tags: ['Direct Messaging'],
      summary: 'Open Direct Message',
      description:
        'Open a DM with another user.\n\nIf the target is oneself, a saved messages channel is returned.',
    })
    .input(z.object({ target: IdSchema }))
    .output(ChannelSchema),
  getUsersTargetMutual: oc
    .route({
      method: 'GET',
      path: '/users/{target}/mutual',
      tags: ['Relationships'],
      summary: 'Fetch Mutual Friends, Servers, Groups and DMs',
      description: 'Retrieve a list of mutual friends, servers, groups and DMs with another user.',
    })
    .input(z.object({ target: IdSchema }))
    .output(MutualResponseSchema),
  putUsersTargetFriend: oc
    .route({
      method: 'PUT',
      path: '/users/{target}/friend',
      tags: ['Relationships'],
      summary: 'Accept Friend Request',
      description: "Accept another user's friend request.",
    })
    .input(z.object({ target: IdSchema }))
    .output(UserSchema),
  deleteUsersTargetFriend: oc
    .route({
      method: 'DELETE',
      path: '/users/{target}/friend',
      tags: ['Relationships'],
      summary: 'Deny Friend Request / Remove Friend',
      description: "Denies another user's friend request or removes an existing friend.",
    })
    .input(z.object({ target: IdSchema }))
    .output(UserSchema),
  putUsersTargetBlock: oc
    .route({
      method: 'PUT',
      path: '/users/{target}/block',
      tags: ['Relationships'],
      summary: 'Block User',
      description: 'Block another user by their id.',
    })
    .input(z.object({ target: IdSchema }))
    .output(UserSchema),
  deleteUsersTargetBlock: oc
    .route({
      method: 'DELETE',
      path: '/users/{target}/block',
      tags: ['Relationships'],
      summary: 'Unblock User',
      description: 'Unblock another user by their id.',
    })
    .input(z.object({ target: IdSchema }))
    .output(UserSchema),
  postUsersFriend: oc
    .route({
      method: 'POST',
      path: '/users/friend',
      tags: ['Relationships'],
      summary: 'Send Friend Request',
      description: 'Send a friend request to another user.',
    })
    .input(DataSendFriendRequestSchema)
    .output(UserSchema),
  postBotsCreate: oc
    .route({
      method: 'POST',
      path: '/bots/create',
      tags: ['Bots'],
      summary: 'Create Bot',
      description: 'Create a new Revolt bot.',
    })
    .input(DataCreateBotSchema)
    .output(BotWithUserResponseSchema),
  getBotsTargetInvite: oc
    .route({
      method: 'GET',
      path: '/bots/{target}/invite',
      tags: ['Bots'],
      summary: 'Fetch Public Bot',
      description: 'Fetch details of a public (or owned) bot by its id.',
    })
    .input(z.object({ target: IdSchema }))
    .output(PublicBotSchema),
  postBotsTargetInvite: oc
    .route({
      method: 'POST',
      path: '/bots/{target}/invite',
      tags: ['Bots'],
      summary: 'Invite Bot',
      description: 'Invite a bot to a server or group by its id.`',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        target: IdSchema,
        permissions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable(),
          )
          .exactOptional(),
      }),
    ),
  getBotsBotId: oc
    .route({
      method: 'GET',
      path: '/bots/{bot_id}',
      tags: ['Bots'],
      summary: 'Fetch Bot',
      description: 'Fetch details of a bot you own by its id.',
    })
    .input(z.object({ bot_id: IdSchema }))
    .output(FetchBotResponseSchema),
  deleteBotsBotId: oc
    .route({
      method: 'DELETE',
      path: '/bots/{bot_id}',
      tags: ['Bots'],
      summary: 'Delete Bot',
      description: 'Delete a bot by its id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ bot_id: IdSchema })),
  patchBotsBotId: oc
    .route({
      method: 'PATCH',
      path: '/bots/{bot_id}',
      tags: ['Bots'],
      summary: 'Edit Bot',
      description: 'Edit bot details by its id.',
    })
    .input(
      z.object({
        bot_id: IdSchema,
        name: z
          .string()
          .regex(/^(\p{L}|[\d_.-])+$/u)
          .min(2)
          .max(32)
          .nullable()
          .meta({ description: 'Bot username' })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the bot can be added by anyone' })
          .exactOptional(),
        default_permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'The permissions the bot will ask to have upon being invited to a server,',
          })
          .exactOptional(),
        analytics: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          })
          .exactOptional(),
        interactions_url: z
          .string()
          .min(1)
          .max(2048)
          .nullable()
          .meta({ description: 'Interactions URL' })
          .exactOptional(),
        remove: z
          .array(FieldsBotSchema)
          .default([])
          .meta({ description: 'Fields to remove from bot object' })
          .exactOptional(),
      }),
    )
    .output(BotWithUserResponseSchema),
  getBotsMe: oc
    .route({
      method: 'GET',
      path: '/bots/@me',
      tags: ['Bots'],
      summary: 'Fetch Owned Bots',
      description: 'Fetch all of the bots that you have control over.',
    })
    .output(OwnedBotsResponseSchema),
  getBotsBotIdDiscover: oc
    .route({
      method: 'GET',
      path: '/bots/{bot_id}/discover',
      tags: ['Discover'],
      summary: 'Get Discover request status',
      description:
        'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    })
    .input(z.object({ bot_id: IdSchema }))
    .output(DiscoverRequestSchema),
  putBotsBotIdDiscover: oc
    .route({
      method: 'PUT',
      path: '/bots/{bot_id}/discover',
      tags: ['Discover'],
      summary: 'Add bot to Discover',
      description:
        'This puts your bot into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ bot_id: IdSchema })),
  deleteBotsBotIdDiscover: oc
    .route({
      method: 'DELETE',
      path: '/bots/{bot_id}/discover',
      tags: ['Discover'],
      summary: 'Delete Discover request',
      description:
        'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ bot_id: IdSchema })),
  putChannelsTargetAckMessage: oc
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
    .input(z.object({ target: IdSchema, message: IdSchema })),
  getChannelsTarget: oc
    .route({
      method: 'GET',
      path: '/channels/{target}',
      tags: ['Channel Information'],
      summary: 'Fetch Channel',
      description: 'Fetch channel by its id.',
    })
    .input(z.object({ target: IdSchema }))
    .output(ChannelSchema),
  deleteChannelsTarget: oc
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
    ),
  patchChannelsTarget: oc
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
    .output(ChannelSchema),
  getChannelsTargetMembers: oc
    .route({
      method: 'GET',
      path: '/channels/{target}/members',
      tags: ['Groups'],
      summary: 'Fetch Group Members',
      description:
        'Retrieves all users who are part of this group.\n\nThis may not return full user information if users are not friends but have mutual connections.',
    })
    .input(z.object({ target: IdSchema }))
    .output(z.array(UserSchema)),
  postChannelsTargetInvites: oc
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
    .output(InviteSchema),
  getChannelsTargetMessages: oc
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
    .output(BulkMessageResponseSchema),
  postChannelsTargetMessages: oc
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
    .output(MessageSchema),
  postChannelsTargetSearch: oc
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
          .meta({
            description: 'Message sort direction\n\nBy default, it will be sorted by latest.',
          })
          .exactOptional(),
        include_users: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to include user (and member, if server channel) objects' })
          .exactOptional(),
      }),
    )
    .output(BulkMessageResponseSchema),
  postChannelsTargetMessagesMsgPin: oc
    .route({
      method: 'POST',
      path: '/channels/{target}/messages/{msg}/pin',
      tags: ['Messaging'],
      summary: 'Pins a message',
      description: 'Pins a message by its id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema, msg: IdSchema })),
  deleteChannelsTargetMessagesMsgPin: oc
    .route({
      method: 'DELETE',
      path: '/channels/{target}/messages/{msg}/pin',
      tags: ['Messaging'],
      summary: 'Unpins a message',
      description: 'Unpins a message by its id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema, msg: IdSchema })),
  getChannelsTargetMessagesMsg: oc
    .route({
      method: 'GET',
      path: '/channels/{target}/messages/{msg}',
      tags: ['Messaging'],
      summary: 'Fetch Message',
      description: 'Retrieves a message by its id.',
    })
    .input(z.object({ target: IdSchema, msg: IdSchema }))
    .output(MessageSchema),
  deleteChannelsTargetMessagesMsg: oc
    .route({
      method: 'DELETE',
      path: '/channels/{target}/messages/{msg}',
      tags: ['Messaging'],
      summary: 'Delete Message',
      description: "Delete a message you've sent or one you have permission to delete.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema, msg: IdSchema })),
  patchChannelsTargetMessagesMsg: oc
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
    .output(MessageSchema),
  deleteChannelsTargetMessagesBulk: oc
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
    ),
  postChannelsCreate: oc
    .route({
      method: 'POST',
      path: '/channels/create',
      tags: ['Groups'],
      summary: 'Create Group',
      description: 'Create a new group channel.',
    })
    .input(DataCreateGroupSchema)
    .output(ChannelSchema),
  putChannelsGroupIdRecipientsMemberId: oc
    .route({
      method: 'PUT',
      path: '/channels/{group_id}/recipients/{member_id}',
      tags: ['Groups'],
      summary: 'Add Member to Group',
      description: 'Adds another user to the group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ group_id: IdSchema, member_id: IdSchema })),
  deleteChannelsGroupIdRecipientsMemberId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{group_id}/recipients/{member_id}',
      tags: ['Groups'],
      summary: 'Remove Member from Group',
      description: 'Removes a user from the group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ group_id: IdSchema, member_id: IdSchema })),
  postChannelsTargetJoinCall: oc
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
        node: z
          .string()
          .nullable()
          .meta({ description: 'Name of the node to join' })
          .exactOptional(),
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
    .output(CreateVoiceUserResponseSchema),
  putChannelsTargetEndRingTargetUser: oc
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
    .input(z.object({ target: IdSchema, target_user: IdSchema })),
  putChannelsTargetPermissionsRoleId: oc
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
        permissions: OverrideSchema.meta({
          description: 'Allow / deny values to set for this role',
        }),
      }),
    )
    .output(ChannelSchema),
  putChannelsTargetPermissionsDefault: oc
    .route({
      method: 'PUT',
      path: '/channels/{target}/permissions/default',
      tags: ['Channel Permissions'],
      summary: 'Set Default Permission',
      description:
        'Sets permissions for the default role in this channel.\n\nChannel must be a `Group` or `TextChannel`.',
    })
    .input(z.object({ target: IdSchema }))
    .output(ChannelSchema),
  putChannelsTargetMessagesMsgReactionsEmoji: oc
    .route({
      method: 'PUT',
      path: '/channels/{target}/messages/{msg}/reactions/{emoji}',
      tags: ['Interactions'],
      summary: 'Add Reaction to Message',
      description: 'React to a given message.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
  deleteChannelsTargetMessagesMsgReactionsEmoji: oc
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
    ),
  deleteChannelsTargetMessagesMsgReactions: oc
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
    .input(z.object({ target: IdSchema, msg: IdSchema })),
  getChannelsChannelIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/webhooks',
      tags: ['Webhooks'],
      summary: 'Gets all webhooks',
      description: 'Gets all webhooks inside the channel',
    })
    .input(z.object({ channel_id: IdSchema }))
    .output(z.array(WebhookSchema)),
  postChannelsChannelIdWebhooks: oc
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
    .output(WebhookSchema),
  postServersCreate: oc
    .route({
      method: 'POST',
      path: '/servers/create',
      tags: ['Server Information'],
      summary: 'Create Server',
      description: 'Create a new server.',
    })
    .input(DataCreateServerSchema)
    .output(CreateServerLegacyResponseSchema),
  getServersTarget: oc
    .route({
      method: 'GET',
      path: '/servers/{target}',
      tags: ['Server Information'],
      summary: 'Fetch Server',
      description: 'Fetch a server by its id.',
    })
    .input(
      z.object({
        target: IdSchema,
        include_channels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to include channels' }),
          )
          .exactOptional(),
      }),
    )
    .output(FetchServerResponseSchema),
  deleteServersTarget: oc
    .route({
      method: 'DELETE',
      path: '/servers/{target}',
      tags: ['Server Information'],
      summary: 'Delete / Leave Server',
      description: 'Deletes a server if owner otherwise leaves.',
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
    ),
  patchServersTarget: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}',
      tags: ['Server Information'],
      summary: 'Edit Server',
      description: 'Edit a server by its id.',
    })
    .input(
      z.object({
        target: IdSchema,
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Server name' })
          .exactOptional(),
        description: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Server description' })
          .exactOptional(),
        icon: z.string().nullable().meta({ description: 'Attachment Id for icon' }).exactOptional(),
        banner: z
          .string()
          .nullable()
          .meta({ description: 'Attachment Id for banner' })
          .exactOptional(),
        categories: z
          .array(CategorySchema)
          .nullable()
          .meta({ description: 'Category structure for server' })
          .exactOptional(),
        system_messages: SystemMessageChannelsSchema.nullable()
          .meta({ description: 'System message configuration' })
          .exactOptional(),
        flags: z
          .int32()
          .nullable()
          .meta({ description: 'Bitfield of server flags' })
          .exactOptional(),
        discoverable: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
          })
          .exactOptional(),
        analytics: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .meta({ description: 'User id of the new owner' })
          .exactOptional(),
        remove: z
          .array(FieldsServerSchema)
          .default([])
          .meta({ description: 'Fields to remove from server object' })
          .exactOptional(),
      }),
    )
    .output(ServerSchema),
  putServersTargetAck: oc
    .route({
      method: 'PUT',
      path: '/servers/{target}/ack',
      tags: ['Server Information'],
      summary: 'Mark Server As Read',
      description: 'Mark all channels in a server as read.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema })),
  postServersServerChannels: oc
    .route({
      method: 'POST',
      path: '/servers/{server}/channels',
      tags: ['Server Information'],
      summary: 'Create Channel',
      description: 'Create a new Text or Voice channel.',
    })
    .input(
      z.object({
        server: IdSchema,
        type: LegacyServerChannelTypeSchema.default('Text')
          .meta({ description: 'Channel type' })
          .exactOptional(),
        name: z.string().min(1).max(32).meta({ description: 'Channel name' }),
        description: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Channel description' })
          .exactOptional(),
        nsfw: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this channel is age restricted' })
          .exactOptional(),
        voice: VoiceInformationSchema.nullable()
          .meta({ description: 'Voice Information for when this channel is also a voice channel' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema),
  getServersTargetMembers: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/members',
      tags: ['Server Members'],
      summary: 'Fetch Members',
      description: 'Fetch all server members.',
    })
    .input(
      z.object({
        target: IdSchema,
        exclude_offline: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to exclude offline users' }),
          )
          .exactOptional(),
      }),
    )
    .output(AllMemberResponseSchema),
  getServersServerIdMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/servers/{server_id}/members/{member_id}',
      tags: ['Server Members'],
      summary: 'Fetch Member',
      description: 'Retrieve a member.',
    })
    .input(
      z.object({
        server_id: IdSchema,
        member_id: IdSchema,
        roles: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    )
    .output(MemberResponseSchema),
  deleteServersServerIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/servers/{server_id}/members/{member_id}',
      tags: ['Server Members'],
      summary: 'Kick Member',
      description: 'Removes a member from the server.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ server_id: IdSchema, member_id: IdSchema })),
  patchServersServerIdMembersMemberId: oc
    .route({
      method: 'PATCH',
      path: '/servers/{server_id}/members/{member_id}',
      tags: ['Server Members'],
      summary: 'Edit Member',
      description: 'Edit a member by their id.',
    })
    .input(
      z.object({
        server_id: IdSchema,
        member_id: IdSchema,
        nickname: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Member nickname' })
          .exactOptional(),
        pronouns: z
          .string()
          .min(1)
          .max(24)
          .nullable()
          .meta({ description: 'Member pronouns' })
          .exactOptional(),
        avatar: z
          .string()
          .nullable()
          .meta({ description: 'Attachment Id to set for avatar' })
          .exactOptional(),
        roles: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Array of role ids' })
          .exactOptional(),
        timeout: ISO8601TimestampSchema.nullable()
          .meta({ description: 'Timestamp this member is timed out until' })
          .exactOptional(),
        can_publish: z
          .boolean()
          .nullable()
          .meta({ description: 'server-wide voice muted' })
          .exactOptional(),
        can_receive: z
          .boolean()
          .nullable()
          .meta({ description: 'server-wide voice deafened' })
          .exactOptional(),
        voice_channel: z
          .string()
          .nullable()
          .meta({ description: 'voice channel to move to if already in a voice channel' })
          .exactOptional(),
        remove: z
          .array(FieldsMemberSchema)
          .default([])
          .meta({ description: 'Fields to remove from channel object' })
          .exactOptional(),
      }),
    )
    .output(MemberSchema),
  getServersTargetMembersExperimentalQuery: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/members_experimental_query',
      tags: ['Server Members'],
      summary: 'Query members by name',
      description:
        'Query members by a given name, this API is not stable and will be removed in the future.',
    })
    .input(
      z.object({
        target: IdSchema,
        query: z.string().meta({ description: 'String to search for' }),
        experimental_api: z.stringbool().meta({ description: 'Discourage use of this API' }),
      }),
    )
    .output(MemberQueryResponseSchema),
  putServersServerBansTarget: oc
    .route({
      method: 'PUT',
      path: '/servers/{server}/bans/{target}',
      tags: ['Server Members'],
      summary: 'Ban User',
      description: 'Ban a user by their id.',
    })
    .input(
      z.object({
        server: IdSchema,
        target: IdSchema,
        reason: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Ban reason' })
          .exactOptional(),
        delete_message_seconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(604800n))
          .nullable()
          .meta({ description: 'Messages to delete in seconds' })
          .exactOptional(),
      }),
    )
    .output(ServerBanSchema),
  deleteServersServerBansTarget: oc
    .route({
      method: 'DELETE',
      path: '/servers/{server}/bans/{target}',
      tags: ['Server Members'],
      summary: 'Unban user',
      description: "Remove a user's ban.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ server: IdSchema, target: IdSchema })),
  getServersTargetBans: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/bans',
      tags: ['Server Members'],
      summary: 'Fetch Bans',
      description: 'Fetch all bans on a server.',
    })
    .input(z.object({ target: IdSchema }))
    .output(BanListResultSchema),
  getServersTargetInvites: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/invites',
      tags: ['Server Members'],
      summary: 'Fetch Invites',
      description: 'Fetch all server invites.',
    })
    .input(z.object({ target: IdSchema }))
    .output(z.array(InviteSchema)),
  postServersTargetRoles: oc
    .route({
      method: 'POST',
      path: '/servers/{target}/roles',
      tags: ['Server Permissions'],
      summary: 'Create Role',
      description: 'Creates a new server role.',
    })
    .input(
      z.object({
        target: IdSchema,
        name: z.string().min(1).max(32).meta({ description: 'Role name' }),
        rank: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
          })
          .exactOptional(),
      }),
    )
    .output(NewRoleResponseSchema),
  getServersTargetRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/roles/{role_id}',
      tags: ['Server Permissions'],
      summary: 'Fetch Role',
      description: 'Fetch a role by its id.',
    })
    .input(z.object({ target: IdSchema, role_id: z.string() }))
    .output(RoleSchema),
  deleteServersTargetRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/servers/{target}/roles/{role_id}',
      tags: ['Server Permissions'],
      summary: 'Delete Role',
      description: 'Delete a server role by its id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema, role_id: z.string() })),
  patchServersTargetRolesRoleId: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}/roles/{role_id}',
      tags: ['Server Permissions'],
      summary: 'Edit Role',
      description: 'Edit a role by its id.',
    })
    .input(
      z.object({
        target: IdSchema,
        role_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Role name' })
          .exactOptional(),
        colour: z
          .string()
          .regex(
            /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
          )
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Role colour' })
          .exactOptional(),
        hoist: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this role should be displayed separately' })
          .exactOptional(),
        rank: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
          })
          .exactOptional(),
        icon: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Role icon\n\nProvide an Autumn attachment Id.' })
          .exactOptional(),
        remove: z
          .array(FieldsRoleSchema)
          .default([])
          .meta({ description: 'Fields to remove from role object' })
          .exactOptional(),
      }),
    )
    .output(RoleSchema),
  putServersTargetPermissionsRoleId: oc
    .route({
      method: 'PUT',
      path: '/servers/{target}/permissions/{role_id}',
      tags: ['Server Permissions'],
      summary: 'Set Role Permission',
      description: 'Sets permissions for the specified role in the server.',
    })
    .input(
      z.object({
        target: IdSchema,
        role_id: z.string(),
        permissions: OverrideSchema.meta({
          description: 'Allow / deny values for the role in this server.',
        }),
      }),
    )
    .output(ServerSchema),
  putServersTargetPermissionsDefault: oc
    .route({
      method: 'PUT',
      path: '/servers/{target}/permissions/default',
      tags: ['Server Permissions'],
      summary: 'Set Default Permission',
      description: 'Sets permissions for the default role in this server.',
    })
    .input(
      z.object({
        target: IdSchema,
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n)),
      }),
    )
    .output(ServerSchema),
  getServersTargetEmojis: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/emojis',
      tags: ['Server Customisation'],
      summary: 'Fetch Server Emoji',
      description: 'Fetch all emoji on a server.',
    })
    .input(z.object({ target: IdSchema }))
    .output(z.array(EmojiSchema)),
  patchServersTargetRolesRanks: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}/roles/ranks',
      tags: ['Server Permissions'],
      summary: 'Edits server roles ranks',
      description: "Edit's server role's ranks.",
    })
    .input(z.object({ target: IdSchema, ranks: z.array(z.string()) }))
    .output(ServerSchema),
  getServersTargetAuditLogs: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/audit_logs',
      tags: ['Audit Logs'],
      summary: 'Audit Log Query',
      description: "Queries a server's audit logs.",
    })
    .input(
      z.object({
        target: IdSchema,
        user: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Filter by who ran the action' })
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Filter by the action type' }),
          )
          .exactOptional(),
        before: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Entries before a certain entry id' })
          .exactOptional(),
        after: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Entries after a certain entry id' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n).max(100n))
              .nullable()
              .meta({ description: 'Maximum number of entries to fetch' }),
          )
          .exactOptional(),
      }),
    )
    .output(AuditLogQueryResponseSchema),
  getServersServerDiscover: oc
    .route({
      method: 'GET',
      path: '/servers/{server}/discover',
      tags: ['Discover'],
      summary: 'Get Discover request status',
      description:
        'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    })
    .input(z.object({ server: IdSchema }))
    .output(DiscoverRequestSchema),
  putServersServerDiscover: oc
    .route({
      method: 'PUT',
      path: '/servers/{server}/discover',
      tags: ['Discover'],
      summary: 'Add server to Discover',
      description:
        'This puts your server into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ server: IdSchema })),
  deleteServersServerDiscover: oc
    .route({
      method: 'DELETE',
      path: '/servers/{server}/discover',
      tags: ['Discover'],
      summary: 'Delete Discover request',
      description:
        'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ server: IdSchema })),
  getInvitesTarget: oc
    .route({
      method: 'GET',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Fetch Invite',
      description: 'Fetch an invite by its id.',
    })
    .input(z.object({ target: IdSchema }))
    .output(InviteResponseSchema),
  postInvitesTarget: oc
    .route({
      method: 'POST',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Join Invite',
      description: 'Join an invite by its ID',
    })
    .input(z.object({ target: IdSchema }))
    .output(InviteJoinResponseSchema),
  deleteInvitesTarget: oc
    .route({
      method: 'DELETE',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Delete Invite',
      description: 'Delete an invite by its id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ target: IdSchema })),
  getCustomEmojiEmojiId: oc
    .route({
      method: 'GET',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Fetch Emoji',
      description: 'Fetch an emoji by its id.',
    })
    .input(z.object({ emoji_id: IdSchema }))
    .output(EmojiSchema),
  putCustomEmojiEmojiId: oc
    .route({
      method: 'PUT',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Create New Emoji',
      description: 'Create an emoji by its Autumn upload id.',
    })
    .input(
      z.object({
        emoji_id: z.string(),
        name: z
          .string()
          .regex(/^[a-z0-9_]+$/)
          .min(1)
          .max(32)
          .meta({ description: 'Server name' }),
        parent: EmojiParentSchema.meta({ description: 'Parent information' }),
        nsfw: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the emoji is mature' })
          .exactOptional(),
      }),
    )
    .output(EmojiSchema),
  deleteCustomEmojiEmojiId: oc
    .route({
      method: 'DELETE',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Delete Emoji',
      description: 'Delete an emoji by its id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ emoji_id: IdSchema })),
  patchCustomEmojiEmojiId: oc
    .route({
      method: 'PATCH',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Edit Emoji',
      description: 'Edit an emoji by its id.',
    })
    .input(
      z.object({
        emoji_id: IdSchema,
        name: z
          .string()
          .regex(/^[a-z0-9_]+$/)
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Emoji name' })
          .exactOptional(),
      }),
    )
    .output(EmojiSchema),
  postSafetyReport: oc
    .route({
      method: 'POST',
      path: '/safety/report',
      tags: ['User Safety'],
      summary: 'Report Content',
      description: 'Report a piece of content to the moderation team.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataReportContentSchema),
  postAuthAccountCreate: oc
    .route({
      method: 'POST',
      path: '/auth/account/create',
      tags: ['Account'],
      summary: 'Create Account',
      description: 'Create a new account.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataCreateAccountSchema),
  postAuthAccountReverify: oc
    .route({
      method: 'POST',
      path: '/auth/account/reverify',
      tags: ['Account'],
      summary: 'Resend Verification',
      description: 'Resend account creation verification email.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataResendVerificationSchema),
  postAuthAccountDelete: oc.route({
    method: 'POST',
    path: '/auth/account/delete',
    tags: ['Account'],
    summary: 'Delete Account',
    description: 'Request to have an account deleted.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  putAuthAccountDelete: oc
    .route({
      method: 'PUT',
      path: '/auth/account/delete',
      tags: ['Account'],
      summary: 'Confirm Account Deletion',
      description: 'Schedule an account for deletion by confirming the received token.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataAccountDeletionSchema),
  getAuthAccount: oc
    .route({
      method: 'GET',
      path: '/auth/account/',
      tags: ['Account'],
      summary: 'Fetch Account',
      description: 'Fetch account information from the current session.',
    })
    .output(AccountInfoSchema),
  postAuthAccountDisable: oc.route({
    method: 'POST',
    path: '/auth/account/disable',
    tags: ['Account'],
    summary: 'Disable Account',
    description: 'Disable an account.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  patchAuthAccountChangePassword: oc
    .route({
      method: 'PATCH',
      path: '/auth/account/change/password',
      tags: ['Account'],
      summary: 'Change Password',
      description: 'Change the current account password.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataChangePasswordSchema),
  patchAuthAccountChangeEmail: oc
    .route({
      method: 'PATCH',
      path: '/auth/account/change/email',
      tags: ['Account'],
      summary: 'Change Email',
      description: 'Change the associated account email.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataChangeEmailSchema),
  postAuthAccountVerifyCode: oc
    .route({
      method: 'POST',
      path: '/auth/account/verify/{code}',
      tags: ['Account'],
      summary: 'Verify Email',
      description: 'Verify an email address.',
    })
    .input(z.object({ code: z.string() }))
    .output(ResponseVerifySchema),
  postAuthAccountResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/account/reset_password',
      tags: ['Account'],
      summary: 'Send Password Reset',
      description: 'Send an email to reset account password.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataSendPasswordResetSchema),
  patchAuthAccountResetPassword: oc
    .route({
      method: 'PATCH',
      path: '/auth/account/reset_password',
      tags: ['Account'],
      summary: 'Password Reset',
      description: 'Confirm password reset and change the password.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(DataPasswordResetSchema),
  postAuthSessionLogin: oc
    .route({
      method: 'POST',
      path: '/auth/session/login',
      tags: ['Session'],
      summary: 'Login',
      description: 'Login to an account.',
    })
    .input(DataLoginSchema)
    .output(ResponseLoginSchema),
  postAuthSessionLogout: oc.route({
    method: 'POST',
    path: '/auth/session/logout',
    tags: ['Session'],
    summary: 'Logout',
    description: 'Delete current session.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  getAuthSessionAll: oc
    .route({
      method: 'GET',
      path: '/auth/session/all',
      tags: ['Session'],
      summary: 'Fetch Sessions',
      description: 'Fetch all sessions associated with this account.',
    })
    .output(z.array(SessionInfoSchema)),
  deleteAuthSessionAll: oc
    .route({
      method: 'DELETE',
      path: '/auth/session/all',
      tags: ['Session'],
      summary: 'Delete All Sessions',
      description: 'Delete all active sessions, optionally including current one.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        revoke_self: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    ),
  deleteAuthSessionId: oc
    .route({
      method: 'DELETE',
      path: '/auth/session/{id}',
      tags: ['Session'],
      summary: 'Revoke Session',
      description: 'Delete a specific active session.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  patchAuthSessionId: oc
    .route({
      method: 'PATCH',
      path: '/auth/session/{id}',
      tags: ['Session'],
      summary: 'Edit Session',
      description: 'Edit current session information.',
    })
    .input(
      z.object({
        id: z.string(),
        friendly_name: z.string().meta({ description: 'Session friendly name' }),
      }),
    )
    .output(SessionInfoSchema),
  putAuthMfaTicket: oc
    .route({
      method: 'PUT',
      path: '/auth/mfa/ticket',
      tags: ['MFA'],
      summary: 'Create MFA ticket',
      description: 'Create a new MFA ticket or validate an existing one.',
    })
    .input(MFAResponseSchema)
    .output(MFATicketSchema),
  getAuthMfa: oc
    .route({
      method: 'GET',
      path: '/auth/mfa/',
      tags: ['MFA'],
      summary: 'MFA Status',
      description: 'Fetch MFA status of an account.',
    })
    .output(MultiFactorStatusSchema),
  postAuthMfaRecovery: oc
    .route({
      method: 'POST',
      path: '/auth/mfa/recovery',
      tags: ['MFA'],
      summary: 'Fetch Recovery Codes',
      description: 'Fetch recovery codes for an account.',
    })
    .output(z.array(z.string())),
  patchAuthMfaRecovery: oc
    .route({
      method: 'PATCH',
      path: '/auth/mfa/recovery',
      tags: ['MFA'],
      summary: 'Generate Recovery Codes',
      description: 'Re-generate recovery codes for an account.',
    })
    .output(z.array(z.string())),
  getAuthMfaMethods: oc
    .route({
      method: 'GET',
      path: '/auth/mfa/methods',
      tags: ['MFA'],
      summary: 'Get MFA Methods',
      description: 'Fetch available MFA methods.',
    })
    .output(z.array(MFAMethodSchema)),
  postAuthMfaTotp: oc
    .route({
      method: 'POST',
      path: '/auth/mfa/totp',
      tags: ['MFA'],
      summary: 'Generate TOTP Secret',
      description: 'Generate a new secret for TOTP.',
    })
    .output(ResponseTotpSecretSchema),
  putAuthMfaTotp: oc
    .route({
      method: 'PUT',
      path: '/auth/mfa/totp',
      tags: ['MFA'],
      summary: 'Enable TOTP 2FA',
      description: 'Generate a new secret for TOTP.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(MFAResponseSchema),
  deleteAuthMfaTotp: oc.route({
    method: 'DELETE',
    path: '/auth/mfa/totp',
    tags: ['MFA'],
    summary: 'Disable TOTP 2FA',
    description: 'Disable TOTP 2FA for an account.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  getOnboardHello: oc
    .route({
      method: 'GET',
      path: '/onboard/hello',
      tags: ['Onboarding'],
      summary: 'Check Onboarding Status',
      description:
        "This will tell you whether the current account requires onboarding or whether you can continue to send requests as usual. You may skip calling this if you're restoring an existing session.",
    })
    .output(DataHelloSchema),
  postOnboardComplete: oc
    .route({
      method: 'POST',
      path: '/onboard/complete',
      tags: ['Onboarding'],
      summary: 'Complete Onboarding',
      description:
        'This sets a new username, completes onboarding and allows a user to start using Revolt.',
    })
    .input(DataOnboardSchema)
    .output(UserSchema),
  postPolicyAcknowledge: oc.route({
    method: 'POST',
    path: '/policy/acknowledge',
    tags: ['Policy'],
    summary: 'Acknowledge Policy Changes',
    description: 'Accept/acknowledge changes to platform policy.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  postPushSubscribe: oc
    .route({
      method: 'POST',
      path: '/push/subscribe',
      tags: ['Web Push'],
      summary: 'Push Subscribe',
      description:
        'Create a new Web Push subscription.\n\nIf an existing subscription exists on this session, it will be removed.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(WebPushSubscriptionSchema),
  postPushUnsubscribe: oc.route({
    method: 'POST',
    path: '/push/unsubscribe',
    tags: ['Web Push'],
    summary: 'Unsubscribe',
    description: 'Remove the Web Push subscription associated with the current session.',
    successStatus: 204,
    successDescription: 'Success',
  }),
  postSyncSettingsFetch: oc
    .route({
      method: 'POST',
      path: '/sync/settings/fetch',
      tags: ['Sync'],
      summary: 'Fetch Settings',
      description:
        'Fetch settings from server filtered by keys.\n\nThis will return an object with the requested keys, each value is a tuple of `(timestamp, value)`, the value is the previously uploaded data.',
    })
    .input(OptionsFetchSettingsSchema)
    .output(
      z.record(
        z.string(),
        z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .length(2),
      ),
    ),
  postSyncSettingsSet: oc
    .route({
      method: 'POST',
      path: '/sync/settings/set',
      tags: ['Sync'],
      summary: 'Set Settings',
      description: 'Upload data to save to settings.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        timestamp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
              }),
          )
          .exactOptional(),
      }),
    ),
  getSyncUnreads: oc
    .route({
      method: 'GET',
      path: '/sync/unreads',
      tags: ['Sync'],
      summary: 'Fetch Unreads',
      description: 'Fetch information about unread state on channels.',
    })
    .output(z.array(ChannelUnreadSchema)),
  deleteWebhooksWebhookIdTokenMessageId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_id}/{token}/{message_id}',
      tags: ['Webhooks'],
      summary: 'Deletes a webhook message',
      description: 'Deletes a message sent by a webhook',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema })),
  patchWebhooksWebhookIdTokenMessageId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}/{token}/{message_id}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook message',
      description: 'Edits a message sent by a webhook',
    })
    .input(
      z.object({
        webhook_id: IdSchema,
        token: z.string(),
        message_id: IdSchema,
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
    .output(MessageSchema),
  getWebhooksWebhookIdToken: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook with a token',
    })
    .input(z.object({ webhook_id: IdSchema, token: z.string() }))
    .output(WebhookSchema),
  postWebhooksWebhookIdToken: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Executes a webhook',
      description: 'Executes a webhook and sends a message',
    })
    .input(
      z.object({
        webhook_id: IdSchema,
        token: z.string(),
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
    .output(MessageSchema),
  deleteWebhooksWebhookIdToken: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook with a token',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ webhook_id: IdSchema, token: z.string() })),
  patchWebhooksWebhookIdToken: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook with a token',
    })
    .input(
      z.object({
        webhook_id: IdSchema,
        token: z.string(),
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Webhook name' })
          .exactOptional(),
        avatar: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Avatar ID' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: 'Webhook permissions' })
          .exactOptional(),
        remove: z
          .array(FieldsWebhookSchema)
          .default([])
          .meta({ description: 'Fields to remove from webhook' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook',
    })
    .input(z.object({ webhook_id: IdSchema }))
    .output(ResponseWebhookSchema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ webhook_id: IdSchema })),
  patchWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook',
    })
    .input(
      z.object({
        webhook_id: IdSchema,
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Webhook name' })
          .exactOptional(),
        avatar: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Avatar ID' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: 'Webhook permissions' })
          .exactOptional(),
        remove: z
          .array(FieldsWebhookSchema)
          .default([])
          .meta({ description: 'Fields to remove from webhook' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  postWebhooksWebhookIdTokenGithub: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhook_id}/{token}/github',
      tags: ['Webhooks'],
      summary: 'Executes a webhook specific to github',
      description:
        'Executes a webhook specific to github and sends a message containing the relevant info about the event',
    })
    .input(z.object({ webhook_id: IdSchema, token: z.string() })),
}
