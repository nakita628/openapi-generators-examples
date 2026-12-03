import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AbuseMessageSchema,
  AbuseSchema,
  AbuseStateSetSchema,
  AccountBlockSchema,
  AccountSchema,
  ActorImageSchema,
  AddUserResponseSchema,
  AddUserSchema,
  AddVideoPasswordsSchema,
  AuditLogActionSchema,
  AuditLogEntityTypeSchema,
  AuditLogSchema,
  AutoMuteListSchema,
  AutomaticTagAvailableSchema,
  BlockStatusSchema,
  BlocklistSubscriptionSchema,
  ChangeOwnershipSchema,
  ChangeOwnershipStateSchema,
  ChannelActivityListResponseSchema,
  CommentAutoTagPoliciesSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CurrentPasswordSchema,
  CustomHomepageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  IdSchema,
  JobSchema,
  JobTypeSchema,
  LiveScheduleSchema,
  LiveVideoDVRWindowSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoReplaySettingsSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  NSFWFlagSchema,
  NewFeatureInfoTypeSchema,
  NotificationListResponseSchema,
  NotificationTypeSchema,
  OAuthClientSchema,
  PasswordSchema,
  PlaybackMetricCreateSchema,
  PlayerChannelSettingsSchema,
  PlayerThemeChannelSettingSchema,
  PlayerThemeVideoSettingSchema,
  PlayerVideoSettingsSchema,
  PluginResponseSchema,
  PluginSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  RunnerJobAdminSchema,
  RunnerJobPayloadSchema,
  RunnerJobSchema,
  RunnerJobStateSchema,
  RunnerJobTypeSchema,
  RunnerRegistrationTokenSchema,
  RunnerSchema,
  RunnerVersionSchema,
  SendClientLogSchema,
  ServerBlockSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerConfigSchema,
  ServerStatsSchema,
  ShortUUIDSchema,
  StoryboardSchema,
  TokenSessionSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UserAdminFlagsSchema,
  UserExportStateSchema,
  UserImportStateSchema,
  UserNotificationSettingsSchema,
  UserRegistrationRequestSchema,
  UserRegistrationSchema,
  UserRegistrationStateSchema,
  UserRoleSchema,
  UserSchema,
  UserWithStatsSchema,
  VideoAIUsageSetSchema,
  VideoAutoTagPoliciesSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelCollaboratorSchema,
  VideoChannelCreateSchema,
  VideoChannelListSchema,
  VideoChannelSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelSyncSchema,
  VideoChannelUpdateSchema,
  VideoChaptersSchema,
  VideoCommentForOwnerOrAdminSchema,
  VideoCommentThreadTreeSchema,
  VideoDetailsSchema,
  VideoEmbedPrivacySchema,
  VideoImportsListSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPasswordListSchema,
  VideoPlaylistSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRecommendationScopeSetSchema,
  VideoRedundancySchema,
  VideoSchema,
  VideoSourceSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoStatsUserAgentDeviceSchema,
  VideoStatsUserAgentSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
  WatchedWordsListsSchema,
  WatchedWordsSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1AccountsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-comments',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
        isLive: v.optional(v.boolean()),
        includeScheduledLive: v.optional(v.boolean()),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebVideoFiles: v.optional(v.boolean()),
        host: v.optional(v.string()),
        autoTagOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        stateOneOf: v.optional(v.union([v.unknown(), v.array(v.unknown())])),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        excludeAlreadyWatched: v.optional(v.boolean()),
        search: v.optional(v.string()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameFollowers: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.literal('createdAt')),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(FollowSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Accounts: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AccountSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure.output(ServerConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigAbout: t.procedure.output(ServerConfigAboutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigCustom: t.procedure.output(ServerConfigCustomSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1ConfigCustom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigCustom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfigInstanceBannerPick: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigInstanceBanner: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfigInstanceAvatarPick: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigInstanceAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfigInstanceLogoLogoTypePick: t.procedure
    .input(
      v.object({ logoType: v.picklist(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConfigInstanceLogoLogoType: t.procedure
    .input(
      v.object({ logoType: v.picklist(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomPagesHomepageInstance: t.procedure.output(CustomHomepageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1CustomPagesHomepageInstance: t.procedure
    .input(
      v.partial(
        v.object({
          content: v.pipe(
            v.string(),
            v.description('content of the homepage, that will be injected in the client'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsPause: t.procedure
    .input(
      v.partial(
        v.object({
          processRoles: v.pipe(
            v.pipe(v.array(v.picklist(['primary', 'secondary'])), v.minLength(1)),
            v.description(
              'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsResume: t.procedure
    .input(
      v.partial(
        v.object({
          processRoles: v.pipe(
            v.pipe(v.array(v.picklist(['primary', 'secondary'])), v.minLength(1)),
            v.description(
              'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobsState: t.procedure
    .input(
      v.object({
        state: v.picklist(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
        jobType: v.optional(JobTypeSchema),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.pipe(v.array(JobSchema), v.maxLength(100)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsJobTypeJobIdCancel: t.procedure
    .input(v.object({ jobType: JobTypeSchema, jobId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowers: t.procedure
    .input(
      v.object({
        state: v.optional(v.picklist(['pending', 'accepted'])),
        actorType: v.optional(
          v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(FollowSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersHandle: t.procedure
    .input(v.object({ handle: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleReject: t.procedure
    .input(v.object({ handle: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleAccept: t.procedure
    .input(v.object({ handle: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowing: t.procedure
    .input(
      v.object({
        state: v.optional(v.picklist(['pending', 'accepted'])),
        actorType: v.optional(
          v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(FollowSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      v.partial(
        v.object({
          hosts: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          handles: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowingHostOrHandle: t.procedure
    .input(v.object({ hostOrHandle: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      v.object({
        search: v.optional(v.string()),
        blocked: v.optional(v.boolean()),
        role: v.optional(UserRoleSchema),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-id', '-username', '-createdAt'])),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(AddUserSchema)
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(v.object({ id: IdSchema, withStats: v.optional(v.boolean()) }))
    .output(v.union([UserSchema, UserWithStatsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      v.object({
        id: IdSchema,
        email: v.optional(v.pipe(v.unknown(), v.description('The updated email of the user'))),
        emailVerified: v.optional(v.pipe(v.boolean(), v.description('Set the email as verified'))),
        videoQuota: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The updated video quota of the user in bytes'),
          ),
        ),
        videoQuotaDaily: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The updated daily video quota of the user in bytes'),
          ),
        ),
        pluginAuth: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The auth plugin to use to authenticate the user'),
            v.metadata({ examples: ['peertube-plugin-auth-saml2'] }),
          ),
        ),
        role: v.optional(UserRoleSchema),
        adminFlags: v.optional(UserAdminFlagsSchema),
        password: v.optional(PasswordSchema),
        currentPassword: v.optional(
          v.pipe(
            CurrentPasswordSchema,
            v.description(
              'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersIdBlock: t.procedure
    .input(
      v.object({
        id: IdSchema,
        reason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('Optional reason for blocking the user'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdUnblock: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OauthClientsLocal: t.procedure.output(OAuthClientSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      v.partial(
        v.object({
          token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
          access_token: v.pipe(
            v.string(),
            v.description('valid for 1 day'),
            v.metadata({ examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'] }),
          ),
          refresh_token: v.pipe(
            v.string(),
            v.description('valid for 2 weeks'),
            v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
          ),
          expires_in: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [14399] }),
          ),
          refresh_token_expires_in: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [1209600] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersIdTokenSessions: t.procedure
    .input(v.object({ id: IdSchema }))
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(TokenSessionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTokenSessionsTokenSessionIdRevoke: t.procedure
    .input(v.object({ id: IdSchema, tokenSessionId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.description('User email')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.description('Registration email')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(
      v.object({
        id: IdSchema,
        verificationString: v.pipe(v.string(), v.url()),
        isPendingEmail: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(v.object({ registrationId: IdSchema, verificationString: v.pipe(v.string(), v.url()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskResetPassword: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.description('User email')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdResetPassword: t.procedure
    .input(
      v.object({
        id: IdSchema,
        verificationString: v.pipe(v.string(), v.url()),
        password: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorRequest: t.procedure
    .input(
      v.object({
        id: IdSchema,
        currentPassword: v.optional(
          v.pipe(v.string(), v.description('Password of the currently authenticated user')),
        ),
      }),
    )
    .output(v.array(RequestTwoFactorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      v.object({
        id: IdSchema,
        requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
        otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorDisable: t.procedure
    .input(
      v.object({
        id: IdSchema,
        currentPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(v.object({ userId: IdSchema, upload_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(
      v.object({
        userId: IdSchema,
        filename: v.optional(
          v.pipe(
            v.string(),
            v.description('Archive filename including extension'),
            v.metadata({ examples: ['user-export-6-2024-02-09T10_12_11.682Z'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(v.object({ userId: IdSchema, upload_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdImportsLatest: t.procedure
    .input(v.object({ userId: IdSchema }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          state: v.partial(v.object({ id: UserImportStateSchema, label: v.string() })),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdExportsRequest: t.procedure
    .input(
      v.object({
        userId: IdSchema,
        withVideoFiles: v.optional(
          v.pipe(v.boolean(), v.description('Whether to include video files in the archive')),
        ),
      }),
    )
    .output(
      v.partial(v.object({ export: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdExports: t.procedure
    .input(v.object({ userId: IdSchema }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          state: v.partial(v.object({ id: UserExportStateSchema, label: v.string() })),
          size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Size of the archive file in bytes'),
          ),
          privateDownloadUrl: v.pipe(
            v.string(),
            v.description(
              'This URL already contains the JWT token, so no additional authentication credentials are required',
            ),
          ),
          createdAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          expiresOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdExportsId: t.procedure
    .input(v.object({ userId: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.output(v.array(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMe: t.procedure.input(UpdateMeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersMeVideosComments: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          searchAccount: v.string(),
          searchVideo: v.string(),
          videoId: v.pipe(v.number(), v.integer()),
          videoChannelId: v.pipe(v.number(), v.integer()),
          autoTagOneOf: v.union([v.string(), v.array(v.string())]),
          isHeldForReview: v.boolean(),
          includeCollaborations: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoCommentForOwnerOrAdminSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        includeCollaborations: v.optional(v.boolean()),
        videoId: v.optional(v.pipe(v.number(), v.integer())),
        targetUrl: v.optional(v.string()),
        videoChannelSyncId: v.optional(v.number()),
        search: v.optional(v.string()),
        stateOneOf: v.optional(v.array(v.unknown())),
      }),
    )
    .output(VideoImportsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoQuotaUsed: t.procedure
    .output(
      v.partial(
        v.object({
          videoQuotaUsed: v.pipe(
            v.number(),
            v.description('The user video quota used so far in bytes'),
            v.metadata({ examples: [16810141515] }),
          ),
          videoQuotaUsedDaily: v.pipe(
            v.number(),
            v.description('The user video quota used today in bytes'),
            v.metadata({ examples: [1681014151] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdOrUUIDRating: t.procedure
    .input(v.object({ videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(GetMeVideoRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideos: t.procedure
    .input(
      v.object({
        channelNameOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-comments',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
        isLive: v.optional(v.boolean()),
        includeScheduledLive: v.optional(v.boolean()),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebVideoFiles: v.optional(v.boolean()),
        host: v.optional(v.string()),
        autoTagOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        stateOneOf: v.optional(v.union([v.unknown(), v.array(v.unknown())])),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        excludeAlreadyWatched: v.optional(v.boolean()),
        search: v.optional(v.string()),
        includeCollaborations: v.optional(v.boolean()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptions: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-id', '-createdAt', '-channelUpdatedAt'])),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeSubscriptions: t.procedure
    .input(
      v.object({
        uri: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('uri of the video channels to subscribe to'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsExist: t.procedure
    .input(v.object({ uris: v.array(v.pipe(v.string(), v.url())) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsVideos: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-comments',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
        isLive: v.optional(v.boolean()),
        includeScheduledLive: v.optional(v.boolean()),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebVideoFiles: v.optional(v.boolean()),
        host: v.optional(v.string()),
        autoTagOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        stateOneOf: v.optional(v.union([v.unknown(), v.array(v.unknown())])),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        excludeAlreadyWatched: v.optional(v.boolean()),
        search: v.optional(v.string()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      v.object({
        subscriptionHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .output(VideoChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      v.object({
        subscriptionHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      v.object({
        typeOneOf: v.optional(v.array(NotificationTypeSchema)),
        unread: v.optional(v.boolean()),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(NotificationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsRead: t.procedure
    .input(
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('ids of the notifications to mark as read'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsReadAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(UserNotificationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNewFeatureInfoRead: t.procedure
    .input(v.object({ feature: NewFeatureInfoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeHistoryVideos: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        search: v.optional(v.string()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeHistoryVideosVideoIdOrUUID: t.procedure
    .input(v.object({ videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersRegister: t.procedure
    .input(
      v.intersect([
        RegisterUserSchema,
        v.partial(
          v.object({
            registrationReason: v.pipe(
              v.string(),
              v.description(
                'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
              ),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(UserRegistrationRequestSchema)
    .output(
      v.partial(
        v.object({
          state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdAccept: t.procedure
    .input(
      v.object({
        registrationId: IdSchema,
        moderationResponse: v.pipe(
          v.string(),
          v.description('Moderation response to send to the user'),
        ),
        preventEmailDelivery: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set it to true if you don't want PeerTube to send an email to the user"),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdReject: t.procedure
    .input(
      v.object({
        registrationId: IdSchema,
        moderationResponse: v.pipe(
          v.string(),
          v.description('Moderation response to send to the user'),
        ),
        preventEmailDelivery: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set it to true if you don't want PeerTube to send an email to the user"),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(v.object({ registrationId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        search: v.optional(v.string()),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt', 'state', '-state'])),
        stateOneOf: v.optional(v.array(UserRegistrationStateSchema)),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(UserRegistrationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(ChangeOwnershipSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        channelId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Target channel id owned by the authenticated user'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosOwnershipId: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosVideoIdOrUUIDOwnership: t.procedure
    .input(
      v.object({
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        state: v.optional(ChangeOwnershipStateSchema),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(ChangeOwnershipSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosVideoIdOrUUIDGiveOwnership: t.procedure
    .input(
      v.object({
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        username: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsOwnership: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(ChangeOwnershipSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdAccept: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdRefuse: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsOwnershipId: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleOwnership: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        state: v.optional(ChangeOwnershipStateSchema),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(ChangeOwnershipSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleGiveOwnership: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        username: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdStudioEdit: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdDuplicate: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(120)),
            v.description(
              'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
            ),
          ),
        ),
      }),
    )
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Videos: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-comments',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
        isLive: v.optional(v.boolean()),
        includeScheduledLive: v.optional(v.boolean()),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebVideoFiles: v.optional(v.boolean()),
        host: v.optional(v.string()),
        autoTagOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        stateOneOf: v.optional(v.union([v.unknown(), v.array(v.unknown())])),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        excludeAlreadyWatched: v.optional(v.boolean()),
        search: v.optional(v.string()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecommendationsVideos: t.procedure
    .input(
      v.object({
        scope: v.optional(VideoRecommendationScopeSetSchema),
        videoId: v.optional(v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 10),
        excludeVideoIds: v.optional(v.pipe(v.array(IdSchema), v.maxLength(50))),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLicences: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLanguages: t.procedure
    .input(v.partial(v.object({ scope: v.literal('subtitle') })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosId: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosId: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosId: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdViews: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        currentTime: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('timestamp within the video, in seconds'),
          v.metadata({ examples: [5] }),
        ),
        viewEvent: v.optional(
          v.pipe(
            v.literal('seek'),
            v.description(
              'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
            ),
          ),
        ),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
            ),
          ),
        ),
        client: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
            ),
          ),
        ),
        device: v.optional(
          v.pipe(
            VideoStatsUserAgentDeviceSchema,
            v.description(
              'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
            ),
          ),
        ),
        operatingSystem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsOverall: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(VideoStatsOverallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsUserAgent: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(VideoStatsUserAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsRetention: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoStatsRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsTimeseriesMetric: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        metric: v.picklist(['viewers', 'aggregateWatchTime']),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(VideoStatsTimeserieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUpload: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1VideosUploadResumable: t.procedure
    .input(v.object({ upload_id: v.string() }))
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUploadResumable: t.procedure
    .input(VideoUploadRequestResumableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosUploadResumable: t.procedure
    .input(v.object({ upload_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImports: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdCancel: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdRetry: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosIdImportRetry: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosImportsId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosLive: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLiveId: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosLiveId: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        saveReplay: v.optional(v.boolean()),
        replaySettings: v.optional(LiveVideoReplaySettingsSchema),
        permanentLive: v.optional(
          v.pipe(v.boolean(), v.description('User can stream multiple times in a permanent live')),
        ),
        latencyMode: v.optional(
          v.pipe(
            LiveVideoLatencyModeSchema,
            v.description('User can select live latency mode if enabled by the instance'),
          ),
        ),
        dvrWindow: v.optional(LiveVideoDVRWindowSchema),
        schedules: v.optional(v.pipe(v.array(LiveScheduleSchema), v.maxLength(10))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(LiveVideoSessionResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdSource: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceFile: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        filename: v.optional(
          v.pipe(
            v.string(),
            v.description('Video filename including extension'),
            v.metadata({ examples: ['what_is_peertube.mp4'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeAbuses: t.procedure
    .input(
      v.object({
        id: v.optional(v.pipe(v.number(), v.integer())),
        state: v.optional(AbuseStateSetSchema),
        sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AbuseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Abuses: t.procedure
    .input(
      v.object({
        id: v.optional(v.pipe(v.number(), v.integer())),
        predefinedReason: v.optional(PredefinedAbuseReasonsSchema),
        search: v.optional(v.string()),
        state: v.optional(AbuseStateSetSchema),
        searchReporter: v.optional(v.string()),
        searchReportee: v.optional(v.string()),
        searchVideo: v.optional(v.string()),
        searchVideoChannel: v.optional(v.string()),
        videoIs: v.optional(v.picklist(['deleted', 'blacklisted'])),
        filter: v.optional(v.picklist(['video', 'comment', 'account'])),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AbuseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      v.object({
        reason: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
          v.description('Reason why the user reports this video'),
        ),
        predefinedReasons: v.optional(PredefinedAbuseReasonsSchema),
        video: v.optional(
          v.partial(
            v.object({
              id: v.pipe(v.unknown(), v.description('Video id to report')),
              startAt: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Timestamp in the video that marks the beginning of the report'),
              ),
              endAt: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Timestamp in the video that marks the ending of the report'),
              ),
            }),
          ),
        ),
        comment: v.optional(
          v.partial(
            v.object({
              id: v.pipe(IdSchema, v.description('Comment id to report')),
              videoUUID: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description(
                  'UUID of the video of the comment, required to report a comment of an unlisted video',
                ),
              ),
            }),
          ),
        ),
        account: v.optional(
          v.partial(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account id to report')),
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ abuse: v.partial(v.object({ id: IdSchema })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbusesAbuseId: t.procedure
    .input(
      v.object({
        abuseId: IdSchema,
        state: v.optional(AbuseStateSetSchema),
        moderationComment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
            v.description('Update the report comment visible only to the moderation team'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseId: t.procedure.input(v.object({ abuseId: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AbusesAbuseIdMessages: t.procedure
    .input(v.object({ abuseId: IdSchema }))
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AbuseMessageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbusesAbuseIdMessages: t.procedure
    .input(
      v.object({
        abuseId: IdSchema,
        message: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
          v.description('Message to send'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageId: t.procedure
    .input(v.object({ abuseId: IdSchema, abuseMessageId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdBlacklist: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        reason: v.optional(
          v.pipe(v.string(), v.description('Reason for the block (displayed publicly)')),
        ),
        internalNote: v.optional(
          v.pipe(v.string(), v.description('Internal note for moderators/admins')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdBlacklist: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        reason: v.optional(v.pipe(v.string(), v.description('Reason for the block (public)'))),
        unfederate: v.optional(
          v.pipe(v.boolean(), v.description('Whether to unfederate the video')),
        ),
        internalNote: v.optional(
          v.pipe(v.string(), v.description('Internal note for moderators/admins')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosBlacklist: t.procedure
    .input(
      v.object({
        type: v.optional(v.union([v.literal(1), v.literal(2)])),
        search: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(
          v.picklist([
            '-id',
            'name',
            '-duration',
            '-views',
            '-likes',
            '-dislikes',
            '-uuid',
            '-createdAt',
          ]),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoBlacklistSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStoryboards: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(v.partial(v.object({ storyboards: v.array(StoryboardSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoCaptionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCaptionsGenerate: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        forceTranscription: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdChapters: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoChaptersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdChapters: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        chapters: v.optional(
          v.pipe(
            v.array(
              v.partial(v.object({ title: v.string(), timecode: v.pipe(v.number(), v.integer()) })),
            ),
            v.maxLength(500),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacy: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          policy: v.partial(
            v.object({
              id: VideoEmbedPrivacySchema,
              label: v.pipe(v.string(), v.metadata({ examples: ['Allowlist'] })),
            }),
          ),
          domains: v.array(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdEmbedPrivacy: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        policy: v.optional(VideoEmbedPrivacySchema),
        domains: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
            v.maxLength(500),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacyAllowed: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), domain: v.string() }))
    .output(
      v.partial(
        v.object({
          domainAllowed: v.boolean(),
          userBypassAllowed: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdPasswords: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(VideoPasswordListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdPasswords: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        passwords: v.optional(AddVideoPasswordsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdPasswords: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        password: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdPasswordsPasswordId: t.procedure
    .input(
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), passwordId: IdSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannels: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannels: t.procedure
    .input(VideoChannelCreateSchema)
    .output(v.partial(v.object({ videoChannel: v.partial(v.object({ id: IdSchema })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .output(VideoChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        body: VideoChannelUpdateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-comments',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
        isLive: v.optional(v.boolean()),
        includeScheduledLive: v.optional(v.boolean()),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebVideoFiles: v.optional(v.boolean()),
        host: v.optional(v.string()),
        autoTagOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        stateOneOf: v.optional(v.union([v.unknown(), v.array(v.unknown())])),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        excludeAlreadyWatched: v.optional(v.boolean()),
        search: v.optional(v.string()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleActivities: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(ChannelActivityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        playlistType: v.optional(VideoPlaylistTypeSetSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoPlaylistSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        startPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Start position of the element to reorder'),
        ),
        insertAfterPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'New position for the block to reorder, to add the block before the first element',
          ),
        ),
        reorderLength: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('How many element from `startPosition` to reorder'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleFollowers: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.literal('createdAt')),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(FollowSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleAvatarPick: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleBannerPick: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ banners: v.array(ActorImageSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleImportVideos: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        externalChannelUrl: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
        ),
        videoChannelSyncId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncs: t.procedure
    .input(VideoChannelSyncCreateSchema)
    .output(v.partial(v.object({ videoChannelSync: VideoChannelSyncSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelSyncsChannelSyncId: t.procedure
    .input(v.object({ channelSyncId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncsChannelSyncIdSync: t.procedure
    .input(v.object({ channelSyncId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideosId: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        raw: v.optional(v.boolean(), false),
      }),
    )
    .output(PlayerVideoSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideosId: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        theme: PlayerThemeVideoSettingSchema,
      }),
    )
    .output(PlayerVideoSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        raw: v.optional(v.boolean(), false),
      }),
    )
    .output(PlayerChannelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        theme: PlayerThemeChannelSettingSchema,
      }),
    )
    .output(PlayerChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideoPlaylists: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        playlistType: v.optional(VideoPlaylistTypeSetSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoPlaylistSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylists: t.procedure
    .output(
      v.partial(
        v.object({
          videoPlaylist: v.partial(
            v.object({ id: IdSchema, uuid: UUIDv4Schema, shortUUID: v.unknown() }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(v.object({ playlistId: IdSchema }))
    .output(VideoPlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(v.object({ playlistId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(v.object({ playlistId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      v.object({
        playlistId: IdSchema,
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(IdSchema, v.description('Playlist element id')),
                  position: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
                  startTimestamp: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [10] }),
                  ),
                  stopTimestamp: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [41] }),
                  ),
                  video: VideoSchema,
                }),
              ),
            ),
            v.maxLength(100),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      v.object({
        playlistId: IdSchema,
        videoId: v.pipe(
          v.union([v.unknown(), v.unknown()]),
          v.description('Video to add in the playlist'),
        ),
        startTimestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Start the video at this specific timestamp'),
          ),
        ),
        stopTimestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Stop the video at this specific timestamp'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          videoPlaylistElement: v.partial(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideosReorder: t.procedure
    .input(
      v.object({
        playlistId: IdSchema,
        startPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Start position of the element to reorder'),
        ),
        insertAfterPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'New position for the block to reorder, to add the block before the first element',
          ),
        ),
        reorderLength: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('How many element from `startPosition` to reorder'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      v.object({
        playlistId: IdSchema,
        playlistElementId: IdSchema,
        startTimestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Start the video at this specific timestamp'),
          ),
        ),
        stopTimestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Stop the video at this specific timestamp'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(v.object({ playlistId: IdSchema, playlistElementId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(v.object({ videoIds: v.array(v.unknown()) }))
    .output(
      v.partial(
        v.object({
          videoId: v.array(
            v.partial(
              v.object({
                playlistElementId: v.pipe(v.number(), v.integer()),
                playlistId: v.pipe(v.number(), v.integer()),
                startTimestamp: v.nullable(v.pipe(v.number(), v.integer())),
                stopTimestamp: v.nullable(v.pipe(v.number(), v.integer())),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoPlaylists: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        search: v.optional(v.string()),
        playlistType: v.optional(VideoPlaylistTypeSetSchema),
        includeCollaborations: v.optional(v.boolean()),
        channelNameOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoPlaylistSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        withStats: v.optional(v.boolean()),
        statsDays: v.optional(
          v.union([v.literal(30), v.literal(90), v.literal(365), v.literal(0)]),
          30,
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        search: v.optional(v.string()),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        includeCollaborations: v.optional(v.boolean()),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        includeCollaborations: v.optional(v.boolean()),
      }),
    )
    .output(VideoChannelSyncListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameRatings: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        rating: v.optional(v.picklist(['like', 'dislike'])),
      }),
    )
    .output(v.array(VideoRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreads: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-createdAt', '-totalReplies'])),
      }),
    )
    .output(CommentThreadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentThreads: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), text: v.unknown() }))
    .output(CommentThreadPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreadsThreadId: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        threadId: v.pipe(v.number(), v.integer()),
        maxDepth: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 5),
        repliesPerLevel: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)),
          10,
        ),
      }),
    )
    .output(VideoCommentThreadTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentsCommentIdReplies: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        commentId: IdSchema,
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['createdAt', '-createdAt']), 'createdAt'),
        maxDepth: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 5),
        repliesPerLevel: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)),
          10,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of direct replies of the comment'),
            v.metadata({ examples: [13] }),
          ),
          data: v.array(VideoCommentThreadTreeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosComments: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          searchAccount: v.string(),
          searchVideo: v.string(),
          videoId: v.pipe(v.number(), v.integer()),
          videoChannelId: v.pipe(v.number(), v.integer()),
          autoTagOneOf: v.union([v.string(), v.array(v.string())]),
          isLocal: v.boolean(),
          onLocalVideo: v.boolean(),
          includeMuted: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoCommentForOwnerOrAdminSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        commentId: IdSchema,
        text: v.unknown(),
      }),
    )
    .output(CommentThreadPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentIdApprove: t.procedure
    .input(
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdRate: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        rating: v.picklist(['like', 'dislike']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebVideos: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        transcodingType: v.picklist(['hls', 'web-video']),
        forceTranscoding: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If the video is stuck in transcoding state, do it anyway'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      v.object({
        search: v.string(),
        uuids: v.optional(v.any()),
        searchTarget: v.optional(v.picklist(['local', 'search-index'])),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-comments',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
        nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
        aiUsageOneOf: v.optional(v.union([VideoAIUsageSetSchema, v.array(VideoAIUsageSetSchema)])),
        isLive: v.optional(v.boolean()),
        includeScheduledLive: v.optional(v.boolean()),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(4),
            v.literal(8),
            v.literal(16),
            v.literal(32),
          ]),
        ),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebVideoFiles: v.optional(v.boolean()),
        host: v.optional(v.string()),
        autoTagOneOf: v.optional(v.union([v.string(), v.array(v.string())])),
        stateOneOf: v.optional(v.union([v.unknown(), v.array(v.unknown())])),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        excludeAlreadyWatched: v.optional(v.boolean()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        originallyPublishedStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        originallyPublishedEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        durationMin: v.optional(v.pipe(v.number(), v.integer())),
        durationMax: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoChannels: t.procedure
    .input(
      v.object({
        search: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        searchTarget: v.optional(v.picklist(['local', 'search-index'])),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        host: v.optional(v.string()),
        handles: v.optional(v.any()),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoPlaylists: t.procedure
    .input(
      v.object({
        search: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        searchTarget: v.optional(v.picklist(['local', 'search-index'])),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        host: v.optional(v.string()),
        uuids: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoPlaylistSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(v.partial(v.object({ accounts: v.array(v.string()), hosts: v.array(v.string()) })))
    .output(BlockStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AccountBlockSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      v.object({
        accountName: v.pipe(
          v.string(),
          v.description('Account name to block (format: name@host)'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistAccountsAccountName: t.procedure
    .input(
      v.object({ accountName: v.pipe(v.string(), v.metadata({ examples: ['user@example.com'] })) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistServers: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(ServerBlockSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistServers: t.procedure
    .input(
      v.object({
        host: v.pipe(
          v.string(),
          v.description('Server host to block'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistServersHost: t.procedure
    .input(v.object({ host: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        subscriptionName: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(AccountBlockSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistAccounts: t.procedure
    .input(
      v.object({
        accountName: v.pipe(
          v.string(),
          v.description('account to block, in the form `username@domain`'),
          v.metadata({ examples: ['chocobozzz@example.org'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistAccountsAccountName: t.procedure
    .input(v.object({ accountName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistServers: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        subscriptionName: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(ServerBlockSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistServers: t.procedure
    .input(
      v.object({
        host: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('server domain to block'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistServersHost: t.procedure
    .input(
      v.object({
        host: v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistSubscriptions: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(BlocklistSubscriptionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistSubscriptions: t.procedure
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(BlocklistSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistSubscriptionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistPublicLog: t.procedure
    .input(
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(AutoMuteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ServerRedundancyHost: t.procedure
    .input(
      v.object({
        host: v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
        redundancyAllowed: v.pipe(
          v.boolean(),
          v.description("allow mirroring of the host's local videos"),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerRedundancyVideos: t.procedure
    .input(
      v.object({
        target: v.picklist(['my-videos', 'remote-videos']),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.literal('name')),
      }),
    )
    .output(v.array(VideoRedundancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerRedundancyVideos: t.procedure
    .input(v.object({ videoId: v.unknown() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerRedundancyVideosRedundancyId: t.procedure
    .input(v.object({ redundancyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerStats: t.procedure.output(ServerStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ServerContact: t.procedure
    .input(
      v.object({
        fromName: v.pipe(v.string(), v.description('Display name of the sender')),
        fromEmail: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address of the sender'),
        ),
        subject: v.optional(v.pipe(v.string(), v.description('Subject of the message'))),
        body: v.pipe(v.string(), v.description('Message body')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerDebug: t.procedure
    .output(
      v.partial(
        v.object({
          ip: v.string(),
          activityPubMessagesWaiting: v.pipe(v.number(), v.integer()),
          secondariesUp: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of secondary processes that recently sent a heartbeat'),
          ),
          processes: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.string(),
                  role: v.picklist(['primary', 'secondary']),
                  hostname: v.string(),
                  pid: v.pipe(v.number(), v.integer()),
                  version: v.string(),
                  startedAt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the process started to serve requests'),
                  ),
                  lastSeenAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Processes of the platform that recently sent a heartbeat, the primary first',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerDebugRunCommand: t.procedure
    .input(
      v.union([
        v.object({
          command: v.picklist([
            'remove-dandling-resumable-uploads',
            'remove-expired-user-exports',
            'process-video-stats-buffer',
            'process-video-viewers',
            'process-update-videos-scheduler',
            'process-video-channel-sync-latest',
            'process-remove-old-stats',
            'process-video-files-lifecycle',
          ]),
        }),
        v.object({ command: v.literal('test-emails'), email: v.pipe(v.string(), v.email()) }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerLogsClient: t.procedure.input(SendClientLogSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerLogs: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerAuditLogs: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['array', 'list']), 'array'),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
        search: v.optional(v.string()),
        entityType: v.optional(AuditLogEntityTypeSchema),
        entityId: v.optional(v.pipe(v.number(), v.integer())),
        action: v.optional(AuditLogActionSchema),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.pipe(v.array(AuditLogSchema), v.description('Default `array` format')),
        v.pipe(
          v.partial(
            v.object({
              total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              data: v.array(AuditLogSchema),
            }),
          ),
          v.description('`list` format'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plugins: t.procedure
    .input(
      v.object({
        pluginType: v.optional(v.pipe(v.number(), v.integer())),
        uninstalled: v.optional(v.boolean()),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(PluginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsAvailable: t.procedure
    .input(
      v.object({
        search: v.optional(v.string()),
        pluginType: v.optional(v.pipe(v.number(), v.integer())),
        currentPeerTubeEngine: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(PluginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsInstall: t.procedure
    .input(
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
          currentPassword: v.optional(CurrentPasswordSchema),
        }),
        v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUpdate: t.procedure
    .input(
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
          currentPassword: v.optional(CurrentPasswordSchema),
        }),
        v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUninstall: t.procedure
    .input(
      v.object({
        npmName: v.pipe(
          v.string(),
          v.description('name of the plugin/theme in its package.json'),
          v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmName: t.procedure
    .input(
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
    )
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PluginsNpmNameSettings: t.procedure
    .input(
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
        settings: v.optional(v.any()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNamePublicSettings: t.procedure
    .input(
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNameRegisteredSettings: t.procedure
    .input(
      v.object({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetricsPlayback: t.procedure.input(PlaybackMetricCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1RunnersRegistrationTokensGenerate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1RunnersRegistrationTokensRegistrationTokenId: t.procedure
    .input(v.object({ registrationTokenId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersRegistrationTokens: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.literal('createdAt')),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(RunnerRegistrationTokenSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersRegister: t.procedure
    .input(
      v.object({
        registrationToken: v.string(),
        name: v.string(),
        description: v.optional(v.string()),
        version: v.optional(RunnerVersionSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Runner id')),
          runnerToken: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersUnregister: t.procedure
    .input(v.object({ runnerToken: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersRunnerId: t.procedure
    .input(v.object({ runnerId: v.pipe(v.number(), v.integer()), runnerToken: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Runners: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.literal('createdAt')),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(RunnerSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsRequest: t.procedure
    .input(
      v.object({
        runnerToken: v.string(),
        jobTypes: v.optional(
          v.pipe(v.array(v.string()), v.description('Filter jobs depending on their types')),
        ),
        version: v.optional(RunnerVersionSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          availableJobs: v.array(
            v.partial(
              v.object({
                uuid: UUIDv4Schema,
                type: RunnerJobTypeSchema,
                payload: RunnerJobPayloadSchema,
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAccept: t.procedure
    .input(v.object({ jobUUID: UUIDv4Schema, runnerToken: v.string() }))
    .output(
      v.partial(
        v.object({
          job: v.intersect([RunnerJobSchema, v.partial(v.object({ jobToken: v.string() }))]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAbort: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        runnerToken: v.string(),
        jobToken: v.string(),
        reason: v.pipe(v.string(), v.description('Why the runner aborts this job')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDUpdate: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        runnerToken: v.string(),
        jobToken: v.string(),
        progress: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Update job progression percentage (optional)'),
          ),
        ),
        payload: v.optional(
          v.union([
            v.pipe(
              v.partial(
                v.object({
                  type: v.picklist(['add-chunk', 'remove-chunk']),
                  masterPlaylistFile: v.file(),
                  resolutionPlaylistFile: v.file(),
                  resolutionPlaylistFilename: v.string(),
                  videoChunkFile: v.file(),
                  videoChunkFilename: v.string(),
                }),
              ),
              v.description('Provide live transcoding chunks update'),
            ),
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDError: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        runnerToken: v.string(),
        jobToken: v.string(),
        message: v.pipe(v.string(), v.description('Why the runner failed to process this job')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDSuccess: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        runnerToken: v.string(),
        jobToken: v.string(),
        payload: v.union([
          v.partial(v.object({ videoFile: v.file() })),
          v.partial(v.object({ videoFile: v.file(), resolutionPlaylistFile: v.file() })),
          v.partial(v.object({ videoFile: v.file() })),
          v.object({}),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: v.string(),
        jobToken: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: v.string(),
        jobToken: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: v.string(),
        jobToken: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: v.string(),
        jobToken: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename: t.procedure
    .input(
      v.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        filename: v.string(),
        runnerToken: v.string(),
        jobToken: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDCancel: t.procedure
    .input(v.object({ jobUUID: UUIDv4Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersJobsJobUUID: t.procedure
    .input(v.object({ jobUUID: UUIDv4Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersJobs: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.picklist(['updatedAt', 'createdAt', 'priority', 'state', 'progress'])),
        search: v.optional(v.string()),
        stateOneOf: v.optional(v.array(RunnerJobStateSchema)),
        typeOneOf: v.optional(v.array(RunnerJobTypeSchema)),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(RunnerJobAdminSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(v.object({ accountName: v.string() }))
    .output(CommentAutoTagPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(
      v.object({
        accountName: v.string(),
        review: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Auto tags that automatically set the comment in review state'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsAccountsAccountNameAvailable: t.procedure
    .input(v.object({ accountName: v.string() }))
    .output(AutomaticTagAvailableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsServerAvailable: t.procedure
    .output(AutomaticTagAvailableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesServerVideos: t.procedure
    .output(VideoAutoTagPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesServerVideos: t.procedure
    .input(
      v.partial(
        v.object({
          autoBlock: v.pipe(
            v.array(v.string()),
            v.description('Auto tags that will automatically block videos matching these tags'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(v.object({ accountName: v.string() }))
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(WatchedWordsListsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(
      v.object({
        accountName: v.string(),
        listName: v.optional(v.string()),
        words: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(
      v.object({
        accountName: v.string(),
        listId: v.string(),
        listName: v.optional(v.string()),
        words: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(v.object({ accountName: v.string(), listId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerLists: t.procedure
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(WatchedWordsListsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerLists: t.procedure
    .input(v.partial(v.object({ listName: v.string(), words: v.array(v.string()) })))
    .output(
      v.partial(
        v.object({
          watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsServerListsListId: t.procedure
    .input(
      v.object({
        listId: v.string(),
        listName: v.optional(v.string()),
        words: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerListsListId: t.procedure
    .input(v.object({ listId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(
      v.object({
        accountName: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(WatchedWordsSubscriptionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(v.object({ accountName: v.string(), url: v.pipe(v.string(), v.url()) }))
    .output(WatchedWordsSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId: t.procedure
    .input(v.object({ accountName: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(WatchedWordsSubscriptionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(WatchedWordsSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerSubscriptionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateLanguage: t.procedure
    .input(
      v.object({
        language: v.pipe(
          v.nullable(v.string()),
          v.description('Language code to set'),
          v.metadata({ examples: ['en-US'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateInterfaceLanguage: t.procedure
    .input(
      v.object({
        language: v.pipe(
          v.nullable(v.string()),
          v.description('Language code to set, or `null` to clear the preference'),
          v.metadata({ examples: ['en-US'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleCollaborators: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.array(VideoChannelCollaboratorSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsInvite: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        accountHandle: v.optional(
          v.pipe(v.string(), v.description('Local user username to invite')),
        ),
      }),
    )
    .output(v.partial(v.object({ collaborator: VideoChannelCollaboratorSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        collaboratorId: IdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        collaboratorId: IdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        collaboratorId: IdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
