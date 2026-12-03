import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ target: IdSchema }))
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
      v.object({
        target: IdSchema,
        display_name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[^\u200B\n\r]+$/),
                v.minCodePoints(2),
                v.maxCodePoints(32),
              ),
            ),
            v.description('New display name'),
          ),
        ),
        pronouns: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24))),
            v.description('New pronouns'),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Attachment Id for avatar'),
          ),
        ),
        status: v.optional(v.pipe(v.nullable(UserStatusSchema), v.description('New user status'))),
        profile: v.optional(
          v.pipe(
            v.nullable(DataUserProfileSchema),
            v.description('New user profile data\n\nThis is applied as a partial.'),
          ),
        ),
        badges: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Bitfield of user badges'),
          ),
        ),
        flags: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Enum of user flags'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsUserSchema), []),
            v.description('Fields to remove from user object'),
          ),
        ),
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
    .input(v.object({ target: IdSchema }))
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
    .input(v.object({ target: v.string() })),
  getUsersTargetProfile: oc
    .route({
      method: 'GET',
      path: '/users/{target}/profile',
      tags: ['User Information'],
      summary: 'Fetch User Profile',
      description:
        "Retrieve a user's profile data.\n\nWill fail if you do not have permission to access the other user's profile.",
    })
    .input(v.object({ target: IdSchema }))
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
    .output(v.array(ChannelSchema)),
  getUsersTargetDm: oc
    .route({
      method: 'GET',
      path: '/users/{target}/dm',
      tags: ['Direct Messaging'],
      summary: 'Open Direct Message',
      description:
        'Open a DM with another user.\n\nIf the target is oneself, a saved messages channel is returned.',
    })
    .input(v.object({ target: IdSchema }))
    .output(ChannelSchema),
  getUsersTargetMutual: oc
    .route({
      method: 'GET',
      path: '/users/{target}/mutual',
      tags: ['Relationships'],
      summary: 'Fetch Mutual Friends, Servers, Groups and DMs',
      description: 'Retrieve a list of mutual friends, servers, groups and DMs with another user.',
    })
    .input(v.object({ target: IdSchema }))
    .output(MutualResponseSchema),
  putUsersTargetFriend: oc
    .route({
      method: 'PUT',
      path: '/users/{target}/friend',
      tags: ['Relationships'],
      summary: 'Accept Friend Request',
      description: "Accept another user's friend request.",
    })
    .input(v.object({ target: IdSchema }))
    .output(UserSchema),
  deleteUsersTargetFriend: oc
    .route({
      method: 'DELETE',
      path: '/users/{target}/friend',
      tags: ['Relationships'],
      summary: 'Deny Friend Request / Remove Friend',
      description: "Denies another user's friend request or removes an existing friend.",
    })
    .input(v.object({ target: IdSchema }))
    .output(UserSchema),
  putUsersTargetBlock: oc
    .route({
      method: 'PUT',
      path: '/users/{target}/block',
      tags: ['Relationships'],
      summary: 'Block User',
      description: 'Block another user by their id.',
    })
    .input(v.object({ target: IdSchema }))
    .output(UserSchema),
  deleteUsersTargetBlock: oc
    .route({
      method: 'DELETE',
      path: '/users/{target}/block',
      tags: ['Relationships'],
      summary: 'Unblock User',
      description: 'Unblock another user by their id.',
    })
    .input(v.object({ target: IdSchema }))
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
    .input(v.object({ target: IdSchema }))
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
      v.object({
        target: IdSchema,
        permissions: v.optional(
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
              ),
            ),
          ),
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
    .input(v.object({ bot_id: IdSchema }))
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
    .input(v.object({ bot_id: IdSchema })),
  patchBotsBotId: oc
    .route({
      method: 'PATCH',
      path: '/bots/{bot_id}',
      tags: ['Bots'],
      summary: 'Edit Bot',
      description: 'Edit bot details by its id.',
    })
    .input(
      v.object({
        bot_id: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(\p{L}|[\d_.-])+$/u),
                v.minCodePoints(2),
                v.maxCodePoints(32),
              ),
            ),
            v.description('Bot username'),
          ),
        ),
        public: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether the bot can be added by anyone')),
        ),
        default_permissions: v.optional(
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
              ),
            ),
            v.description(
              'The permissions the bot will ask to have upon being invited to a server,',
            ),
          ),
        ),
        analytics: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
            ),
          ),
        ),
        interactions_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
            v.description('Interactions URL'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsBotSchema), []),
            v.description('Fields to remove from bot object'),
          ),
        ),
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
    .input(v.object({ bot_id: IdSchema }))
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
    .input(v.object({ bot_id: IdSchema })),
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
    .input(v.object({ bot_id: IdSchema })),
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
    .input(v.object({ target: IdSchema, message: IdSchema })),
  getChannelsTarget: oc
    .route({
      method: 'GET',
      path: '/channels/{target}',
      tags: ['Channel Information'],
      summary: 'Fetch Channel',
      description: 'Fetch channel by its id.',
    })
    .input(v.object({ target: IdSchema }))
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
    .input(v.object({ target: IdSchema }))
    .output(v.array(UserSchema)),
  postChannelsTargetInvites: oc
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
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Attachments to include in message'),
          ),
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
          v.pipe(
            v.nullable(MasqueradeSchema),
            v.description('Masquerade to apply to this message'),
          ),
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
            v.description(
              'Whether to only search for pinned messages, cannot be sent with `query`.',
            ),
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
    .input(v.object({ target: IdSchema, msg: IdSchema })),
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
    .input(v.object({ target: IdSchema, msg: IdSchema })),
  getChannelsTargetMessagesMsg: oc
    .route({
      method: 'GET',
      path: '/channels/{target}/messages/{msg}',
      tags: ['Messaging'],
      summary: 'Fetch Message',
      description: 'Retrieves a message by its id.',
    })
    .input(v.object({ target: IdSchema, msg: IdSchema }))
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
    .input(v.object({ target: IdSchema, msg: IdSchema })),
  patchChannelsTargetMessagesMsg: oc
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
      v.object({
        target: IdSchema,
        ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description('Message IDs'),
        ),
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
    .input(v.object({ group_id: IdSchema, member_id: IdSchema })),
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
    .input(v.object({ group_id: IdSchema, member_id: IdSchema })),
  postChannelsTargetJoinCall: oc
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
    .input(v.object({ target: IdSchema, target_user: IdSchema })),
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
      v.object({
        target: IdSchema,
        role_id: v.string(),
        permissions: v.pipe(
          OverrideSchema,
          v.description('Allow / deny values to set for this role'),
        ),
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
    .input(v.object({ target: IdSchema }))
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
    .input(v.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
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
    .input(v.object({ target: IdSchema, msg: IdSchema })),
  getChannelsChannelIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/webhooks',
      tags: ['Webhooks'],
      summary: 'Gets all webhooks',
      description: 'Gets all webhooks inside the channel',
    })
    .input(v.object({ channel_id: IdSchema }))
    .output(v.array(WebhookSchema)),
  postChannelsChannelIdWebhooks: oc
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
        avatar: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        ),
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
      v.object({
        target: IdSchema,
        include_channels: v.optional(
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
            v.description('Whether to include channels'),
          ),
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
      v.object({
        target: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Server name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
            v.description('Server description'),
          ),
        ),
        icon: v.optional(v.pipe(v.nullable(v.string()), v.description('Attachment Id for icon'))),
        banner: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Attachment Id for banner')),
        ),
        categories: v.optional(
          v.pipe(
            v.nullable(v.array(CategorySchema)),
            v.description('Category structure for server'),
          ),
        ),
        system_messages: v.optional(
          v.pipe(
            v.nullable(SystemMessageChannelsSchema),
            v.description('System message configuration'),
          ),
        ),
        flags: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Bitfield of server flags'),
          ),
        ),
        discoverable: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
            ),
          ),
        ),
        analytics: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
            ),
          ),
        ),
        owner: v.optional(
          v.pipe(v.nullable(v.string()), v.description('User id of the new owner')),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsServerSchema), []),
            v.description('Fields to remove from server object'),
          ),
        ),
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
    .input(v.object({ target: IdSchema })),
  postServersServerChannels: oc
    .route({
      method: 'POST',
      path: '/servers/{server}/channels',
      tags: ['Server Information'],
      summary: 'Create Channel',
      description: 'Create a new Text or Voice channel.',
    })
    .input(
      v.object({
        server: IdSchema,
        type: v.optional(
          v.pipe(v.optional(LegacyServerChannelTypeSchema, 'Text'), v.description('Channel type')),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('Channel name'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
            v.description('Channel description'),
          ),
        ),
        nsfw: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is age restricted')),
        ),
        voice: v.optional(
          v.pipe(
            v.nullable(VoiceInformationSchema),
            v.description('Voice Information for when this channel is also a voice channel'),
          ),
        ),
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
      v.object({
        target: IdSchema,
        exclude_offline: v.optional(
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
            v.description('Whether to exclude offline users'),
          ),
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
      v.object({
        server_id: IdSchema,
        member_id: IdSchema,
        roles: v.optional(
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
    .input(v.object({ server_id: IdSchema, member_id: IdSchema })),
  patchServersServerIdMembersMemberId: oc
    .route({
      method: 'PATCH',
      path: '/servers/{server_id}/members/{member_id}',
      tags: ['Server Members'],
      summary: 'Edit Member',
      description: 'Edit a member by their id.',
    })
    .input(
      v.object({
        server_id: IdSchema,
        member_id: IdSchema,
        nickname: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Member nickname'),
          ),
        ),
        pronouns: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24))),
            v.description('Member pronouns'),
          ),
        ),
        avatar: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Attachment Id to set for avatar')),
        ),
        roles: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Array of role ids')),
        ),
        timeout: v.optional(
          v.pipe(
            v.nullable(ISO8601TimestampSchema),
            v.description('Timestamp this member is timed out until'),
          ),
        ),
        can_publish: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('server-wide voice muted')),
        ),
        can_receive: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('server-wide voice deafened')),
        ),
        voice_channel: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('voice channel to move to if already in a voice channel'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsMemberSchema), []),
            v.description('Fields to remove from channel object'),
          ),
        ),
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
      v.object({
        target: IdSchema,
        query: v.pipe(v.string(), v.description('String to search for')),
        experimental_api: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Discourage use of this API'),
        ),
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
      v.object({
        server: IdSchema,
        target: IdSchema,
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
            v.description('Ban reason'),
          ),
        ),
        delete_message_seconds: v.optional(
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
                v.minValue(0n),
                v.maxValue(604800n),
              ),
            ),
            v.description('Messages to delete in seconds'),
          ),
        ),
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
    .input(v.object({ server: IdSchema, target: IdSchema })),
  getServersTargetBans: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/bans',
      tags: ['Server Members'],
      summary: 'Fetch Bans',
      description: 'Fetch all bans on a server.',
    })
    .input(v.object({ target: IdSchema }))
    .output(BanListResultSchema),
  getServersTargetInvites: oc
    .route({
      method: 'GET',
      path: '/servers/{target}/invites',
      tags: ['Server Members'],
      summary: 'Fetch Invites',
      description: 'Fetch all server invites.',
    })
    .input(v.object({ target: IdSchema }))
    .output(v.array(InviteSchema)),
  postServersTargetRoles: oc
    .route({
      method: 'POST',
      path: '/servers/{target}/roles',
      tags: ['Server Permissions'],
      summary: 'Create Role',
      description: 'Creates a new server role.',
    })
    .input(
      v.object({
        target: IdSchema,
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('Role name'),
        ),
        rank: v.optional(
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
              ),
            ),
            v.description(
              'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
            ),
          ),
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
    .input(v.object({ target: IdSchema, role_id: v.string() }))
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
    .input(v.object({ target: IdSchema, role_id: v.string() })),
  patchServersTargetRolesRoleId: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}/roles/{role_id}',
      tags: ['Server Permissions'],
      summary: 'Edit Role',
      description: 'Edit a role by its id.',
    })
    .input(
      v.object({
        target: IdSchema,
        role_id: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Role name'),
          ),
        ),
        colour: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
                ),
                v.minCodePoints(1),
                v.maxCodePoints(128),
              ),
            ),
            v.description('Role colour'),
          ),
        ),
        hoist: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this role should be displayed separately'),
          ),
        ),
        rank: v.optional(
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
              ),
            ),
            v.description(
              'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Role icon\n\nProvide an Autumn attachment Id.'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsRoleSchema), []),
            v.description('Fields to remove from role object'),
          ),
        ),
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
      v.object({
        target: IdSchema,
        role_id: v.string(),
        permissions: v.pipe(
          OverrideSchema,
          v.description('Allow / deny values for the role in this server.'),
        ),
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
      v.object({
        target: IdSchema,
        permissions: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
          v.minValue(0n),
        ),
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
    .input(v.object({ target: IdSchema }))
    .output(v.array(EmojiSchema)),
  patchServersTargetRolesRanks: oc
    .route({
      method: 'PATCH',
      path: '/servers/{target}/roles/ranks',
      tags: ['Server Permissions'],
      summary: 'Edits server roles ranks',
      description: "Edit's server role's ranks.",
    })
    .input(v.object({ target: IdSchema, ranks: v.array(v.string()) }))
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
      v.object({
        target: IdSchema,
        user: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Filter by who ran the action'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('Filter by the action type'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Entries before a certain entry id'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Entries after a certain entry id'),
          ),
        ),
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
            v.description('Maximum number of entries to fetch'),
          ),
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
    .input(v.object({ server: IdSchema }))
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
    .input(v.object({ server: IdSchema })),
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
    .input(v.object({ server: IdSchema })),
  getInvitesTarget: oc
    .route({
      method: 'GET',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Fetch Invite',
      description: 'Fetch an invite by its id.',
    })
    .input(v.object({ target: IdSchema }))
    .output(InviteResponseSchema),
  postInvitesTarget: oc
    .route({
      method: 'POST',
      path: '/invites/{target}',
      tags: ['Invites'],
      summary: 'Join Invite',
      description: 'Join an invite by its ID',
    })
    .input(v.object({ target: IdSchema }))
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
    .input(v.object({ target: IdSchema })),
  getCustomEmojiEmojiId: oc
    .route({
      method: 'GET',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Fetch Emoji',
      description: 'Fetch an emoji by its id.',
    })
    .input(v.object({ emoji_id: IdSchema }))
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
      v.object({
        emoji_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('Server name'),
        ),
        parent: v.pipe(EmojiParentSchema, v.description('Parent information')),
        nsfw: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.description('Whether the emoji is mature')),
        ),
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
    .input(v.object({ emoji_id: IdSchema })),
  patchCustomEmojiEmojiId: oc
    .route({
      method: 'PATCH',
      path: '/custom/emoji/{emoji_id}',
      tags: ['Emojis'],
      summary: 'Edit Emoji',
      description: 'Edit an emoji by its id.',
    })
    .input(
      v.object({
        emoji_id: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
            ),
            v.description('Emoji name'),
          ),
        ),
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
    .input(v.object({ code: v.string() }))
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
    .output(v.array(SessionInfoSchema)),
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
      v.object({
        revoke_self: v.optional(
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
    .input(v.object({ id: v.string() })),
  patchAuthSessionId: oc
    .route({
      method: 'PATCH',
      path: '/auth/session/{id}',
      tags: ['Session'],
      summary: 'Edit Session',
      description: 'Edit current session information.',
    })
    .input(
      v.object({
        id: v.string(),
        friendly_name: v.pipe(v.string(), v.description('Session friendly name')),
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
    .output(v.array(v.string())),
  patchAuthMfaRecovery: oc
    .route({
      method: 'PATCH',
      path: '/auth/mfa/recovery',
      tags: ['MFA'],
      summary: 'Generate Recovery Codes',
      description: 'Re-generate recovery codes for an account.',
    })
    .output(v.array(v.string())),
  getAuthMfaMethods: oc
    .route({
      method: 'GET',
      path: '/auth/mfa/methods',
      tags: ['MFA'],
      summary: 'Get MFA Methods',
      description: 'Fetch available MFA methods.',
    })
    .output(v.array(MFAMethodSchema)),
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
      v.record(
        v.string(),
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.length(2),
        ),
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
      v.object({
        timestamp: v.optional(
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
                ),
              ),
            ),
            v.description('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
          ),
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
    .output(v.array(ChannelUnreadSchema)),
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
    .input(v.object({ webhook_id: IdSchema, token: v.string(), message_id: IdSchema })),
  patchWebhooksWebhookIdTokenMessageId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}/{token}/{message_id}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook message',
      description: 'Edits a message sent by a webhook',
    })
    .input(
      v.object({
        webhook_id: IdSchema,
        token: v.string(),
        message_id: IdSchema,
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
    .output(MessageSchema),
  getWebhooksWebhookIdToken: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Gets a webhook',
      description: 'Gets a webhook with a token',
    })
    .input(v.object({ webhook_id: IdSchema, token: v.string() }))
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
      v.object({
        webhook_id: IdSchema,
        token: v.string(),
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
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Attachments to include in message'),
          ),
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
          v.pipe(
            v.nullable(MasqueradeSchema),
            v.description('Masquerade to apply to this message'),
          ),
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
    .input(v.object({ webhook_id: IdSchema, token: v.string() })),
  patchWebhooksWebhookIdToken: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}/{token}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook with a token',
    })
    .input(
      v.object({
        webhook_id: IdSchema,
        token: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Webhook name'),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Avatar ID'),
          ),
        ),
        permissions: v.optional(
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
              ),
            ),
            v.description('Webhook permissions'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsWebhookSchema), []),
            v.description('Fields to remove from webhook'),
          ),
        ),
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
    .input(v.object({ webhook_id: IdSchema }))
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
    .input(v.object({ webhook_id: IdSchema })),
  patchWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Edits a webhook',
      description: 'Edits a webhook',
    })
    .input(
      v.object({
        webhook_id: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Webhook name'),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Avatar ID'),
          ),
        ),
        permissions: v.optional(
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
              ),
            ),
            v.description('Webhook permissions'),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.optional(v.array(FieldsWebhookSchema), []),
            v.description('Fields to remove from webhook'),
          ),
        ),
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
    .input(v.object({ webhook_id: IdSchema, token: v.string() })),
}
