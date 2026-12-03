import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ target: IdSchema }))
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
      type({
        target: IdSchema,
        'display_name?': type(
          type('string')
            .and(/^[^\u200B\n\r]+$/)
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('New display name'),
        'pronouns?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
        )
          .or('null')
          .describe('New pronouns'),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Attachment Id for avatar'),
        'status?': type(UserStatusSchema).or('null').describe('New user status'),
        'profile?': type(DataUserProfileSchema)
          .or('null')
          .describe('New user profile data\n\nThis is applied as a partial.'),
        'badges?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Bitfield of user badges'),
        'flags?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Enum of user flags'),
        'remove?': type(FieldsUserSchema).array().describe('Fields to remove from user object'),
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
    .input(type({ target: IdSchema }))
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
    .input(type({ target: type('string') })),
  getUsersTargetProfile: oc
    .route({
      method: 'GET',
      path: '/users/{target}/profile',
      tags: ['User Information'],
      summary: 'Fetch User Profile',
      description:
        "Retrieve a user's profile data.\n\nWill fail if you do not have permission to access the other user's profile.",
    })
    .input(type({ target: IdSchema }))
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
    .output(type(ChannelSchema).array()),
  getUsersTargetDm: oc
    .route({
      method: 'GET',
      path: '/users/{target}/dm',
      tags: ['Direct Messaging'],
      summary: 'Open Direct Message',
      description:
        'Open a DM with another user.\n\nIf the target is oneself, a saved messages channel is returned.',
    })
    .input(type({ target: IdSchema }))
    .output(ChannelSchema),
  getUsersTargetMutual: oc
    .route({
      method: 'GET',
      path: '/users/{target}/mutual',
      tags: ['Relationships'],
      summary: 'Fetch Mutual Friends, Servers, Groups and DMs',
      description: 'Retrieve a list of mutual friends, servers, groups and DMs with another user.',
    })
    .input(type({ target: IdSchema }))
    .output(MutualResponseSchema),
  putUsersTargetFriend: oc
    .route({
      method: 'PUT',
      path: '/users/{target}/friend',
      tags: ['Relationships'],
      summary: 'Accept Friend Request',
      description: "Accept another user's friend request.",
    })
    .input(type({ target: IdSchema }))
    .output(UserSchema),
  deleteUsersTargetFriend: oc
    .route({
      method: 'DELETE',
      path: '/users/{target}/friend',
      tags: ['Relationships'],
      summary: 'Deny Friend Request / Remove Friend',
      description: "Denies another user's friend request or removes an existing friend.",
    })
    .input(type({ target: IdSchema }))
    .output(UserSchema),
  putUsersTargetBlock: oc
    .route({
      method: 'PUT',
      path: '/users/{target}/block',
      tags: ['Relationships'],
      summary: 'Block User',
      description: 'Block another user by their id.',
    })
    .input(type({ target: IdSchema }))
    .output(UserSchema),
  deleteUsersTargetBlock: oc
    .route({
      method: 'DELETE',
      path: '/users/{target}/block',
      tags: ['Relationships'],
      summary: 'Unblock User',
      description: 'Unblock another user by their id.',
    })
    .input(type({ target: IdSchema }))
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
    .input(type({ target: IdSchema }))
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
      type({
        target: IdSchema,
        'permissions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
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
    .input(type({ bot_id: IdSchema }))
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
    .input(type({ bot_id: IdSchema })),
  patchBotsBotId: oc
    .route({
      method: 'PATCH',
      path: '/bots/{bot_id}',
      tags: ['Bots'],
      summary: 'Edit Bot',
      description: 'Edit bot details by its id.',
    })
    .input(
      type({
        bot_id: IdSchema,
        'name?': type(
          type('string')
            .and(/^(\p{L}|[\d_.-])+$/u)
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Bot username'),
        'public?': type('boolean | null').describe('Whether the bot can be added by anyone'),
        'default_permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The permissions the bot will ask to have upon being invited to a server,'),
        'analytics?': type('boolean | null').describe(
          'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        ),
        'interactions_url?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
        )
          .or('null')
          .describe('Interactions URL'),
        'remove?': type(FieldsBotSchema).array().describe('Fields to remove from bot object'),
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
    .input(type({ bot_id: IdSchema }))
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
    .input(type({ bot_id: IdSchema })),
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
    .input(type({ bot_id: IdSchema })),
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
    .input(type({ target: IdSchema, message: IdSchema })),
  getChannelsTarget: oc
    .route({
      method: 'GET',
      path: '/channels/{target}',
      tags: ['Channel Information'],
      summary: 'Fetch Channel',
      description: 'Fetch channel by its id.',
    })
    .input(type({ target: IdSchema }))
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
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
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
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 21600n || ctx.mustBe('at most 21600')),
        )
          .or('null')
          .describe("The channel's slow mode delay in seconds, up to 6 hours"),
        'remove?': type(FieldsChannelSchema).array().describe('Fields to remove from channel'),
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
    .input(type({ target: IdSchema }))
    .output(type(UserSchema).array()),
  postChannelsTargetInvites: oc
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
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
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
        'replies?': type(type(ReplyIntentSchema).array())
          .or('null')
          .describe('Messages to reply to'),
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
    .input(type({ target: IdSchema, msg: IdSchema })),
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
    .input(type({ target: IdSchema, msg: IdSchema })),
  getChannelsTargetMessagesMsg: oc
    .route({
      method: 'GET',
      path: '/channels/{target}/messages/{msg}',
      tags: ['Messaging'],
      summary: 'Fetch Message',
      description: 'Retrieves a message by its id.',
    })
    .input(type({ target: IdSchema, msg: IdSchema }))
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
    .input(type({ target: IdSchema, msg: IdSchema })),
  patchChannelsTargetMessagesMsg: oc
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
      type({
        target: IdSchema,
        ids: type('string[]').and(type('1 <= unknown[] <= 100')).describe('Message IDs'),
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
    .input(type({ group_id: IdSchema, member_id: IdSchema })),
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
    .input(type({ group_id: IdSchema, member_id: IdSchema })),
  postChannelsTargetJoinCall: oc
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
    .input(type({ target: IdSchema, target_user: IdSchema })),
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
      type({
        target: IdSchema,
        role_id: type('string'),
        permissions: OverrideSchema.describe('Allow / deny values to set for this role'),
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
    .input(type({ target: IdSchema }))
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
    .input(type({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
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
    .input(type({ target: IdSchema, msg: IdSchema })),
  getChannelsChannelIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/webhooks',
      tags: ['Webhooks'],
      summary: 'Gets all webhooks',
      description: 'Gets all webhooks inside the channel',
    })
    .input(type({ channel_id: IdSchema }))
    .output(type(WebhookSchema).array()),
  postChannelsChannelIdWebhooks: oc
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
      type({
        target: IdSchema,
        'include_channels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to include channels'),
        ),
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
      type({
        target: IdSchema,
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Server name'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Server description'),
        'icon?': type('string | null').describe('Attachment Id for icon'),
        'banner?': type('string | null').describe('Attachment Id for banner'),
        'categories?': type(type(CategorySchema).array())
          .or('null')
          .describe('Category structure for server'),
        'system_messages?': type(SystemMessageChannelsSchema)
          .or('null')
          .describe('System message configuration'),
        'flags?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Bitfield of server flags'),
        'discoverable?': type('boolean | null').describe(
          'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
        ),
        'analytics?': type('boolean | null').describe(
          'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        ),
        'owner?': type('string | null').describe('User id of the new owner'),
        'remove?': type(FieldsServerSchema).array().describe('Fields to remove from server object'),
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
    .input(type({ target: IdSchema })),
  postServersServerChannels: oc
    .route({
      method: 'POST',
      path: '/servers/{server}/channels',
      tags: ['Server Information'],
      summary: 'Create Channel',
      description: 'Create a new Text or Voice channel.',
    })
    .input(
      type({
        server: IdSchema,
        'type?': LegacyServerChannelTypeSchema.describe('Channel type'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Channel name'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Channel description'),
        'nsfw?': type('boolean | null').describe('Whether this channel is age restricted'),
        'voice?': type(VoiceInformationSchema)
          .or('null')
          .describe('Voice Information for when this channel is also a voice channel'),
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
      type({
        target: IdSchema,
        'exclude_offline?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to exclude offline users'),
        ),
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
      type({
        server_id: IdSchema,
        member_id: IdSchema,
        'roles?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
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
    .input(type({ server_id: IdSchema, member_id: IdSchema })),
  patchServersServerIdMembersMemberId: oc
    .route({
      method: 'PATCH',
      path: '/servers/{server_id}/members/{member_id}',
      tags: ['Server Members'],
      summary: 'Edit Member',
      description: 'Edit a member by their id.',
    })
    .input(
      type({
        server_id: IdSchema,
        member_id: IdSchema,
        'nickname?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Member nickname'),
        'pronouns?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
        )
          .or('null')
          .describe('Member pronouns'),
        'avatar?': type('string | null').describe('Attachment Id to set for avatar'),
        'roles?': type('string[] | null').describe('Array of role ids'),
        'timeout?': type(ISO8601TimestampSchema)
          .or('null')
          .describe('Timestamp this member is timed out until'),
        'can_publish?': type('boolean | null').describe('server-wide voice muted'),
        'can_receive?': type('boolean | null').describe('server-wide voice deafened'),
        'voice_channel?': type('string | null').describe(
          'voice channel to move to if already in a voice channel',
        ),
        'remove?': type(FieldsMemberSchema)
          .array()
          .describe('Fields to remove from channel object'),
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
      type({
        target: IdSchema,
        query: type('string').describe('String to search for'),
        experimental_api: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Discourage use of this API'),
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
      type({
        server: IdSchema,
        target: IdSchema,
        'reason?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Ban reason'),
        'delete_message_seconds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800')),
        )
          .or('null')
          .describe('Messages to delete in seconds'),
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
    .input(type({ server: IdSchema, target: IdSchema })),
  getServersTargetBans: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/bans',
      tags: ['Server Members'],
      summary: 'Fetch Bans',
      description: 'Fetch all bans on a server.',
    })
    .input(type({ target: IdSchema }))
    .output(BanListResultSchema),
  getServersTargetInvites: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/invites',
      tags: ['Server Members'],
      summary: 'Fetch Invites',
      description: 'Fetch all server invites.',
    })
    .input(type({ target: IdSchema }))
    .output(type(InviteSchema).array()),
  postServersTargetRoles: oc
    .route({
      method: 'POST',
      path: '/servers/{target}/roles',
      tags: ['Server Permissions'],
      summary: 'Create Role',
      description: 'Creates a new server role.',
    })
    .input(
      type({
        target: IdSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Role name'),
        'rank?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
          ),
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
    .input(type({ target: IdSchema, role_id: type('string') }))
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
    .input(type({ target: IdSchema, role_id: type('string') })),
  patchServersTargetRolesRoleId: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}/roles/{role_id}',
      tags: ['Server Permissions'],
      summary: 'Edit Role',
      description: 'Edit a role by its id.',
    })
    .input(
      type({
        target: IdSchema,
        role_id: type('string'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Role name'),
        'colour?': type(
          type('string')
            .and(
              /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
            )
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Role colour'),
        'hoist?': type('boolean | null').describe(
          'Whether this role should be displayed separately',
        ),
        'rank?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
          ),
        'icon?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Role icon\n\nProvide an Autumn attachment Id.'),
        'remove?': type(FieldsRoleSchema).array().describe('Fields to remove from role object'),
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
      type({
        target: IdSchema,
        role_id: type('string'),
        permissions: OverrideSchema.describe('Allow / deny values for the role in this server.'),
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
      type({
        target: IdSchema,
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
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
    .input(type({ target: IdSchema }))
    .output(type(EmojiSchema).array()),
  patchServersTargetRolesRanks: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}/roles/ranks',
      tags: ['Server Permissions'],
      summary: 'Edits server roles ranks',
      description: "Edit's server role's ranks.",
    })
    .input(type({ target: IdSchema, ranks: type('string[]') }))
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
      type({
        target: IdSchema,
        'user?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who ran the action'),
        'type?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Filter by the action type'),
        ),
        'before?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Entries before a certain entry id'),
        'after?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Entries after a certain entry id'),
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
            .describe('Maximum number of entries to fetch'),
        ),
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
    .input(type({ server: IdSchema }))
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
    .input(type({ server: IdSchema })),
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
    .input(type({ server: IdSchema })),
  getInvitesTarget: oc
    .route({
      method: 'GET',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Fetch Invite',
      description: 'Fetch an invite by its id.',
    })
    .input(type({ target: IdSchema }))
    .output(InviteResponseSchema),
  postInvitesTarget: oc
    .route({
      method: 'POST',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Join Invite',
      description: 'Join an invite by its ID',
    })
    .input(type({ target: IdSchema }))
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
    .input(type({ target: IdSchema })),
  getCustomEmojiEmojiId: oc
    .route({
      method: 'GET',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Fetch Emoji',
      description: 'Fetch an emoji by its id.',
    })
    .input(type({ emoji_id: IdSchema }))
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
      type({
        emoji_id: type('string'),
        name: type('string')
          .and(/^[a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Server name'),
        parent: EmojiParentSchema.describe('Parent information'),
        'nsfw?': type('boolean').describe('Whether the emoji is mature'),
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
    .input(type({ emoji_id: IdSchema })),
  patchCustomEmojiEmojiId: oc
    .route({
      method: 'PATCH',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Edit Emoji',
      description: 'Edit an emoji by its id.',
    })
    .input(
      type({
        emoji_id: IdSchema,
        'name?': type(
          type('string')
            .and(/^[a-z0-9_]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Emoji name'),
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
    .input(type({ code: type('string') }))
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
    .output(type(SessionInfoSchema).array()),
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
      type({
        'revoke_self?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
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
    .input(type({ id: type('string') })),
  patchAuthSessionId: oc
    .route({
      method: 'PATCH',
      path: '/auth/session/{id}',
      tags: ['Session'],
      summary: 'Edit Session',
      description: 'Edit current session information.',
    })
    .input(
      type({ id: type('string'), friendly_name: type('string').describe('Session friendly name') }),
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
    .output(type('string[]')),
  patchAuthMfaRecovery: oc
    .route({
      method: 'PATCH',
      path: '/auth/mfa/recovery',
      tags: ['MFA'],
      summary: 'Generate Recovery Codes',
      description: 'Re-generate recovery codes for an account.',
    })
    .output(type('string[]')),
  getAuthMfaMethods: oc
    .route({
      method: 'GET',
      path: '/auth/mfa/methods',
      tags: ['MFA'],
      summary: 'Get MFA Methods',
      description: 'Fetch available MFA methods.',
    })
    .output(type(MFAMethodSchema).array()),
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
      type({
        '[string]': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('unknown[] == 2')),
      }),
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
      type({
        'timestamp?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
        ),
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
    .output(type(ChannelUnreadSchema).array()),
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
    .input(type({ webhook_id: IdSchema, token: type('string'), message_id: IdSchema })),
  patchWebhooksWebhookIdTokenMessageId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}/{token}/{message_id}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook message',
      description: 'Edits a message sent by a webhook',
    })
    .input(
      type({
        webhook_id: IdSchema,
        token: type('string'),
        message_id: IdSchema,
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
    .output(MessageSchema),
  getWebhooksWebhookIdToken: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook with a token',
    })
    .input(type({ webhook_id: IdSchema, token: type('string') }))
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
      type({
        webhook_id: IdSchema,
        token: type('string'),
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
        'replies?': type(type(ReplyIntentSchema).array())
          .or('null')
          .describe('Messages to reply to'),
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
    .input(type({ webhook_id: IdSchema, token: type('string') })),
  patchWebhooksWebhookIdToken: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook with a token',
    })
    .input(
      type({
        webhook_id: IdSchema,
        token: type('string'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Webhook name'),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Avatar ID'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Webhook permissions'),
        'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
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
    .input(type({ webhook_id: IdSchema }))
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
    .input(type({ webhook_id: IdSchema })),
  patchWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook',
    })
    .input(
      type({
        webhook_id: IdSchema,
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Webhook name'),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Avatar ID'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Webhook permissions'),
        'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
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
    .input(type({ webhook_id: IdSchema, token: type('string') })),
}
