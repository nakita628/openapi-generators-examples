import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          includeScheduledLive: Schema.optionalKey(Schema.Boolean),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.String),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          stateOneOf: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
          ),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          excludeAlreadyWatched: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('createdAt')),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Accounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(AccountSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure.output(Schema.toStandardSchemaV1(ServerConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigAbout: t.procedure
    .output(Schema.toStandardSchemaV1(ServerConfigAboutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigCustom: t.procedure
    .output(Schema.toStandardSchemaV1(ServerConfigCustomSchema))
    .query(() => {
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logoType: Schema.Literals(['favicon', 'header-wide', 'header-square', 'opengraph']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConfigInstanceLogoLogoType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logoType: Schema.Literals(['favicon', 'header-wide', 'header-square', 'opengraph']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomPagesHomepageInstance: t.procedure
    .output(Schema.toStandardSchemaV1(CustomHomepageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomPagesHomepageInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'content of the homepage, that will be injected in the client',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processRoles: Schema.optionalKey(
            Schema.Array(Schema.Literals(['primary', 'secondary']))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processRoles: Schema.optionalKey(
            Schema.Array(Schema.Literals(['primary', 'secondary']))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobsState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
          jobType: Schema.optionalKey(JobTypeSchema),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(JobSchema).check(Schema.isMaxLength(100))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsJobTypeJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobType: JobTypeSchema, jobId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
          actorType: Schema.optionalKey(
            Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          handle: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          handle: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          handle: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['pending', 'accepted'])),
          actorType: Schema.optionalKey(
            Schema.Literals(['Person', 'Application', 'Group', 'Service', 'Organization']),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosts: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ).check(Schema.isUnique()),
          ),
          handles: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowingHostOrHandle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostOrHandle: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          blocked: Schema.optionalKey(Schema.Boolean),
          role: Schema.optionalKey(UserRoleSchema),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-username', '-createdAt'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(Schema.toStandardSchemaV1(AddUserSchema))
    .output(Schema.toStandardSchemaV1(AddUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: IdSchema, withStats: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([UserSchema, UserWithStatsSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          email: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The updated email of the user' }),
          ),
          emailVerified: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set the email as verified' }),
          ),
          videoQuota: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The updated video quota of the user in bytes',
            }),
          ),
          videoQuotaDaily: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The updated daily video quota of the user in bytes',
            }),
          ),
          pluginAuth: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The auth plugin to use to authenticate the user',
              jsonSchemaExamples: ['peertube-plugin-auth-saml2'],
            }),
          ),
          role: Schema.optionalKey(UserRoleSchema),
          adminFlags: Schema.optionalKey(UserAdminFlagsSchema),
          password: Schema.optionalKey(PasswordSchema),
          currentPassword: Schema.optionalKey(
            CurrentPasswordSchema.annotate({
              description:
                'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'Optional reason for blocking the user' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdUnblock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OauthClientsLocal: t.procedure
    .output(Schema.toStandardSchemaV1(OAuthClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] }),
          ),
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'valid for 1 day',
              jsonSchemaExamples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'valid for 2 weeks',
              jsonSchemaExamples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [14399],
            }),
          ),
          refresh_token_expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1209600],
            }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(TokenSessionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTokenSessionsTokenSessionIdRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema, tokenSessionId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String.annotate({ description: 'User email' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String.annotate({ description: 'Registration email' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          verificationString: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
          isPendingEmail: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationId: IdSchema,
          verificationString: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String.annotate({ description: 'User email' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          verificationString: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
          password: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          currentPassword: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password of the currently authenticated user' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RequestTwoFactorResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          requestToken: Schema.String.annotate({
            description: 'Token to identify the two factor request',
          }),
          otpToken: Schema.String.annotate({ description: 'OTP token generated by the app' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          currentPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: IdSchema, upload_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: IdSchema,
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Archive filename including extension',
              jsonSchemaExamples: ['user-export-6-2024-02-09T10_12_11.682Z'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: IdSchema, upload_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdImportsLatest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          state: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserImportStateSchema),
              label: Schema.optionalKey(Schema.String),
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: IdSchema,
          withVideoFiles: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include video files in the archive',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: Schema.optionalKey(
            Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdExports: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          state: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserExportStateSchema),
              label: Schema.optionalKey(Schema.String),
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Size of the archive file in bytes',
            }),
          ),
          privateDownloadUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This URL already contains the JWT token, so no additional authentication credentials are required',
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          expiresOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdExportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: IdSchema, id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersMe: t.procedure.input(Schema.toStandardSchemaV1(UpdateMeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersMeVideosComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          searchAccount: Schema.optionalKey(Schema.String),
          searchVideo: Schema.optionalKey(Schema.String),
          videoId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          videoChannelId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          isHeldForReview: Schema.optionalKey(Schema.Boolean),
          includeCollaborations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoCommentForOwnerOrAdminSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          includeCollaborations: Schema.optionalKey(Schema.Boolean),
          videoId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          targetUrl: Schema.optionalKey(Schema.String),
          videoChannelSyncId: Schema.optionalKey(Schema.Number),
          search: Schema.optionalKey(Schema.String),
          stateOneOf: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoImportsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoQuotaUsed: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoQuotaUsed: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The user video quota used so far in bytes',
              jsonSchemaExamples: [16810141515],
            }),
          ),
          videoQuotaUsedDaily: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The user video quota used today in bytes',
              jsonSchemaExamples: [1681014151],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdOrUUIDRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMeVideoRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelNameOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          includeScheduledLive: Schema.optionalKey(Schema.Boolean),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.String),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          stateOneOf: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
          ),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          excludeAlreadyWatched: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          includeCollaborations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-channelUpdatedAt'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'uri of the video channels to subscribe to',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsExist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uris: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          includeScheduledLive: Schema.optionalKey(Schema.Boolean),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.String),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          stateOneOf: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
          ),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          excludeAlreadyWatched: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typeOneOf: Schema.optionalKey(Schema.Array(NotificationTypeSchema)),
          unread: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'ids of the notifications to mark as read',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsReadAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UserNotificationSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNewFeatureInfoRead: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feature: NewFeatureInfoTypeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeHistoryVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeHistoryVideosVideoIdOrUUID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = RegisterUserSchema
          const M1 = Schema.Struct({
            registrationReason: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserRegistrationStateSchema),
              label: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(Schema.toStandardSchemaV1(UserRegistrationRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserRegistrationStateSchema),
              label: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationId: IdSchema,
          moderationResponse: Schema.String.annotate({
            description: 'Moderation response to send to the user',
          }),
          preventEmailDelivery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set it to true if you don't want PeerTube to send an email to the user",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationId: IdSchema,
          moderationResponse: Schema.String.annotate({
            description: 'Moderation response to send to the user',
          }),
          preventEmailDelivery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set it to true if you don't want PeerTube to send an email to the user",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registrationId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt', 'state', '-state'])),
          stateOneOf: Schema.optionalKey(Schema.Array(UserRegistrationStateSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(UserRegistrationSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          channelId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Target channel id owned by the authenticated user',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosVideoIdOrUUIDOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          state: Schema.optionalKey(ChangeOwnershipStateSchema),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosVideoIdOrUUIDGiveOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          username: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdRefuse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          state: Schema.optionalKey(ChangeOwnershipStateSchema),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(ChangeOwnershipSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleGiveOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          username: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdStudioEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ).annotate({
              description:
                'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Videos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          includeScheduledLive: Schema.optionalKey(Schema.Boolean),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.String),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          stateOneOf: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
          ),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          excludeAlreadyWatched: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecommendationsVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(VideoRecommendationScopeSetSchema),
          videoId: Schema.optionalKey(Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          excludeVideoIds: Schema.optionalKey(Schema.Array(IdSchema).check(Schema.isMaxLength(50))),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLicences: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scope: Schema.optionalKey(Schema.Literal('subtitle')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          currentTime: Schema.Number.check(Schema.isInt()).annotate({
            description: 'timestamp within the video, in seconds',
            jsonSchemaExamples: [5],
          }),
          viewEvent: Schema.optionalKey(
            Schema.Literal('seek').annotate({
              description:
                'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
            }),
          ),
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
            }),
          ),
          client: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
            }),
          ),
          device: Schema.optionalKey(
            VideoStatsUserAgentDeviceSchema.annotate({
              description:
                'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
            }),
          ),
          operatingSystem: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsOverall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsOverallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsUserAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsUserAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsRetentionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsTimeseriesMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          metric: Schema.Literals(['viewers', 'aggregateWatchTime']),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoStatsTimeserieSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUpload: t.procedure
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosUploadResumable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUploadResumable: t.procedure
    .input(Schema.toStandardSchemaV1(VideoUploadRequestResumableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosUploadResumable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImports: t.procedure
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImportsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImportsIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdImportRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosImportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosLive: t.procedure
    .output(Schema.toStandardSchemaV1(VideoUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveVideoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosLiveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          saveReplay: Schema.optionalKey(Schema.Boolean),
          replaySettings: Schema.optionalKey(LiveVideoReplaySettingsSchema),
          permanentLive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'User can stream multiple times in a permanent live',
            }),
          ),
          latencyMode: Schema.optionalKey(
            LiveVideoLatencyModeSchema.annotate({
              description: 'User can select live latency mode if enabled by the instance',
            }),
          ),
          dvrWindow: Schema.optionalKey(LiveVideoDVRWindowSchema),
          schedules: Schema.optionalKey(
            Schema.Array(LiveScheduleSchema).check(Schema.isMaxLength(10)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(LiveVideoSessionResponseSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveVideoSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          upload_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Video filename including extension',
              jsonSchemaExamples: ['what_is_peertube.mp4'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          upload_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeAbuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          state: Schema.optionalKey(AbuseStateSetSchema),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-state'])),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(AbuseSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Abuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          predefinedReason: Schema.optionalKey(PredefinedAbuseReasonsSchema),
          search: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(AbuseStateSetSchema),
          searchReporter: Schema.optionalKey(Schema.String),
          searchReportee: Schema.optionalKey(Schema.String),
          searchVideo: Schema.optionalKey(Schema.String),
          searchVideoChannel: Schema.optionalKey(Schema.String),
          videoIs: Schema.optionalKey(Schema.Literals(['deleted', 'blacklisted'])),
          filter: Schema.optionalKey(Schema.Literals(['video', 'comment', 'account'])),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-id', '-createdAt', '-state'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(AbuseSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 3000, {
              expected: 'a string of at most 3000 characters',
            }),
          ).annotate({ description: 'Reason why the user reports this video' }),
          predefinedReasons: Schema.optionalKey(PredefinedAbuseReasonsSchema),
          video: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.annotate({ description: 'Video id to report' }),
              ),
              startAt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Timestamp in the video that marks the beginning of the report',
                }),
              ),
              endAt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Timestamp in the video that marks the ending of the report',
                }),
              ),
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema.annotate({ description: 'Comment id to report' })),
              videoUUID: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description:
                    'UUID of the video of the comment, required to report a comment of an unlisted video',
                }),
              ),
            }),
          ),
          account: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Account id to report',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuse: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbusesAbuseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuseId: IdSchema,
          state: Schema.optionalKey(AbuseStateSetSchema),
          moderationComment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 3000, {
                expected: 'a string of at most 3000 characters',
              }),
            ).annotate({
              description: 'Update the report comment visible only to the moderation team',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ abuseId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbusesAbuseIdMessages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ abuseId: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(AbuseMessageSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbusesAbuseIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abuseId: IdSchema,
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 3000, {
              expected: 'a string of at most 3000 characters',
            }),
          ).annotate({ description: 'Message to send' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ abuseId: IdSchema, abuseMessageId: IdSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason for the block (displayed publicly)' }),
          ),
          internalNote: Schema.optionalKey(
            Schema.String.annotate({ description: 'Internal note for moderators/admins' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason for the block (public)' }),
          ),
          unfederate: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to unfederate the video' }),
          ),
          internalNote: Schema.optionalKey(
            Schema.String.annotate({ description: 'Internal note for moderators/admins' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosBlacklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals([1, 2])),
          search: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoBlacklistSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStoryboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ storyboards: Schema.optionalKey(Schema.Array(StoryboardSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoCaptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCaptionsGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          forceTranscription: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          captionLanguage: VideoLanguageSetSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          captionLanguage: VideoLanguageSetSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdChapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChaptersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdChapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          chapters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(Schema.String),
                timecode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ).check(Schema.isMaxLength(500)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(VideoEmbedPrivacySchema),
              label: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Allowlist'] }),
              ),
            }),
          ),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdEmbedPrivacy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          policy: Schema.optionalKey(VideoEmbedPrivacySchema),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })).check(
              Schema.isMaxLength(500),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacyAllowed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          domain: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainAllowed: Schema.optionalKey(Schema.Boolean),
          userBypassAllowed: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdPasswords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoPasswordListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdPasswords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          passwords: Schema.optionalKey(AddVideoPasswordsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdPasswords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdPasswordsPasswordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          passwordId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannels: t.procedure
    .input(Schema.toStandardSchemaV1(VideoChannelCreateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoChannel: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          body: VideoChannelUpdateSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          includeScheduledLive: Schema.optionalKey(Schema.Boolean),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.String),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          stateOneOf: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
          ),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          excludeAlreadyWatched: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelActivityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          playlistType: Schema.optionalKey(VideoPlaylistTypeSetSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          startPosition: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'Start position of the element to reorder' }),
          insertAfterPosition: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
          reorderLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'How many element from `startPosition` to reorder',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('createdAt')),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(FollowSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleAvatarPick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ avatars: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleBannerPick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ banners: Schema.optionalKey(Schema.Array(ActorImageSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleImportVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          externalChannelUrl: Schema.String.annotate({
            jsonSchemaExamples: ['https://youtube.com/c/UC_myfancychannel'],
          }),
          videoChannelSyncId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncs: t.procedure
    .input(Schema.toStandardSchemaV1(VideoChannelSyncCreateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ videoChannelSync: Schema.optionalKey(VideoChannelSyncSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelSyncsChannelSyncId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelSyncId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncsChannelSyncIdSync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channelSyncId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerVideoSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          theme: PlayerThemeVideoSettingSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerVideoSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerChannelSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          theme: PlayerThemeChannelSettingSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerChannelSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          playlistType: Schema.optionalKey(VideoPlaylistTypeSetSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoPlaylist: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(IdSchema),
              uuid: Schema.optionalKey(UUIDv4Schema),
              shortUUID: Schema.optionalKey(Schema.Unknown),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playlistId: IdSchema })))
    .output(Schema.toStandardSchemaV1(VideoPlaylistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playlistId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playlistId: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(IdSchema.annotate({ description: 'Playlist element id' })),
                position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
                ),
                startTimestamp: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [10],
                  }),
                ),
                stopTimestamp: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [41],
                  }),
                ),
                video: Schema.optionalKey(VideoSchema),
              }),
            ).check(Schema.isMaxLength(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          videoId: Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
            description: 'Video to add in the playlist',
          }),
          startTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Start the video at this specific timestamp',
            }),
          ),
          stopTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Stop the video at this specific timestamp',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoPlaylistElement: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          startPosition: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'Start position of the element to reorder' }),
          insertAfterPosition: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
          reorderLength: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'How many element from `startPosition` to reorder',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlistId: IdSchema,
          playlistElementId: IdSchema,
          startTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Start the video at this specific timestamp',
            }),
          ),
          stopTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Stop the video at this specific timestamp',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlistId: IdSchema, playlistElementId: IdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoIds: Schema.Array(Schema.Unknown) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                playlistElementId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                playlistId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                startTimestamp: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                ),
                stopTimestamp: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
          playlistType: Schema.optionalKey(VideoPlaylistTypeSetSchema),
          includeCollaborations: Schema.optionalKey(Schema.Boolean),
          channelNameOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          withStats: Schema.optionalKey(Schema.Boolean),
          statsDays: Schema.Literals([30, 90, 365, 0]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          includeCollaborations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          includeCollaborations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelSyncListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            jsonSchemaExamples: ['chocobozzz | chocobozzz@example.org'],
          }),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          rating: Schema.optionalKey(Schema.Literals(['like', 'dislike'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoRatingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', '-totalReplies'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          text: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          threadId: Schema.Number.check(Schema.isInt()),
          maxDepth: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          repliesPerLevel: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoCommentThreadTreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentsCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          commentId: IdSchema,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.Literals(['createdAt', '-createdAt']).pipe(
            Schema.withDecodingDefault(Effect.succeed('createdAt')),
          ),
          maxDepth: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          repliesPerLevel: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of direct replies of the comment',
              jsonSchemaExamples: [13],
            }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoCommentThreadTreeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          searchAccount: Schema.optionalKey(Schema.String),
          searchVideo: Schema.optionalKey(Schema.String),
          videoId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          videoChannelId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          isLocal: Schema.optionalKey(Schema.Boolean),
          onLocalVideo: Schema.optionalKey(Schema.Boolean),
          includeMuted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoCommentForOwnerOrAdminSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          commentId: IdSchema,
          text: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadPostResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          commentId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentIdApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          commentId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          rating: Schema.Literals(['like', 'dislike']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          transcodingType: Schema.Literals(['hls', 'web-video']),
          forceTranscoding: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'If the video is stuck in transcoding state, do it anyway' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          uuids: Schema.optionalKey(Schema.Unknown),
          searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          skipCount: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            }),
          ),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          nsfwFlagsIncluded: Schema.optionalKey(NSFWFlagSchema),
          nsfwFlagsExcluded: Schema.optionalKey(NSFWFlagSchema),
          aiUsageOneOf: Schema.optionalKey(
            Schema.Union([VideoAIUsageSetSchema, Schema.Array(VideoAIUsageSetSchema)]),
          ),
          isLive: Schema.optionalKey(Schema.Boolean),
          includeScheduledLive: Schema.optionalKey(Schema.Boolean),
          categoryOneOf: Schema.optionalKey(
            Schema.Union([VideoCategorySetSchema, Schema.Array(VideoCategorySetSchema)]),
          ),
          licenceOneOf: Schema.optionalKey(
            Schema.Union([VideoLicenceSetSchema, Schema.Array(VideoLicenceSetSchema)]),
          ),
          languageOneOf: Schema.optionalKey(
            Schema.Union([VideoLanguageSetSchema, Schema.Array(VideoLanguageSetSchema)]),
          ),
          tagsOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String).check(Schema.isMaxLength(5))]),
          ),
          tagsAllOf: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
          host: Schema.optionalKey(Schema.String),
          autoTagOneOf: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          stateOneOf: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
          ),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          excludeAlreadyWatched: Schema.optionalKey(Schema.Boolean),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          originallyPublishedStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          originallyPublishedEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          durationMin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          durationMax: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          host: Schema.optionalKey(Schema.String),
          handles: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoChannelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoPlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          searchTarget: Schema.optionalKey(Schema.Literals(['local', 'search-index'])),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          host: Schema.optionalKey(Schema.String),
          uuids: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoPlaylistSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounts: Schema.optionalKey(Schema.Array(Schema.String)),
          hosts: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(AccountBlockSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.annotate({
            description: 'Account name to block (format: name@host)',
            jsonSchemaExamples: ['user@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistAccountsAccountName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.annotate({ jsonSchemaExamples: ['user@example.com'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(ServerBlockSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.annotate({
            description: 'Server host to block',
            jsonSchemaExamples: ['example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistServersHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ host: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          subscriptionName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(AccountBlockSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.annotate({
            description: 'account to block, in the form `username@domain`',
            jsonSchemaExamples: ['chocobozzz@example.org'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistAccountsAccountName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          subscriptionName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(ServerBlockSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).annotate({ description: 'server domain to block' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistServersHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(BlocklistSubscriptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlocklistSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistPublicLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutoMuteListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ServerRedundancyHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          redundancyAllowed: Schema.Boolean.annotate({
            description: "allow mirroring of the host's local videos",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerRedundancyVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.Literals(['my-videos', 'remote-videos']),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('name')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoRedundancySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerRedundancyVideos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerRedundancyVideosRedundancyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ redundancyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerStats: t.procedure
    .output(Schema.toStandardSchemaV1(ServerStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromName: Schema.String.annotate({ description: 'Display name of the sender' }),
          fromEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'Email address of the sender' }),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subject of the message' }),
          ),
          body: Schema.String.annotate({ description: 'Message body' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerDebug: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(Schema.String),
          activityPubMessagesWaiting: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          secondariesUp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of secondary processes that recently sent a heartbeat',
            }),
          ),
          processes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                role: Schema.optionalKey(Schema.Literals(['primary', 'secondary'])),
                hostname: Schema.optionalKey(Schema.String),
                pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                version: Schema.optionalKey(Schema.String),
                startedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the process started to serve requests' }),
                ),
                lastSeenAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              }),
            ).annotate({
              description:
                'Processes of the platform that recently sent a heartbeat, the primary first',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerDebugRunCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            command: Schema.Literals([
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
          Schema.Struct({
            command: Schema.Literal('test-emails'),
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerLogsClient: t.procedure
    .input(Schema.toStandardSchemaV1(SendClientLogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerLogs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['array', 'list']).pipe(
            Schema.withDecodingDefault(Effect.succeed('array')),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literals(['-createdAt', 'createdAt'])),
          search: Schema.optionalKey(Schema.String),
          entityType: Schema.optionalKey(AuditLogEntityTypeSchema),
          entityId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          action: Schema.optionalKey(AuditLogActionSchema),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(AuditLogSchema).annotate({ description: 'Default `array` format' }),
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            data: Schema.optionalKey(Schema.Array(AuditLogSchema)),
          }).annotate({ description: '`list` format' }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pluginType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uninstalled: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          pluginType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currentPeerTubeEngine: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsInstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              npmName: Schema.String.annotate({
                jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
              }),
              currentPassword: Schema.optionalKey(CurrentPasswordSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['npmName', 'currentPassword'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              path: Schema.String,
              currentPassword: Schema.optionalKey(CurrentPasswordSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['path', 'currentPassword'].includes(key)),
            ),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              npmName: Schema.String.annotate({
                jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
              }),
              currentPassword: Schema.optionalKey(CurrentPasswordSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['npmName', 'currentPassword'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              path: Schema.String,
              currentPassword: Schema.optionalKey(CurrentPasswordSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['path', 'currentPassword'].includes(key)),
            ),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUninstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({
            description: 'name of the plugin/theme in its package.json',
            jsonSchemaExamples: ['peertube-plugin-auth-ldap'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PluginsNpmNameSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
          settings: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNamePublicSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNameRegisteredSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          npmName: Schema.String.annotate({ jsonSchemaExamples: ['peertube-plugin-auth-ldap'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetricsPlayback: t.procedure
    .input(Schema.toStandardSchemaV1(PlaybackMetricCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersRegistrationTokensGenerate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1RunnersRegistrationTokensRegistrationTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registrationTokenId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersRegistrationTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('createdAt')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(RunnerRegistrationTokenSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrationToken: Schema.String,
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(RunnerVersionSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Runner id' }),
          ),
          runnerToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersUnregister: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ runnerToken: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.Number.check(Schema.isInt()),
          runnerToken: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Runners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.Literal('createdAt')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(RunnerSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerToken: Schema.String,
          jobTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Filter jobs depending on their types',
            }),
          ),
          version: Schema.optionalKey(RunnerVersionSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          availableJobs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                uuid: Schema.optionalKey(UUIDv4Schema),
                type: Schema.optionalKey(RunnerJobTypeSchema),
                payload: Schema.optionalKey(RunnerJobPayloadSchema),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobUUID: UUIDv4Schema, runnerToken: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job: Schema.optionalKey(
            (() => {
              const M0 = RunnerJobSchema
              const M1 = Schema.Struct({ jobToken: Schema.optionalKey(Schema.String) })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAbort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          runnerToken: Schema.String,
          jobToken: Schema.String,
          reason: Schema.String.annotate({ description: 'Why the runner aborts this job' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          runnerToken: Schema.String,
          jobToken: Schema.String,
          progress: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Update job progression percentage (optional)',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                type: Schema.optionalKey(Schema.Literals(['add-chunk', 'remove-chunk'])),
                masterPlaylistFile: Schema.optionalKey(Schema.instanceOf(File)),
                resolutionPlaylistFile: Schema.optionalKey(Schema.instanceOf(File)),
                resolutionPlaylistFilename: Schema.optionalKey(Schema.String),
                videoChunkFile: Schema.optionalKey(Schema.instanceOf(File)),
                videoChunkFilename: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'Provide live transcoding chunks update' }),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDError: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          runnerToken: Schema.String,
          jobToken: Schema.String,
          message: Schema.String.annotate({
            description: 'Why the runner failed to process this job',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDSuccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          runnerToken: Schema.String,
          jobToken: Schema.String,
          payload: Schema.Union([
            Schema.Struct({ videoFile: Schema.optionalKey(Schema.instanceOf(File)) }),
            Schema.Struct({
              videoFile: Schema.optionalKey(Schema.instanceOf(File)),
              resolutionPlaylistFile: Schema.optionalKey(Schema.instanceOf(File)),
            }),
            Schema.Struct({ videoFile: Schema.optionalKey(Schema.instanceOf(File)) }),
            Schema.Struct({}),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          runnerToken: Schema.String,
          jobToken: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          runnerToken: Schema.String,
          jobToken: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          runnerToken: Schema.String,
          jobToken: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          runnerToken: Schema.String,
          jobToken: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobUUID: UUIDv4Schema,
          videoIdOrUUID: Schema.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
          filename: Schema.String,
          runnerToken: Schema.String,
          jobToken: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersJobsJobUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobUUID: UUIDv4Schema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(
            Schema.Literals(['updatedAt', 'createdAt', 'priority', 'state', 'progress']),
          ),
          search: Schema.optionalKey(Schema.String),
          stateOneOf: Schema.optionalKey(Schema.Array(RunnerJobStateSchema)),
          typeOneOf: Schema.optionalKey(Schema.Array(RunnerJobTypeSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(RunnerJobAdminSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })))
    .output(Schema.toStandardSchemaV1(CommentAutoTagPoliciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String,
          review: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Auto tags that automatically set the comment in review state',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsAccountsAccountNameAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })))
    .output(Schema.toStandardSchemaV1(AutomaticTagAvailableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsServerAvailable: t.procedure
    .output(Schema.toStandardSchemaV1(AutomaticTagAvailableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesServerVideos: t.procedure
    .output(Schema.toStandardSchemaV1(VideoAutoTagPoliciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesServerVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoBlock: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Auto tags that will automatically block videos matching these tags',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountName: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(WatchedWordsListsSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String,
          listName: Schema.optionalKey(Schema.String),
          words: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watchedWordsList: Schema.optionalKey(
            Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String,
          listId: Schema.String,
          listName: Schema.optionalKey(Schema.String),
          words: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountName: Schema.String, listId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerLists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(WatchedWordsListsSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listName: Schema.optionalKey(Schema.String),
          words: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watchedWordsList: Schema.optionalKey(
            Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsServerListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.String,
          listName: Schema.optionalKey(Schema.String),
          words: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ listId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String,
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(WatchedWordsSubscriptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String,
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchedWordsSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountName: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(15))),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(WatchedWordsSubscriptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchedWordsSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.NullOr(Schema.String).annotate({
            description: 'Language code to set',
            jsonSchemaExamples: ['en-US'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateInterfaceLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.NullOr(Schema.String).annotate({
            description: 'Language code to set, or `null` to clear the preference',
            jsonSchemaExamples: ['en-US'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleCollaborators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          data: Schema.optionalKey(Schema.Array(VideoChannelCollaboratorSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          accountHandle: Schema.optionalKey(
            Schema.String.annotate({ description: 'Local user username to invite' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collaborator: Schema.optionalKey(VideoChannelCollaboratorSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          collaboratorId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          collaboratorId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelHandle: Schema.String.annotate({
            jsonSchemaExamples: ['my_username | my_username@example.com'],
          }),
          collaboratorId: IdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
