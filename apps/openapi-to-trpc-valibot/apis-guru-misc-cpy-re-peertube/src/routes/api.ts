import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
          data: v.array(AbuseSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      v.object({
        account: v.optional(
          v.partial(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account id to report')),
            }),
          ),
        ),
        comment: v.optional(
          v.partial(v.object({ id: v.pipe(IdSchema, v.description('Comment id to report')) })),
        ),
        predefinedReasons: v.optional(PredefinedAbuseReasonsSchema),
        reason: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
          v.description('Reason why the user reports this video'),
        ),
        video: v.optional(
          v.partial(
            v.object({
              endAt: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Timestamp in the video that marks the ending of the report'),
              ),
              id: v.pipe(v.unknown(), v.description('Video id to report')),
              startAt: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Timestamp in the video that marks the beginning of the report'),
              ),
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
        moderationComment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
            v.description('Update the report comment visible only to the moderation team'),
          ),
        ),
        state: v.optional(AbuseStateSetSchema),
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
          data: v.array(AbuseMessageSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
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
  getApiV1Accounts: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
          data: v.array(FollowSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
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
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(VideoChannelSyncListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        withStats: v.optional(v.boolean()),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(VideoChannelListSchema)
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
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(VideoPlaylistSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        isLive: v.optional(v.boolean()),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(v.partial(v.object({ accounts: v.array(v.string()), hosts: v.array(v.string()) })))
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
  postApiV1JobsPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1JobsResume: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobsState: t.procedure
    .input(
      v.object({
        state: v.picklist(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
        jobType: v.optional(
          v.picklist([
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
          ]),
        ),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(v.array(JobSchema), v.maxLength(100)),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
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
        }),
        v.strictObject({ path: v.string() }),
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
  postApiV1PluginsUpdate: t.procedure
    .input(
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
        }),
        v.strictObject({ path: v.string() }),
      ]),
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
  getApiV1SearchVideoChannels: t.procedure
    .input(
      v.object({
        search: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        searchTarget: v.optional(v.picklist(['local', 'search-index'])),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(VideoPlaylistSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      v.object({
        search: v.string(),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        isLive: v.optional(v.boolean()),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        uuids: v.optional(v.any()),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        searchTarget: v.optional(v.picklist(['local', 'search-index'])),
        sort: v.optional(
          v.picklist([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-match',
          ]),
        ),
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
  getApiV1ServerAuditLogs: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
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
      }),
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
          data: v.array(FollowSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersNameWithHost: t.procedure
    .input(v.object({ nameWithHost: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostAccept: t.procedure
    .input(v.object({ nameWithHost: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostReject: t.procedure
    .input(v.object({ nameWithHost: v.pipe(v.string(), v.email()) }))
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
          data: v.array(FollowSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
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
          handles: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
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
  getApiV1ServerLogs: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ServerLogsClient: t.procedure.input(SendClientLogSchema).mutation(() => {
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
  getApiV1ServerStats: t.procedure.output(ServerStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Users: t.procedure
    .input(
      v.object({
        search: v.optional(v.string()),
        blocked: v.optional(v.boolean()),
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
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.description('User email')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.output(v.array(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMe: t.procedure.input(UpdateMeSchema).mutation(() => {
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
          data: v.array(AbuseSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) })))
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
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMeHistoryVideosVideoId: t.procedure
    .input(v.object({ videoId: v.unknown() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(
      v.partial(
        v.object({
          abuseAsModerator: NotificationSettingValueSchema,
          autoInstanceFollowing: NotificationSettingValueSchema,
          blacklistOnMyVideo: NotificationSettingValueSchema,
          commentMention: NotificationSettingValueSchema,
          myVideoImportFinished: NotificationSettingValueSchema,
          myVideoPublished: NotificationSettingValueSchema,
          newCommentOnMyVideo: NotificationSettingValueSchema,
          newFollow: NotificationSettingValueSchema,
          newInstanceFollower: NotificationSettingValueSchema,
          newUserRegistration: NotificationSettingValueSchema,
          newVideoFromSubscription: NotificationSettingValueSchema,
          videoAutoBlacklistAsModerator: NotificationSettingValueSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      v.object({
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
  getApiV1UsersMeSubscriptions: t.procedure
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
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        isLive: v.optional(v.boolean()),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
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
                startTimestamp: v.pipe(v.number(), v.integer()),
                stopTimestamp: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    )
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
  getApiV1UsersMeVideos: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        targetUrl: v.optional(v.string()),
        videoChannelSyncId: v.optional(v.number()),
        search: v.optional(v.string()),
      }),
    )
    .output(VideoImportsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdRating: t.procedure
    .input(v.object({ videoId: v.unknown() }))
    .output(GetMeVideoRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegister: t.procedure.input(RegisterUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        search: v.optional(v.string()),
        sort: v.optional(v.picklist(['-createdAt', 'createdAt', 'state', '-state'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(UserRegistrationSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.description('Registration email')) }))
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
    .input(v.object({ registrationId: IdSchema }))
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
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(v.object({ registrationId: IdSchema, verificationString: v.pipe(v.string(), v.url()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.description('valid for 1 day'),
            v.metadata({ examples: ['90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0'] }),
          ),
          expires_in: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [14399] }),
          ),
          refresh_token: v.pipe(
            v.string(),
            v.description('valid for 2 weeks'),
            v.metadata({ examples: ['2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7'] }),
          ),
          refresh_token_expires_in: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [1209600] }),
          ),
          token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
        }),
      ),
    )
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
        adminFlags: v.optional(UserAdminFlagsSchema),
        email: v.optional(v.pipe(v.unknown(), v.description('The updated email of the user'))),
        emailVerified: v.optional(v.pipe(v.boolean(), v.description('Set the email as verified'))),
        password: v.optional(PasswordSchema),
        pluginAuth: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The auth plugin to use to authenticate the user'),
            v.metadata({ examples: ['peertube-plugin-auth-saml2'] }),
          ),
        ),
        role: v.optional(UserRoleSchema),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      v.object({
        id: IdSchema,
        otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
        requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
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
          v.pipe(v.string(), v.description('Password of the currently authenticated user')),
        ),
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
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(
      v.object({
        id: IdSchema,
        isPendingEmail: v.optional(v.boolean()),
        verificationString: v.pipe(v.string(), v.url()),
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
          data: v.array(FollowSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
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
          data: v.array(VideoPlaylistSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        isLive: v.optional(v.boolean()),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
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
          data: v.array(VideoPlaylistSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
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
            v.object({ id: IdSchema, shortUUID: v.unknown(), uuid: UUIDv4Schema }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure.output(v.array(v.string())).query(() => {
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
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      v.object({
        playlistId: IdSchema,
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
        videoId: v.pipe(
          v.union([v.unknown(), v.unknown()]),
          v.description('Video to add in the playlist'),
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
        startPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Start position of the element to reorder'),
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
  getApiV1Videos: t.procedure
    .input(
      v.object({
        categoryOneOf: v.optional(
          v.union([VideoCategorySetSchema, v.array(VideoCategorySetSchema)]),
        ),
        isLive: v.optional(v.boolean()),
        tagsOneOf: v.optional(v.union([v.string(), v.pipe(v.array(v.string()), v.maxLength(5))])),
        tagsAllOf: v.optional(v.union([v.string(), v.array(v.string())])),
        licenceOneOf: v.optional(v.union([VideoLicenceSetSchema, v.array(VideoLicenceSetSchema)])),
        languageOneOf: v.optional(
          v.union([VideoLanguageSetSchema, v.array(VideoLanguageSetSchema)]),
        ),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
        skipCount: v.optional(v.picklist(['true', 'false']), 'false'),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 15),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'name',
              '-duration',
              '-createdAt',
              '-publishedAt',
              '-views',
              '-likes',
              '-trending',
              '-hot',
              '-best',
            ]),
            v.description(
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
            ),
          ),
        ),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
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
          data: v.array(VideoBlacklistSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImports: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1VideosImportsId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdCancel: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLanguages: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLicences: t.procedure.output(v.array(v.string())).query(() => {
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
        latencyMode: v.optional(
          v.pipe(
            LiveVideoLatencyModeSchema,
            v.description('User can select live latency mode if enabled by the instance'),
          ),
        ),
        permanentLive: v.optional(
          v.pipe(v.boolean(), v.description('User can stream multiple times in a permanent live')),
        ),
        saveReplay: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          data: v.array(LiveVideoSessionResponseSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure.output(v.array(v.string())).query(() => {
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
  postApiV1VideosIdBlacklist: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          data: v.array(VideoCaptionSchema),
          total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .query(() => {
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
      }),
    )
    .output(VideoCommentThreadTreeSchema)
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
  getApiV1VideosIdDescription: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(10000))),
        v.metadata({
          examples: [
            '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdGiveOwnership: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoSessionResponseSchema)
    .query(() => {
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
  postApiV1VideosIdSource: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoSourceSchema)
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
  postApiV1VideosIdStudioEdit: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        transcodingType: v.picklist(['hls', 'webtorrent']),
      }),
    )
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdWatching: t.procedure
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebtorrent: t.procedure
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
