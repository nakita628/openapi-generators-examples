import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        sort: z
          .enum([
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
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        includeScheduledLive: z.boolean().exactOptional(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        stateOneOf: z.xor([z.unknown(), z.array(z.unknown())]).exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameFollowers: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Accounts: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AccountSchema).exactOptional(),
      }),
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
    .input(z.object({ logoType: z.enum(['favicon', 'header-wide', 'header-square', 'opengraph']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConfigInstanceLogoLogoType: t.procedure
    .input(z.object({ logoType: z.enum(['favicon', 'header-wide', 'header-square', 'opengraph']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomPagesHomepageInstance: t.procedure.output(CustomHomepageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1CustomPagesHomepageInstance: t.procedure
    .input(
      z.object({
        content: z
          .string()
          .meta({ description: 'content of the homepage, that will be injected in the client' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsPause: t.procedure
    .input(
      z.object({
        processRoles: z
          .array(z.enum(['primary', 'secondary']))
          .min(1)
          .meta({
            description:
              'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsResume: t.procedure
    .input(
      z.object({
        processRoles: z
          .array(z.enum(['primary', 'secondary']))
          .min(1)
          .meta({
            description:
              'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobsState: t.procedure
    .input(
      z.object({
        state: z.enum(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
        jobType: JobTypeSchema.exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(JobSchema).max(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsJobTypeJobIdCancel: t.procedure
    .input(z.object({ jobType: JobTypeSchema, jobId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowers: t.procedure
    .input(
      z.object({
        state: z.enum(['pending', 'accepted']).exactOptional(),
        actorType: z
          .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
          .exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersHandle: t.procedure
    .input(z.object({ handle: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleReject: t.procedure
    .input(z.object({ handle: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleAccept: t.procedure
    .input(z.object({ handle: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowing: t.procedure
    .input(
      z.object({
        state: z.enum(['pending', 'accepted']).exactOptional(),
        actorType: z
          .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
          .exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      z.object({
        hosts: z
          .array(z.hostname())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        handles: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowingHostOrHandle: t.procedure
    .input(z.object({ hostOrHandle: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        blocked: z.boolean().exactOptional(),
        role: UserRoleSchema.exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-id', '-username', '-createdAt']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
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
    .input(z.object({ id: IdSchema, withStats: z.boolean().exactOptional() }))
    .output(z.xor([UserSchema, UserWithStatsSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      z.object({
        id: IdSchema,
        email: z.unknown().meta({ description: 'The updated email of the user' }).exactOptional(),
        emailVerified: z
          .boolean()
          .meta({ description: 'Set the email as verified' })
          .exactOptional(),
        videoQuota: z
          .int()
          .meta({ description: 'The updated video quota of the user in bytes' })
          .exactOptional(),
        videoQuotaDaily: z
          .int()
          .meta({ description: 'The updated daily video quota of the user in bytes' })
          .exactOptional(),
        pluginAuth: z
          .string()
          .nullable()
          .meta({
            description: 'The auth plugin to use to authenticate the user',
            examples: ['peertube-plugin-auth-saml2'],
          })
          .exactOptional(),
        role: UserRoleSchema.exactOptional(),
        adminFlags: UserAdminFlagsSchema.exactOptional(),
        password: PasswordSchema.exactOptional(),
        currentPassword: CurrentPasswordSchema.meta({
          description:
            'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersIdBlock: t.procedure
    .input(
      z.object({
        id: IdSchema,
        reason: z
          .string()
          .min(0)
          .max(500)
          .meta({ description: 'Optional reason for blocking the user' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdUnblock: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OauthClientsLocal: t.procedure.output(OAuthClientSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      z.object({
        token_type: z
          .string()
          .meta({ examples: ['Bearer'] })
          .exactOptional(),
        access_token: z
          .string()
          .meta({
            description: 'valid for 1 day',
            examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
          })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description: 'valid for 2 weeks',
            examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
          })
          .exactOptional(),
        expires_in: z
          .int()
          .min(0)
          .meta({ examples: [14399] })
          .exactOptional(),
        refresh_token_expires_in: z
          .int()
          .min(0)
          .meta({ examples: [1209600] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersIdTokenSessions: t.procedure
    .input(z.object({ id: IdSchema }))
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(TokenSessionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTokenSessionsTokenSessionIdRevoke: t.procedure
    .input(z.object({ id: IdSchema, tokenSessionId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(z.object({ email: z.string().meta({ description: 'User email' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(z.object({ email: z.string().meta({ description: 'Registration email' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(
      z.object({
        id: IdSchema,
        verificationString: z.url(),
        isPendingEmail: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(z.object({ registrationId: IdSchema, verificationString: z.url() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskResetPassword: t.procedure
    .input(z.object({ email: z.string().meta({ description: 'User email' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdResetPassword: t.procedure
    .input(z.object({ id: IdSchema, verificationString: z.url(), password: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorRequest: t.procedure
    .input(
      z.object({
        id: IdSchema,
        currentPassword: z
          .string()
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    )
    .output(z.array(RequestTwoFactorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      z.object({
        id: IdSchema,
        requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
        otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorDisable: t.procedure
    .input(
      z.object({
        id: IdSchema,
        currentPassword: z
          .string()
          .meta({
            description:
              'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(z.object({ userId: IdSchema, upload_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(
      z.object({
        userId: IdSchema,
        filename: z
          .string()
          .meta({
            description: 'Archive filename including extension',
            examples: ['user-export-6-2024-02-09T10_12_11.682Z'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(z.object({ userId: IdSchema, upload_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdImportsLatest: t.procedure
    .input(z.object({ userId: IdSchema }))
    .output(
      z.object({
        id: z.int().exactOptional(),
        state: z
          .object({ id: UserImportStateSchema.exactOptional(), label: z.string().exactOptional() })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdExportsRequest: t.procedure
    .input(
      z.object({
        userId: IdSchema,
        withVideoFiles: z
          .boolean()
          .meta({ description: 'Whether to include video files in the archive' })
          .exactOptional(),
      }),
    )
    .output(z.object({ export: z.object({ id: z.int().exactOptional() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdExports: t.procedure
    .input(z.object({ userId: IdSchema }))
    .output(
      z.object({
        id: z.int().exactOptional(),
        state: z
          .object({ id: UserExportStateSchema.exactOptional(), label: z.string().exactOptional() })
          .exactOptional(),
        size: z.int().meta({ description: 'Size of the archive file in bytes' }).exactOptional(),
        privateDownloadUrl: z
          .string()
          .meta({
            description:
              'This URL already contains the JWT token, so no additional authentication credentials are required',
          })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        expiresOn: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdExportsId: t.procedure
    .input(z.object({ userId: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.output(z.array(UserSchema)).query(() => {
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
      z.object({
        search: z.string().exactOptional(),
        searchAccount: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        videoId: z.int().exactOptional(),
        videoChannelId: z.int().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isHeldForReview: z.boolean().exactOptional(),
        includeCollaborations: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoCommentForOwnerOrAdminSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        includeCollaborations: z.boolean().exactOptional(),
        videoId: z.int().exactOptional(),
        targetUrl: z.string().exactOptional(),
        videoChannelSyncId: z.number().exactOptional(),
        search: z.string().exactOptional(),
        stateOneOf: z.array(z.unknown()).exactOptional(),
      }),
    )
    .output(VideoImportsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoQuotaUsed: t.procedure
    .output(
      z.object({
        videoQuotaUsed: z
          .number()
          .meta({
            description: 'The user video quota used so far in bytes',
            examples: [16810141515],
          })
          .exactOptional(),
        videoQuotaUsedDaily: z
          .number()
          .meta({ description: 'The user video quota used today in bytes', examples: [1681014151] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdOrUUIDRating: t.procedure
    .input(z.object({ videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(GetMeVideoRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideos: t.procedure
    .input(
      z.object({
        channelNameOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        sort: z
          .enum([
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
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        includeScheduledLive: z.boolean().exactOptional(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        stateOneOf: z.xor([z.unknown(), z.array(z.unknown())]).exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        includeCollaborations: z.boolean().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptions: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-channelUpdatedAt']).exactOptional(),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeSubscriptions: t.procedure
    .input(
      z.object({ uri: z.url().meta({ description: 'uri of the video channels to subscribe to' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsExist: t.procedure
    .input(z.object({ uris: z.array(z.url()) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsVideos: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        sort: z
          .enum([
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
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        includeScheduledLive: z.boolean().exactOptional(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        stateOneOf: z.xor([z.unknown(), z.array(z.unknown())]).exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(VideoChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      z.object({
        typeOneOf: z.array(NotificationTypeSchema).exactOptional(),
        unread: z.boolean().exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(NotificationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsRead: t.procedure
    .input(
      z.object({
        ids: z.array(z.int()).meta({ description: 'ids of the notifications to mark as read' }),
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
    .input(z.object({ feature: NewFeatureInfoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeHistoryVideos: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeHistoryVideosVideoIdOrUUID: t.procedure
    .input(z.object({ videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersRegister: t.procedure
    .input(
      z.intersection(
        RegisterUserSchema,
        z.object({
          registrationReason: z
            .string()
            .meta({
              description:
                'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        state: z
          .object({
            id: UserRegistrationStateSchema.exactOptional(),
            label: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(UserRegistrationRequestSchema)
    .output(
      z.object({
        state: z
          .object({
            id: UserRegistrationStateSchema.exactOptional(),
            label: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdAccept: t.procedure
    .input(
      z.object({
        registrationId: IdSchema,
        moderationResponse: z
          .string()
          .meta({ description: 'Moderation response to send to the user' }),
        preventEmailDelivery: z
          .boolean()
          .meta({
            description: "Set it to true if you don't want PeerTube to send an email to the user",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdReject: t.procedure
    .input(
      z.object({
        registrationId: IdSchema,
        moderationResponse: z
          .string()
          .meta({ description: 'Moderation response to send to the user' }),
        preventEmailDelivery: z
          .boolean()
          .meta({
            description: "Set it to true if you don't want PeerTube to send an email to the user",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(z.object({ registrationId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        search: z.string().exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt', 'state', '-state']).exactOptional(),
        stateOneOf: z.array(UserRegistrationStateSchema).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(UserRegistrationSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(ChangeOwnershipSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        channelId: z
          .int()
          .meta({ description: 'Target channel id owned by the authenticated user' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosOwnershipId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosVideoIdOrUUIDOwnership: t.procedure
    .input(
      z.object({
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        state: ChangeOwnershipStateSchema.exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(ChangeOwnershipSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosVideoIdOrUUIDGiveOwnership: t.procedure
    .input(
      z.object({
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        username: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsOwnership: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(ChangeOwnershipSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdAccept: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdRefuse: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsOwnershipId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleOwnership: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        state: ChangeOwnershipStateSchema.exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(ChangeOwnershipSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleGiveOwnership: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        username: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdStudioEdit: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdDuplicate: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        name: z
          .string()
          .min(3)
          .max(120)
          .meta({
            description:
              'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
          })
          .exactOptional(),
      }),
    )
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Videos: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        sort: z
          .enum([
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
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        includeScheduledLive: z.boolean().exactOptional(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        stateOneOf: z.xor([z.unknown(), z.array(z.unknown())]).exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecommendationsVideos: t.procedure
    .input(
      z.object({
        scope: VideoRecommendationScopeSetSchema.exactOptional(),
        videoId: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]).exactOptional(),
        count: z.int().min(1).max(30).default(10).exactOptional(),
        excludeVideoIds: z.array(IdSchema).max(50).exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLicences: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLanguages: t.procedure
    .input(z.object({ scope: z.literal('subtitle').exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdViews: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        currentTime: z
          .int()
          .meta({ description: 'timestamp within the video, in seconds', examples: [5] }),
        viewEvent: z
          .literal('seek')
          .meta({
            description:
              'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
          })
          .exactOptional(),
        sessionId: z
          .string()
          .meta({
            description:
              'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
          })
          .exactOptional(),
        client: z
          .string()
          .meta({
            description:
              'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
          })
          .exactOptional(),
        device: VideoStatsUserAgentDeviceSchema.meta({
          description:
            'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
        }).exactOptional(),
        operatingSystem: z
          .string()
          .meta({
            description:
              'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsOverall: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VideoStatsOverallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsUserAgent: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VideoStatsUserAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsRetention: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoStatsRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsTimeseriesMetric: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        metric: z.enum(['viewers', 'aggregateWatchTime']),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ upload_id: z.string() }))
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
    .input(z.object({ upload_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImports: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdCancel: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdRetry: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosIdImportRetry: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosImportsId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosLive: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLiveId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosLiveId: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        saveReplay: z.boolean().exactOptional(),
        replaySettings: LiveVideoReplaySettingsSchema.exactOptional(),
        permanentLive: z
          .boolean()
          .meta({ description: 'User can stream multiple times in a permanent live' })
          .exactOptional(),
        latencyMode: LiveVideoLatencyModeSchema.meta({
          description: 'User can select live latency mode if enabled by the instance',
        }).exactOptional(),
        dvrWindow: LiveVideoDVRWindowSchema.exactOptional(),
        schedules: z.array(LiveScheduleSchema).max(10).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(LiveVideoSessionResponseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdSource: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceFile: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        filename: z
          .string()
          .meta({
            description: 'Video filename including extension',
            examples: ['what_is_peertube.mp4'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeAbuses: t.procedure
    .input(
      z.object({
        id: z.int().exactOptional(),
        state: AbuseStateSetSchema.exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AbuseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Abuses: t.procedure
    .input(
      z.object({
        id: z.int().exactOptional(),
        predefinedReason: PredefinedAbuseReasonsSchema.exactOptional(),
        search: z.string().exactOptional(),
        state: AbuseStateSetSchema.exactOptional(),
        searchReporter: z.string().exactOptional(),
        searchReportee: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        searchVideoChannel: z.string().exactOptional(),
        videoIs: z.enum(['deleted', 'blacklisted']).exactOptional(),
        filter: z.enum(['video', 'comment', 'account']).exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AbuseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      z.object({
        reason: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Reason why the user reports this video' }),
        predefinedReasons: PredefinedAbuseReasonsSchema.exactOptional(),
        video: z
          .object({
            id: z.unknown().meta({ description: 'Video id to report' }).exactOptional(),
            startAt: z
              .int()
              .min(0)
              .meta({
                description: 'Timestamp in the video that marks the beginning of the report',
              })
              .exactOptional(),
            endAt: z
              .int()
              .min(0)
              .meta({ description: 'Timestamp in the video that marks the ending of the report' })
              .exactOptional(),
          })
          .exactOptional(),
        comment: z
          .object({
            id: IdSchema.meta({ description: 'Comment id to report' }).exactOptional(),
            videoUUID: z
              .uuid()
              .meta({
                description:
                  'UUID of the video of the comment, required to report a comment of an unlisted video',
              })
              .exactOptional(),
          })
          .exactOptional(),
        account: z
          .object({ id: z.int().meta({ description: 'Account id to report' }).exactOptional() })
          .exactOptional(),
      }),
    )
    .output(z.object({ abuse: z.object({ id: IdSchema.exactOptional() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbusesAbuseId: t.procedure
    .input(
      z.object({
        abuseId: IdSchema,
        state: AbuseStateSetSchema.exactOptional(),
        moderationComment: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Update the report comment visible only to the moderation team' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseId: t.procedure.input(z.object({ abuseId: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AbusesAbuseIdMessages: t.procedure
    .input(z.object({ abuseId: IdSchema }))
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AbuseMessageSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbusesAbuseIdMessages: t.procedure
    .input(
      z.object({
        abuseId: IdSchema,
        message: z.string().min(2).max(3000).meta({ description: 'Message to send' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageId: t.procedure
    .input(z.object({ abuseId: IdSchema, abuseMessageId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdBlacklist: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        reason: z
          .string()
          .meta({ description: 'Reason for the block (displayed publicly)' })
          .exactOptional(),
        internalNote: z
          .string()
          .meta({ description: 'Internal note for moderators/admins' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdBlacklist: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        reason: z.string().meta({ description: 'Reason for the block (public)' }).exactOptional(),
        unfederate: z
          .boolean()
          .meta({ description: 'Whether to unfederate the video' })
          .exactOptional(),
        internalNote: z
          .string()
          .meta({ description: 'Internal note for moderators/admins' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosBlacklist: t.procedure
    .input(
      z.object({
        type: z.union([z.literal(1), z.literal(2)]).exactOptional(),
        search: z.string().exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .enum([
            '-id',
            'name',
            '-duration',
            '-views',
            '-likes',
            '-dislikes',
            '-uuid',
            '-createdAt',
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoBlacklistSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStoryboards: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(z.object({ storyboards: z.array(StoryboardSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoCaptionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCaptionsGenerate: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        forceTranscription: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdChapters: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoChaptersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdChapters: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        chapters: z
          .array(z.object({ title: z.string().exactOptional(), timecode: z.int().exactOptional() }))
          .max(500)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacy: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      z.object({
        policy: z
          .object({
            id: VideoEmbedPrivacySchema.exactOptional(),
            label: z
              .string()
              .meta({ examples: ['Allowlist'] })
              .exactOptional(),
          })
          .exactOptional(),
        domains: z.array(z.string().meta({ examples: ['example.com'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdEmbedPrivacy: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        policy: VideoEmbedPrivacySchema.exactOptional(),
        domains: z
          .array(z.string().meta({ examples: ['example.com'] }))
          .max(500)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacyAllowed: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), domain: z.string() }))
    .output(
      z.object({
        domainAllowed: z.boolean().exactOptional(),
        userBypassAllowed: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdPasswords: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(VideoPasswordListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdPasswords: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        passwords: AddVideoPasswordsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdPasswords: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        password: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdPasswordsPasswordId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), passwordId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannels: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannels: t.procedure
    .input(VideoChannelCreateSchema)
    .output(z.object({ videoChannel: z.object({ id: IdSchema.exactOptional() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(VideoChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        body: VideoChannelUpdateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandle: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        sort: z
          .enum([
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
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        includeScheduledLive: z.boolean().exactOptional(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        stateOneOf: z.xor([z.unknown(), z.array(z.unknown())]).exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleActivities: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(ChannelActivityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        playlistType: VideoPlaylistTypeSetSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        startPosition: z
          .int()
          .min(1)
          .meta({ description: 'Start position of the element to reorder' }),
        insertAfterPosition: z
          .int()
          .min(0)
          .meta({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
        reorderLength: z
          .int()
          .min(1)
          .meta({ description: 'How many element from `startPosition` to reorder' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleFollowers: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleAvatarPick: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleBannerPick: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(z.object({ banners: z.array(ActorImageSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleImportVideos: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        externalChannelUrl: z
          .string()
          .meta({ examples: ['https://youtube.com/c/UC_myfancychannel'] }),
        videoChannelSyncId: z
          .int()
          .meta({
            description:
              'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncs: t.procedure
    .input(VideoChannelSyncCreateSchema)
    .output(z.object({ videoChannelSync: VideoChannelSyncSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelSyncsChannelSyncId: t.procedure
    .input(z.object({ channelSyncId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncsChannelSyncIdSync: t.procedure
    .input(z.object({ channelSyncId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideosId: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        raw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PlayerVideoSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideosId: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        theme: PlayerThemeVideoSettingSchema,
      }),
    )
    .output(PlayerVideoSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        raw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PlayerChannelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        theme: PlayerThemeChannelSettingSchema,
      }),
    )
    .output(PlayerChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideoPlaylists: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        playlistType: VideoPlaylistTypeSetSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylists: t.procedure
    .output(
      z.object({
        videoPlaylist: z
          .object({
            id: IdSchema.exactOptional(),
            uuid: UUIDv4Schema.exactOptional(),
            shortUUID: z.unknown().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlistId: IdSchema }))
    .output(VideoPlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlistId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlistId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      z.object({
        playlistId: IdSchema,
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z
          .array(
            z.object({
              id: IdSchema.meta({ description: 'Playlist element id' }).exactOptional(),
              position: z
                .int()
                .meta({ examples: [2] })
                .exactOptional(),
              startTimestamp: z
                .int()
                .nullable()
                .meta({ examples: [10] })
                .exactOptional(),
              stopTimestamp: z
                .int()
                .nullable()
                .meta({ examples: [41] })
                .exactOptional(),
              video: VideoSchema.exactOptional(),
            }),
          )
          .max(100)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      z.object({
        playlistId: IdSchema,
        videoId: z
          .xor([z.unknown(), z.unknown()])
          .meta({ description: 'Video to add in the playlist' }),
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        videoPlaylistElement: z
          .object({
            id: z
              .int()
              .meta({ examples: [2] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideosReorder: t.procedure
    .input(
      z.object({
        playlistId: IdSchema,
        startPosition: z
          .int()
          .min(1)
          .meta({ description: 'Start position of the element to reorder' }),
        insertAfterPosition: z
          .int()
          .min(0)
          .meta({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
        reorderLength: z
          .int()
          .min(1)
          .meta({ description: 'How many element from `startPosition` to reorder' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      z.object({
        playlistId: IdSchema,
        playlistElementId: IdSchema,
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(z.object({ playlistId: IdSchema, playlistElementId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(z.object({ videoIds: z.array(z.unknown()) }))
    .output(
      z.object({
        videoId: z
          .array(
            z.object({
              playlistElementId: z.int().exactOptional(),
              playlistId: z.int().exactOptional(),
              startTimestamp: z.int().nullable().exactOptional(),
              stopTimestamp: z.int().nullable().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoPlaylists: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        playlistType: VideoPlaylistTypeSetSchema.exactOptional(),
        includeCollaborations: z.boolean().exactOptional(),
        channelNameOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        withStats: z.boolean().exactOptional(),
        statsDays: z
          .union([z.literal(30), z.literal(90), z.literal(365), z.literal(0)])
          .default(30)
          .exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        includeCollaborations: z.boolean().exactOptional(),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        includeCollaborations: z.boolean().exactOptional(),
      }),
    )
    .output(VideoChannelSyncListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameRatings: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        rating: z.enum(['like', 'dislike']).exactOptional(),
      }),
    )
    .output(z.array(VideoRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreads: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-createdAt', '-totalReplies']).exactOptional(),
      }),
    )
    .output(CommentThreadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentThreads: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), text: z.unknown() }))
    .output(CommentThreadPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreadsThreadId: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        threadId: z.int(),
        maxDepth: z.int().min(1).max(10).default(5).exactOptional(),
        repliesPerLevel: z.int().min(1).max(30).default(10).exactOptional(),
      }),
    )
    .output(VideoCommentThreadTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentsCommentIdReplies: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        commentId: IdSchema,
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['createdAt', '-createdAt']).default('createdAt').exactOptional(),
        maxDepth: z.int().min(1).max(10).default(5).exactOptional(),
        repliesPerLevel: z.int().min(1).max(30).default(10).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ description: 'Total number of direct replies of the comment', examples: [13] })
          .exactOptional(),
        data: z.array(VideoCommentThreadTreeSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosComments: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        searchAccount: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        videoId: z.int().exactOptional(),
        videoChannelId: z.int().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        onLocalVideo: z.boolean().exactOptional(),
        includeMuted: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoCommentForOwnerOrAdminSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        commentId: IdSchema,
        text: z.unknown(),
      }),
    )
    .output(CommentThreadPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCommentsCommentId: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentIdApprove: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdRate: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        rating: z.enum(['like', 'dislike']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebVideos: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        transcodingType: z.enum(['hls', 'web-video']),
        forceTranscoding: z
          .boolean()
          .default(false)
          .meta({ description: 'If the video is stuck in transcoding state, do it anyway' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      z.object({
        search: z.string(),
        uuids: z.any().exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        sort: z
          .enum([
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
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .xor([VideoAIUsageSetSchema, z.array(VideoAIUsageSetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        includeScheduledLive: z.boolean().exactOptional(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        stateOneOf: z.xor([z.unknown(), z.array(z.unknown())]).exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.boolean().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        durationMin: z.int().exactOptional(),
        durationMax: z.int().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoChannels: t.procedure
    .input(
      z.object({
        search: z.string(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        host: z.string().exactOptional(),
        handles: z.any().exactOptional(),
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoPlaylists: t.procedure
    .input(
      z.object({
        search: z.string(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        host: z.string().exactOptional(),
        uuids: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(
      z.object({
        accounts: z.array(z.string()).exactOptional(),
        hosts: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BlockStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AccountBlockSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      z.object({
        accountName: z
          .string()
          .meta({
            description: 'Account name to block (format: name@host)',
            examples: ['user@example.com'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistAccountsAccountName: t.procedure
    .input(z.object({ accountName: z.string().meta({ examples: ['user@example.com'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistServers: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(ServerBlockSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistServers: t.procedure
    .input(
      z.object({
        host: z.string().meta({ description: 'Server host to block', examples: ['example.com'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistServersHost: t.procedure
    .input(z.object({ host: z.string().meta({ examples: ['example.com'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        subscriptionName: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AccountBlockSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistAccounts: t.procedure
    .input(
      z.object({
        accountName: z
          .string()
          .meta({
            description: 'account to block, in the form `username@domain`',
            examples: ['chocobozzz@example.org'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistAccountsAccountName: t.procedure
    .input(z.object({ accountName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistServers: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        subscriptionName: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(ServerBlockSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistServers: t.procedure
    .input(z.object({ host: z.hostname().meta({ description: 'server domain to block' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistServersHost: t.procedure
    .input(z.object({ host: z.hostname() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistSubscriptions: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(BlocklistSubscriptionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistSubscriptions: t.procedure
    .input(z.object({ url: z.url() }))
    .output(BlocklistSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistSubscriptionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistPublicLog: t.procedure
    .input(z.object({ startDate: z.iso.datetime({ offset: true }) }))
    .output(AutoMuteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ServerRedundancyHost: t.procedure
    .input(
      z.object({
        host: z.hostname(),
        redundancyAllowed: z
          .boolean()
          .meta({ description: "allow mirroring of the host's local videos" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerRedundancyVideos: t.procedure
    .input(
      z.object({
        target: z.enum(['my-videos', 'remote-videos']),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.literal('name').exactOptional(),
      }),
    )
    .output(z.array(VideoRedundancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerRedundancyVideos: t.procedure
    .input(z.object({ videoId: z.unknown() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerRedundancyVideosRedundancyId: t.procedure
    .input(z.object({ redundancyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerStats: t.procedure.output(ServerStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ServerContact: t.procedure
    .input(
      z.object({
        fromName: z.string().meta({ description: 'Display name of the sender' }),
        fromEmail: z.email().meta({ description: 'Email address of the sender' }),
        subject: z.string().meta({ description: 'Subject of the message' }).exactOptional(),
        body: z.string().meta({ description: 'Message body' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerDebug: t.procedure
    .output(
      z.object({
        ip: z.string().exactOptional(),
        activityPubMessagesWaiting: z.int().exactOptional(),
        secondariesUp: z
          .int()
          .meta({ description: 'Number of secondary processes that recently sent a heartbeat' })
          .exactOptional(),
        processes: z
          .array(
            z.object({
              id: z.string().exactOptional(),
              role: z.enum(['primary', 'secondary']).exactOptional(),
              hostname: z.string().exactOptional(),
              pid: z.int().exactOptional(),
              version: z.string().exactOptional(),
              startedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the process started to serve requests' })
                .exactOptional(),
              lastSeenAt: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Processes of the platform that recently sent a heartbeat, the primary first',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerDebugRunCommand: t.procedure
    .input(
      z.xor([
        z.object({
          command: z.enum([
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
        z.object({ command: z.literal('test-emails'), email: z.email() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerLogsClient: t.procedure.input(SendClientLogSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerLogs: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerAuditLogs: t.procedure
    .input(
      z.object({
        format: z.enum(['array', 'list']).default('array').exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
        search: z.string().exactOptional(),
        entityType: AuditLogEntityTypeSchema.exactOptional(),
        entityId: z.int().exactOptional(),
        action: AuditLogActionSchema.exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.array(AuditLogSchema).meta({ description: 'Default `array` format' }),
        z
          .object({
            total: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            data: z.array(AuditLogSchema).exactOptional(),
          })
          .meta({ description: '`list` format' }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plugins: t.procedure
    .input(
      z.object({
        pluginType: z.int().exactOptional(),
        uninstalled: z.boolean().exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(PluginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsAvailable: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        pluginType: z.int().exactOptional(),
        currentPeerTubeEngine: z.string().exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    )
    .output(PluginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsInstall: t.procedure
    .input(
      z.xor([
        z.strictObject({
          npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
          currentPassword: CurrentPasswordSchema.exactOptional(),
        }),
        z.strictObject({
          path: z.string(),
          currentPassword: CurrentPasswordSchema.exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUpdate: t.procedure
    .input(
      z.xor([
        z.strictObject({
          npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
          currentPassword: CurrentPasswordSchema.exactOptional(),
        }),
        z.strictObject({
          path: z.string(),
          currentPassword: CurrentPasswordSchema.exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUninstall: t.procedure
    .input(
      z.object({
        npmName: z
          .string()
          .meta({
            description: 'name of the plugin/theme in its package.json',
            examples: ['peertube-plugin-auth-ldap'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmName: t.procedure
    .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PluginsNpmNameSettings: t.procedure
    .input(
      z.object({
        npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
        settings: z.any().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNamePublicSettings: t.procedure
    .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNameRegisteredSettings: t.procedure
    .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
    .output(z.any())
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
    .input(z.object({ registrationTokenId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersRegistrationTokens: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(RunnerRegistrationTokenSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersRegister: t.procedure
    .input(
      z.object({
        registrationToken: z.string(),
        name: z.string(),
        description: z.string().exactOptional(),
        version: RunnerVersionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.int().meta({ description: 'Runner id' }).exactOptional(),
        runnerToken: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersUnregister: t.procedure
    .input(z.object({ runnerToken: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersRunnerId: t.procedure
    .input(z.object({ runnerId: z.int(), runnerToken: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Runners: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(RunnerSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsRequest: t.procedure
    .input(
      z.object({
        runnerToken: z.string(),
        jobTypes: z
          .array(z.string())
          .meta({ description: 'Filter jobs depending on their types' })
          .exactOptional(),
        version: RunnerVersionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        availableJobs: z
          .array(
            z.object({
              uuid: UUIDv4Schema.exactOptional(),
              type: RunnerJobTypeSchema.exactOptional(),
              payload: RunnerJobPayloadSchema.exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAccept: t.procedure
    .input(z.object({ jobUUID: UUIDv4Schema, runnerToken: z.string() }))
    .output(
      z.object({
        job: z
          .intersection(RunnerJobSchema, z.object({ jobToken: z.string().exactOptional() }))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAbort: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        runnerToken: z.string(),
        jobToken: z.string(),
        reason: z.string().meta({ description: 'Why the runner aborts this job' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDUpdate: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        runnerToken: z.string(),
        jobToken: z.string(),
        progress: z
          .int()
          .meta({ description: 'Update job progression percentage (optional)' })
          .exactOptional(),
        payload: z
          .union([
            z
              .object({
                type: z.enum(['add-chunk', 'remove-chunk']).exactOptional(),
                masterPlaylistFile: z.file().exactOptional(),
                resolutionPlaylistFile: z.file().exactOptional(),
                resolutionPlaylistFilename: z.string().exactOptional(),
                videoChunkFile: z.file().exactOptional(),
                videoChunkFilename: z.string().exactOptional(),
              })
              .meta({ description: 'Provide live transcoding chunks update' }),
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDError: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        runnerToken: z.string(),
        jobToken: z.string(),
        message: z.string().meta({ description: 'Why the runner failed to process this job' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDSuccess: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        runnerToken: z.string(),
        jobToken: z.string(),
        payload: z.union([
          z.object({ videoFile: z.file().exactOptional() }),
          z.object({
            videoFile: z.file().exactOptional(),
            resolutionPlaylistFile: z.file().exactOptional(),
          }),
          z.object({ videoFile: z.file().exactOptional() }),
          z.object({}),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename: t.procedure
    .input(
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        filename: z.string(),
        runnerToken: z.string(),
        jobToken: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDCancel: t.procedure
    .input(z.object({ jobUUID: UUIDv4Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersJobsJobUUID: t.procedure
    .input(z.object({ jobUUID: UUIDv4Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersJobs: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z.enum(['updatedAt', 'createdAt', 'priority', 'state', 'progress']).exactOptional(),
        search: z.string().exactOptional(),
        stateOneOf: z.array(RunnerJobStateSchema).exactOptional(),
        typeOneOf: z.array(RunnerJobTypeSchema).exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(RunnerJobAdminSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(z.object({ accountName: z.string() }))
    .output(CommentAutoTagPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(
      z.object({
        accountName: z.string(),
        review: z
          .array(z.string())
          .meta({ description: 'Auto tags that automatically set the comment in review state' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsAccountsAccountNameAvailable: t.procedure
    .input(z.object({ accountName: z.string() }))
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
      z.object({
        autoBlock: z
          .array(z.string())
          .meta({
            description: 'Auto tags that will automatically block videos matching these tags',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(z.object({ accountName: z.string() }))
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(WatchedWordsListsSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(
      z.object({
        accountName: z.string(),
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({ watchedWordsList: z.object({ id: z.int().exactOptional() }).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(
      z.object({
        accountName: z.string(),
        listId: z.string(),
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(z.object({ accountName: z.string(), listId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerLists: t.procedure
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(WatchedWordsListsSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerLists: t.procedure
    .input(
      z.object({
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({ watchedWordsList: z.object({ id: z.int().exactOptional() }).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsServerListsListId: t.procedure
    .input(
      z.object({
        listId: z.string(),
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerListsListId: t.procedure
    .input(z.object({ listId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(
      z.object({
        accountName: z.string(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(WatchedWordsSubscriptionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(z.object({ accountName: z.string(), url: z.url() }))
    .output(WatchedWordsSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId: t.procedure
    .input(z.object({ accountName: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(WatchedWordsSubscriptionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(z.object({ url: z.url() }))
    .output(WatchedWordsSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerSubscriptionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateLanguage: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .nullable()
          .meta({ description: 'Language code to set', examples: ['en-US'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateInterfaceLanguage: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .nullable()
          .meta({
            description: 'Language code to set, or `null` to clear the preference',
            examples: ['en-US'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleCollaborators: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoChannelCollaboratorSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsInvite: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        accountHandle: z
          .string()
          .meta({ description: 'Local user username to invite' })
          .exactOptional(),
      }),
    )
    .output(z.object({ collaborator: VideoChannelCollaboratorSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        collaboratorId: IdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        collaboratorId: IdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        collaboratorId: IdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
