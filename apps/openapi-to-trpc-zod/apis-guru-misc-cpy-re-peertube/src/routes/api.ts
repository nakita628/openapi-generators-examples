import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AbuseMessageSchema,
  AbuseSchema,
  AbuseStateSetSchema,
  AccountSchema,
  ActorImageSchema,
  AddUserResponseSchema,
  AddUserSchema,
  BlockStatusSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CustomHomepageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  IdSchema,
  JobSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  NotificationListResponseSchema,
  NotificationSettingValueSchema,
  OAuthClientSchema,
  PasswordSchema,
  PlaybackMetricCreateSchema,
  PluginResponseSchema,
  PluginSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  SendClientLogSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerConfigSchema,
  ServerStatsSchema,
  ShortUUIDSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UserAdminFlagsSchema,
  UserRegistrationRequestSchema,
  UserRegistrationSchema,
  UserRoleSchema,
  UserSchema,
  UserWithStatsSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelCreateSchema,
  VideoChannelListSchema,
  VideoChannelSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelSyncSchema,
  VideoChannelUpdateSchema,
  VideoCommentThreadTreeSchema,
  VideoDetailsSchema,
  VideoImportsListSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPlaylistSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoSourceSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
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
        data: z.array(AbuseSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      z.object({
        account: z
          .object({ id: z.int().meta({ description: 'Account id to report' }).exactOptional() })
          .exactOptional(),
        comment: z
          .object({ id: IdSchema.meta({ description: 'Comment id to report' }).exactOptional() })
          .exactOptional(),
        predefinedReasons: PredefinedAbuseReasonsSchema.exactOptional(),
        reason: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Reason why the user reports this video' }),
        video: z
          .object({
            endAt: z
              .int()
              .min(0)
              .meta({ description: 'Timestamp in the video that marks the ending of the report' })
              .exactOptional(),
            id: z.unknown().meta({ description: 'Video id to report' }).exactOptional(),
            startAt: z
              .int()
              .min(0)
              .meta({
                description: 'Timestamp in the video that marks the beginning of the report',
              })
              .exactOptional(),
          })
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
        moderationComment: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Update the report comment visible only to the moderation team' })
          .exactOptional(),
        state: AbuseStateSetSchema.exactOptional(),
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
        data: z.array(AbuseMessageSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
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
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsName: t.procedure
    .input(
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    )
    .output(AccountSchema)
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
        data: z.array(FollowSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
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
      }),
    )
    .output(VideoChannelSyncListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        withStats: z.boolean().exactOptional(),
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
      }),
    )
    .output(
      z.object({
        data: z.array(VideoPlaylistSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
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
  postApiV1JobsPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1JobsResume: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobsState: t.procedure
    .input(
      z.object({
        state: z.enum(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
        jobType: z
          .enum([
            'activitypub-follow',
            'activitypub-http-broadcast',
            'activitypub-http-fetcher',
            'activitypub-http-unicast',
            'email',
            'video-transcoding',
            'video-file-import',
            'video-import',
            'videos-views-stats',
            'activitypub-refresher',
            'video-redundancy',
            'video-live-ending',
            'video-channel-import',
          ])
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
        data: z.array(JobSchema).max(100).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetricsPlayback: t.procedure.input(PlaybackMetricCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OauthClientsLocal: t.procedure.output(OAuthClientSchema).query(() => {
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
        z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
        z.strictObject({ path: z.string() }),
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
  postApiV1PluginsUpdate: t.procedure
    .input(
      z.xor([
        z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
        z.strictObject({ path: z.string() }),
      ]),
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
      }),
    )
    .output(
      z.object({
        data: z.array(VideoPlaylistSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      z.object({
        search: z.string(),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        uuids: z.any().exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .enum(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'])
          .exactOptional(),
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
  getApiV1ServerAuditLogs: t.procedure.output(z.array(z.string())).query(() => {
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
        data: z.array(FollowSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersNameWithHost: t.procedure
    .input(z.object({ nameWithHost: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostAccept: t.procedure
    .input(z.object({ nameWithHost: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostReject: t.procedure
    .input(z.object({ nameWithHost: z.email() }))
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
        data: z.array(FollowSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      z.object({
        handles: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        hosts: z
          .array(z.hostname())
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
  getApiV1ServerLogs: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ServerLogsClient: t.procedure.input(SendClientLogSchema).mutation(() => {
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
  getApiV1ServerStats: t.procedure.output(ServerStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Users: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        blocked: z.boolean().exactOptional(),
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
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(z.object({ email: z.string().meta({ description: 'User email' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.output(z.array(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMe: t.procedure.input(UpdateMeSchema).mutation(() => {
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
        data: z.array(AbuseSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() }))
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
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMeHistoryVideosVideoId: t.procedure
    .input(z.object({ videoId: z.unknown() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(
      z.object({
        abuseAsModerator: NotificationSettingValueSchema.exactOptional(),
        autoInstanceFollowing: NotificationSettingValueSchema.exactOptional(),
        blacklistOnMyVideo: NotificationSettingValueSchema.exactOptional(),
        commentMention: NotificationSettingValueSchema.exactOptional(),
        myVideoImportFinished: NotificationSettingValueSchema.exactOptional(),
        myVideoPublished: NotificationSettingValueSchema.exactOptional(),
        newCommentOnMyVideo: NotificationSettingValueSchema.exactOptional(),
        newFollow: NotificationSettingValueSchema.exactOptional(),
        newInstanceFollower: NotificationSettingValueSchema.exactOptional(),
        newUserRegistration: NotificationSettingValueSchema.exactOptional(),
        newVideoFromSubscription: NotificationSettingValueSchema.exactOptional(),
        videoAutoBlacklistAsModerator: NotificationSettingValueSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      z.object({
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
  getApiV1UsersMeSubscriptions: t.procedure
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
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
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
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(z.object({ videoIds: z.array(z.unknown()) }))
    .output(
      z.object({
        videoId: z
          .array(
            z.object({
              playlistElementId: z.int().exactOptional(),
              playlistId: z.int().exactOptional(),
              startTimestamp: z.int().exactOptional(),
              stopTimestamp: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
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
  getApiV1UsersMeVideos: t.procedure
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
    .output(VideoListResponseSchema)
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
        targetUrl: z.string().exactOptional(),
        videoChannelSyncId: z.number().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(VideoImportsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdRating: t.procedure
    .input(z.object({ videoId: z.unknown() }))
    .output(GetMeVideoRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegister: t.procedure.input(RegisterUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      z.object({
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        search: z.string().exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt', 'state', '-state']).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(UserRegistrationSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(z.object({ email: z.string().meta({ description: 'Registration email' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(UserRegistrationRequestSchema)
    .output(UserRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(z.object({ registrationId: IdSchema }))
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
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(z.object({ registrationId: IdSchema, verificationString: z.url() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      z.object({
        access_token: z
          .string()
          .meta({
            description: 'valid for 1 day',
            examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'],
          })
          .exactOptional(),
        expires_in: z
          .int()
          .min(0)
          .meta({ examples: [14399] })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description: 'valid for 2 weeks',
            examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'],
          })
          .exactOptional(),
        refresh_token_expires_in: z
          .int()
          .min(0)
          .meta({ examples: [1209600] })
          .exactOptional(),
        token_type: z
          .string()
          .meta({ examples: ['Bearer'] })
          .exactOptional(),
      }),
    )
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
        adminFlags: UserAdminFlagsSchema.exactOptional(),
        email: z.unknown().meta({ description: 'The updated email of the user' }).exactOptional(),
        emailVerified: z
          .boolean()
          .meta({ description: 'Set the email as verified' })
          .exactOptional(),
        password: PasswordSchema.exactOptional(),
        pluginAuth: z
          .string()
          .nullable()
          .meta({
            description: 'The auth plugin to use to authenticate the user',
            examples: ['peertube-plugin-auth-saml2'],
          })
          .exactOptional(),
        role: UserRoleSchema.exactOptional(),
        videoQuota: z
          .int()
          .meta({ description: 'The updated video quota of the user in bytes' })
          .exactOptional(),
        videoQuotaDaily: z
          .int()
          .meta({ description: 'The updated daily video quota of the user in bytes' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      z.object({
        id: IdSchema,
        otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
        requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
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
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    )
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
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(
      z.object({
        id: IdSchema,
        isPendingEmail: z.boolean().exactOptional(),
        verificationString: z.url(),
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
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .mutation(() => {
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
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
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
        data: z.array(FollowSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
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
        data: z.array(VideoPlaylistSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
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
        data: z.array(VideoPlaylistSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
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
            shortUUID: z.unknown().exactOptional(),
            uuid: UUIDv4Schema.exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure.output(z.array(z.string())).query(() => {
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
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      z.object({
        playlistId: IdSchema,
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
        videoId: z
          .xor([z.unknown(), z.unknown()])
          .meta({ description: 'Video to add in the playlist' }),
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
        startPosition: z
          .int()
          .min(1)
          .meta({ description: 'Start position of the element to reorder' }),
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
  getApiV1Videos: t.procedure
    .input(
      z.object({
        categoryOneOf: z
          .xor([VideoCategorySetSchema, z.array(VideoCategorySetSchema)])
          .exactOptional(),
        isLive: z.boolean().exactOptional(),
        tagsOneOf: z.xor([z.string(), z.array(z.string()).max(5)]).exactOptional(),
        tagsAllOf: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        licenceOneOf: z
          .xor([VideoLicenceSetSchema, z.array(VideoLicenceSetSchema)])
          .exactOptional(),
        languageOneOf: z
          .xor([VideoLanguageSetSchema, z.array(VideoLanguageSetSchema)])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z.int().min(0).exactOptional(),
        count: z.int().min(1).max(100).default(15).exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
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
        data: z.array(VideoBlacklistSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImports: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1VideosImportsId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdCancel: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLanguages: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLicences: t.procedure.output(z.array(z.string())).query(() => {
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
        latencyMode: LiveVideoLatencyModeSchema.meta({
          description: 'User can select live latency mode if enabled by the instance',
        }).exactOptional(),
        permanentLive: z
          .boolean()
          .meta({ description: 'User can stream multiple times in a permanent live' })
          .exactOptional(),
        saveReplay: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      z.object({
        data: z.array(LiveVideoSessionResponseSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure.output(z.array(z.string())).query(() => {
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
  postApiV1VideosIdBlacklist: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      z.object({
        data: z.array(VideoCaptionSchema).exactOptional(),
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .query(() => {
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
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]), threadId: z.int() }))
    .output(VideoCommentThreadTreeSchema)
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
  getApiV1VideosIdDescription: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      z
        .string()
        .min(3)
        .max(10000)
        .nullable()
        .meta({
          examples: [
            '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdGiveOwnership: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoSessionResponseSchema)
    .query(() => {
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
  postApiV1VideosIdSource: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoSourceSchema)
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
  postApiV1VideosIdStudioEdit: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      z.object({
        id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        transcodingType: z.enum(['hls', 'webtorrent']),
      }),
    )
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdWatching: t.procedure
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebtorrent: t.procedure
    .input(z.object({ id: z.xor([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
