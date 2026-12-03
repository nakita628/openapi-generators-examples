import { os } from '@orpc/server'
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

export const getApiV1Abuses = os
  .route({
    method: 'GET',
    path: '/api/v1/abuses',
    tags: ['Abuses'],
    summary: 'List abuses',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      predefinedReason: PredefinedAbuseReasonsSchema.exactOptional(),
      search: z.string().exactOptional(),
      state: AbuseStateSetSchema.exactOptional(),
      searchReporter: z.string().exactOptional(),
      searchReportee: z.string().exactOptional(),
      searchVideo: z.string().exactOptional(),
      searchVideoChannel: z.string().exactOptional(),
      videoIs: z.enum(['deleted', 'blacklisted']).exactOptional(),
      filter: z.enum(['video', 'comment', 'account']).exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Abuses = os
  .route({
    method: 'POST',
    path: '/api/v1/abuses',
    tags: ['Abuses'],
    summary: 'Report an abuse',
    successDescription: 'successful operation',
  })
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
            .meta({ description: 'Timestamp in the video that marks the beginning of the report' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ abuse: z.object({ id: IdSchema.exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AbusesAbuseId = os
  .route({
    method: 'PUT',
    path: '/api/v1/abuses/{abuseId}',
    tags: ['Abuses'],
    summary: 'Update an abuse',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AbusesAbuseId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/abuses/{abuseId}',
    tags: ['Abuses'],
    summary: 'Delete an abuse',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ abuseId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbusesAbuseIdMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/abuses/{abuseId}/messages',
    tags: ['Abuses'],
    summary: 'List messages of an abuse',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AbusesAbuseIdMessages = os
  .route({
    method: 'POST',
    path: '/api/v1/abuses/{abuseId}/messages',
    tags: ['Abuses'],
    summary: 'Add message to an abuse',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      abuseId: IdSchema,
      message: z.string().min(2).max(3000).meta({ description: 'Message to send' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AbusesAbuseIdMessagesAbuseMessageId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/abuses/{abuseId}/messages/{abuseMessageId}',
    tags: ['Abuses'],
    summary: 'Delete an abuse message',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ abuseId: IdSchema, abuseMessageId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Accounts = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts',
    tags: ['Accounts'],
    summary: 'List accounts',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsName = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}',
    tags: ['Accounts'],
    summary: 'Get an account',
    successDescription: 'successful operation',
  })
  .input(z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsNameFollowers = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}/followers',
    tags: ['Accounts'],
    summary: 'List followers of an account',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsNameRatings = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}/ratings',
    tags: ['Accounts'],
    summary: 'List ratings of an account',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
      rating: z.enum(['like', 'dislike']).exactOptional(),
    }),
  )
  .output(z.array(VideoRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsNameVideoChannelSyncs = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}/video-channel-syncs',
    tags: ['Video Channels', 'Channels Sync', 'Accounts'],
    summary: 'List the synchronizations of video channels of an account',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(VideoChannelSyncListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsNameVideoChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}/video-channels',
    tags: ['Video Channels', 'Accounts'],
    summary: 'List video channels of an account',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
      withStats: z.stringbool().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(VideoChannelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsNameVideoPlaylists = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}/video-playlists',
    tags: ['Video Playlists', 'Accounts'],
    summary: 'List playlists of an account',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsNameVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}/videos',
    tags: ['Accounts', 'Video'],
    summary: 'List videos of an account',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
      categoryOneOf: z
        .union([
          VideoCategorySetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoCategorySetSchema),
          ),
        ])
        .exactOptional(),
      isLive: z.stringbool().exactOptional(),
      tagsOneOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          ),
        ])
        .exactOptional(),
      tagsAllOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      licenceOneOf: z
        .union([
          VideoLicenceSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLicenceSetSchema),
          ),
        ])
        .exactOptional(),
      languageOneOf: z
        .union([
          VideoLanguageSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLanguageSetSchema),
          ),
        ])
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
      skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BlocklistStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/blocklist/status',
    tags: ['Account Blocks', 'Server Blocks'],
    summary: 'Get block status of accounts/hosts',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      accounts: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      hosts: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(BlockStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Config = os
  .route({
    method: 'GET',
    path: '/api/v1/config',
    tags: ['Config'],
    summary: 'Get instance public configuration',
    successDescription: 'successful operation',
  })
  .output(ServerConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigAbout = os
  .route({
    method: 'GET',
    path: '/api/v1/config/about',
    tags: ['Config'],
    summary: 'Get instance "About" information',
    successDescription: 'successful operation',
  })
  .output(ServerConfigAboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigCustom = os
  .route({
    method: 'GET',
    path: '/api/v1/config/custom',
    tags: ['Config'],
    summary: 'Get instance runtime configuration',
    successDescription: 'successful operation',
  })
  .output(ServerConfigCustomSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ConfigCustom = os
  .route({
    method: 'PUT',
    path: '/api/v1/config/custom',
    tags: ['Config'],
    summary: 'Set instance runtime configuration',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ConfigCustom = os
  .route({
    method: 'DELETE',
    path: '/api/v1/config/custom',
    tags: ['Config'],
    summary: 'Delete instance runtime configuration',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomPagesHomepageInstance = os
  .route({
    method: 'GET',
    path: '/api/v1/custom-pages/homepage/instance',
    tags: ['Homepage'],
    summary: 'Get instance custom homepage',
    successDescription: 'successful operation',
  })
  .output(CustomHomepageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomPagesHomepageInstance = os
  .route({
    method: 'PUT',
    path: '/api/v1/custom-pages/homepage/instance',
    tags: ['Homepage'],
    summary: 'Set instance custom homepage',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      content: z
        .string()
        .meta({ description: 'content of the homepage, that will be injected in the client' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1JobsPause = os
  .route({
    method: 'POST',
    path: '/api/v1/jobs/pause',
    tags: ['Job'],
    summary: 'Pause job queue',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1JobsResume = os
  .route({
    method: 'POST',
    path: '/api/v1/jobs/resume',
    tags: ['Job'],
    summary: 'Resume job queue',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1JobsState = os
  .route({
    method: 'GET',
    path: '/api/v1/jobs/{state}',
    tags: ['Job'],
    summary: 'List instance jobs',
    successDescription: 'successful operation',
  })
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
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetricsPlayback = os
  .route({
    method: 'POST',
    path: '/api/v1/metrics/playback',
    tags: ['Stats'],
    summary: 'Create playback metrics',
    description: 'These metrics are exposed by OpenTelemetry metrics exporter if enabled.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(PlaybackMetricCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OauthClientsLocal = os
  .route({
    method: 'GET',
    path: '/api/v1/oauth-clients/local',
    tags: ['Session'],
    summary: 'Login prerequisite',
    description:
      'You need to retrieve a client id and secret before [logging in](#operation/getOAuthToken).',
    successDescription: 'successful operation',
  })
  .output(OAuthClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Plugins = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins',
    tags: ['Plugins'],
    summary: 'List plugins',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      pluginType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      uninstalled: z.stringbool().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(PluginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PluginsAvailable = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins/available',
    tags: ['Plugins'],
    summary: 'List available plugins',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      pluginType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      currentPeerTubeEngine: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(PluginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PluginsInstall = os
  .route({
    method: 'POST',
    path: '/api/v1/plugins/install',
    tags: ['Plugins'],
    summary: 'Install a plugin',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.xor([
      z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
      z.strictObject({ path: z.string() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PluginsUninstall = os
  .route({
    method: 'POST',
    path: '/api/v1/plugins/uninstall',
    tags: ['Plugins'],
    summary: 'Uninstall a plugin',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PluginsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/plugins/update',
    tags: ['Plugins'],
    summary: 'Update a plugin',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.xor([
      z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
      z.strictObject({ path: z.string() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PluginsNpmName = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins/{npmName}',
    tags: ['Plugins'],
    summary: 'Get a plugin',
    successDescription: 'successful operation',
  })
  .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
  .output(PluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PluginsNpmNamePublicSettings = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins/{npmName}/public-settings',
    tags: ['Plugins'],
    summary: "Get a plugin's public settings",
    successDescription: 'successful operation',
  })
  .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PluginsNpmNameRegisteredSettings = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins/{npmName}/registered-settings',
    tags: ['Plugins'],
    summary: "Get a plugin's registered settings",
    successDescription: 'successful operation',
  })
  .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PluginsNpmNameSettings = os
  .route({
    method: 'PUT',
    path: '/api/v1/plugins/{npmName}/settings',
    tags: ['Plugins'],
    summary: "Set a plugin's settings",
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
      settings: z.any().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchVideoChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/search/video-channels',
    tags: ['Search'],
    summary: 'Search channels',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      search: z.string(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      searchTarget: z.enum(['local', 'search-index']).exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(VideoChannelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchVideoPlaylists = os
  .route({
    method: 'GET',
    path: '/api/v1/search/video-playlists',
    tags: ['Search'],
    summary: 'Search playlists',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      search: z.string(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/search/videos',
    tags: ['Search'],
    summary: 'Search videos',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      search: z.string(),
      categoryOneOf: z
        .union([
          VideoCategorySetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoCategorySetSchema),
          ),
        ])
        .exactOptional(),
      isLive: z.stringbool().exactOptional(),
      tagsOneOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          ),
        ])
        .exactOptional(),
      tagsAllOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      licenceOneOf: z
        .union([
          VideoLicenceSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLicenceSetSchema),
          ),
        ])
        .exactOptional(),
      languageOneOf: z
        .union([
          VideoLanguageSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLanguageSetSchema),
          ),
        ])
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      uuids: z.any().exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
      skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      searchTarget: z.enum(['local', 'search-index']).exactOptional(),
      sort: z
        .enum(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'])
        .exactOptional(),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
      endDate: z.iso.datetime({ offset: true }).exactOptional(),
      originallyPublishedStartDate: z.iso.datetime({ offset: true }).exactOptional(),
      originallyPublishedEndDate: z.iso.datetime({ offset: true }).exactOptional(),
      durationMin: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      durationMax: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerAuditLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/server/audit-logs',
    tags: ['Logs'],
    summary: 'Get instance audit logs',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerBlocklistAccounts = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/accounts',
    tags: ['Account Blocks'],
    summary: 'List account blocks',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerBlocklistAccounts = os
  .route({
    method: 'POST',
    path: '/api/v1/server/blocklist/accounts',
    tags: ['Account Blocks'],
    summary: 'Block an account',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerBlocklistAccountsAccountName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/blocklist/accounts/{accountName}',
    tags: ['Account Blocks'],
    summary: 'Unblock an account by its handle',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(z.object({ accountName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerBlocklistServers = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/servers',
    tags: ['Server Blocks'],
    summary: 'List server blocks',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerBlocklistServers = os
  .route({
    method: 'POST',
    path: '/api/v1/server/blocklist/servers',
    tags: ['Server Blocks'],
    summary: 'Block a server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ host: z.hostname().meta({ description: 'server domain to block' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerBlocklistServersHost = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/blocklist/servers/{host}',
    tags: ['Server Blocks'],
    summary: 'Unblock a server by its domain',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ host: z.hostname() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerFollowers = os
  .route({
    method: 'GET',
    path: '/api/v1/server/followers',
    tags: ['Instance Follows'],
    summary: 'List instances following the server',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      state: z.enum(['pending', 'accepted']).exactOptional(),
      actorType: z
        .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerFollowersNameWithHost = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/followers/{nameWithHost}',
    tags: ['Instance Follows'],
    summary: 'Remove or reject a follower to your server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ nameWithHost: z.email() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerFollowersNameWithHostAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/server/followers/{nameWithHost}/accept',
    tags: ['Instance Follows'],
    summary: 'Accept a pending follower to your server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ nameWithHost: z.email() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerFollowersNameWithHostReject = os
  .route({
    method: 'POST',
    path: '/api/v1/server/followers/{nameWithHost}/reject',
    tags: ['Instance Follows'],
    summary: 'Reject a pending follower to your server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ nameWithHost: z.email() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerFollowing = os
  .route({
    method: 'GET',
    path: '/api/v1/server/following',
    tags: ['Instance Follows'],
    summary: 'List instances followed by the server',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      state: z.enum(['pending', 'accepted']).exactOptional(),
      actorType: z
        .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerFollowing = os
  .route({
    method: 'POST',
    path: '/api/v1/server/following',
    tags: ['Instance Follows'],
    summary: 'Follow a list of actors (PeerTube instance, channel or account)',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerFollowingHostOrHandle = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/following/{hostOrHandle}',
    tags: ['Instance Follows'],
    summary: 'Unfollow an actor (PeerTube instance, channel or account)',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ hostOrHandle: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/server/logs',
    tags: ['Logs'],
    summary: 'Get instance logs',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerLogsClient = os
  .route({
    method: 'POST',
    path: '/api/v1/server/logs/client',
    tags: ['Logs'],
    summary: 'Send client log',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(SendClientLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerRedundancyVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/server/redundancy/videos',
    tags: ['Video Mirroring'],
    summary: 'List videos being mirrored',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      target: z.enum(['my-videos', 'remote-videos']),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z.literal('name').exactOptional(),
    }),
  )
  .output(z.array(VideoRedundancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerRedundancyVideos = os
  .route({
    method: 'POST',
    path: '/api/v1/server/redundancy/videos',
    tags: ['Video Mirroring'],
    summary: 'Mirror a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ videoId: z.unknown() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerRedundancyVideosRedundancyId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/redundancy/videos/{redundancyId}',
    tags: ['Video Mirroring'],
    summary: 'Delete a mirror done on a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ redundancyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ServerRedundancyHost = os
  .route({
    method: 'PUT',
    path: '/api/v1/server/redundancy/{host}',
    tags: ['Instance Redundancy'],
    summary: 'Update a server redundancy policy',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      host: z.hostname(),
      redundancyAllowed: z
        .boolean()
        .meta({ description: "allow mirroring of the host's local videos" }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerStats = os
  .route({
    method: 'GET',
    path: '/api/v1/server/stats',
    tags: ['Stats'],
    summary: 'Get instance stats',
    description: 'Get instance public statistics. This endpoint is cached.',
    successDescription: 'successful operation',
  })
  .output(ServerStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Users = os
  .route({
    method: 'GET',
    path: '/api/v1/users',
    tags: ['Users'],
    summary: 'List users',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      blocked: z.stringbool().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z.enum(['-id', '-username', '-createdAt']).exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users = os
  .route({
    method: 'POST',
    path: '/api/v1/users',
    tags: ['Users'],
    summary: 'Create a user',
    successDescription: 'user created',
  })
  .input(AddUserSchema)
  .output(AddUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersAskSendVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users/ask-send-verify-email',
    tags: ['Users', 'Register'],
    summary: 'Resend user verification link',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ email: z.string().meta({ description: 'User email' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMe = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me',
    tags: ['My User'],
    summary: 'Get my user information',
    successDescription: 'successful operation',
  })
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1UsersMe = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/me',
    tags: ['My User'],
    summary: 'Update my user information',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(UpdateMeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeAbuses = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/abuses',
    tags: ['Abuses', 'My User'],
    summary: 'List my abuses',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      state: AbuseStateSetSchema.exactOptional(),
      sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersMeAvatar = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/avatar',
    tags: ['My User'],
    summary: 'Delete my avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeAvatarPick = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/avatar/pick',
    tags: ['My User'],
    summary: 'Update my user avatar',
    successDescription: 'successful operation',
  })
  .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeHistoryVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/history/videos',
    tags: ['My History'],
    summary: 'List watched videos history',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeHistoryVideosRemove = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/history/videos/remove',
    tags: ['My History'],
    summary: 'Clear video history',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersMeHistoryVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/history/videos/{videoId}',
    tags: ['My History'],
    summary: 'Delete history element',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ videoId: z.unknown() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1UsersMeNotificationSettings = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/me/notification-settings',
    tags: ['My Notifications'],
    summary: 'Update my notification settings',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeNotifications = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/notifications',
    tags: ['My Notifications'],
    summary: 'List my notifications',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      unread: z.stringbool().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(NotificationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeNotificationsRead = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/notifications/read',
    tags: ['My Notifications'],
    summary: 'Mark notifications as read by their id',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      ids: z.array(z.int()).meta({ description: 'ids of the notifications to mark as read' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeNotificationsReadAll = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/notifications/read-all',
    tags: ['My Notifications'],
    summary: 'Mark all my notification as read',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/subscriptions',
    tags: ['My Subscriptions'],
    summary: 'Get my user subscriptions',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(VideoChannelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/subscriptions',
    tags: ['My Subscriptions'],
    summary: 'Add subscription to my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({ uri: z.url().meta({ description: 'uri of the video channels to subscribe to' }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeSubscriptionsExist = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/subscriptions/exist',
    tags: ['My Subscriptions'],
    summary: 'Get if subscriptions exist for my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      uris: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeSubscriptionsVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/subscriptions/videos',
    tags: ['My Subscriptions', 'Videos'],
    summary: 'List videos of subscriptions of my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      categoryOneOf: z
        .union([
          VideoCategorySetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoCategorySetSchema),
          ),
        ])
        .exactOptional(),
      isLive: z.stringbool().exactOptional(),
      tagsOneOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          ),
        ])
        .exactOptional(),
      tagsAllOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      licenceOneOf: z
        .union([
          VideoLicenceSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLicenceSetSchema),
          ),
        ])
        .exactOptional(),
      languageOneOf: z
        .union([
          VideoLanguageSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLanguageSetSchema),
          ),
        ])
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
      skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeSubscriptionsSubscriptionHandle = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/subscriptions/{subscriptionHandle}',
    tags: ['My Subscriptions'],
    summary: 'Get subscription of my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      subscriptionHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .output(VideoChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersMeSubscriptionsSubscriptionHandle = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/subscriptions/{subscriptionHandle}',
    tags: ['My Subscriptions'],
    summary: 'Delete subscription of my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      subscriptionHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideoPlaylistsVideosExist = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/video-playlists/videos-exist',
    tags: ['Video Playlists'],
    summary: 'Check video exists in my playlists',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      videoIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.unknown()),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideoQuotaUsed = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/video-quota-used',
    tags: ['My User'],
    summary: 'Get my user used quota',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      videoQuotaUsed: z
        .number()
        .meta({ description: 'The user video quota used so far in bytes', examples: [16810141515] })
        .exactOptional(),
      videoQuotaUsedDaily: z
        .number()
        .meta({ description: 'The user video quota used today in bytes', examples: [1681014151] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos',
    tags: ['My User', 'Videos'],
    summary: 'Get videos of my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideosImports = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos/imports',
    tags: ['Videos', 'My User'],
    summary: 'Get video imports of my user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
      targetUrl: z.string().exactOptional(),
      videoChannelSyncId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(VideoImportsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideosVideoIdRating = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos/{videoId}/rating',
    tags: ['My User', 'Video Rates'],
    summary: 'Get rate of my user for a video',
    successDescription: 'successful operation',
  })
  .input(z.object({ videoId: z.unknown() }))
  .output(GetMeVideoRatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegister = os
  .route({
    method: 'POST',
    path: '/api/v1/users/register',
    tags: ['Register'],
    summary: 'Register a user',
    description: 'Signup has to be enabled and signup approval is not required',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(RegisterUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersRegistrations = os
  .route({
    method: 'GET',
    path: '/api/v1/users/registrations',
    tags: ['Register'],
    summary: 'List registrations',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegistrationsAskSendVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/ask-send-verify-email',
    tags: ['Register'],
    summary: 'Resend verification link to registration email',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ email: z.string().meta({ description: 'Registration email' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegistrationsRequest = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/request',
    tags: ['Register'],
    summary: 'Request registration',
    description: 'Signup has to be enabled and require approval on the instance',
    successDescription: 'successful operation',
  })
  .input(UserRegistrationRequestSchema)
  .output(UserRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersRegistrationsRegistrationId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/registrations/{registrationId}',
    tags: ['Register'],
    summary: 'Delete registration',
    description:
      'Delete the registration entry. It will not remove the user associated with this registration (if any)',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ registrationId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegistrationsRegistrationIdAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/{registrationId}/accept',
    tags: ['Register'],
    summary: 'Accept registration',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegistrationsRegistrationIdReject = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/{registrationId}/reject',
    tags: ['Register'],
    summary: 'Reject registration',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegistrationsRegistrationIdVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/{registrationId}/verify-email',
    tags: ['Register'],
    summary: 'Verify a registration email',
    description:
      'Following a user registration request, the user will receive an email asking to click a link\ncontaining a secret.\n',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ registrationId: IdSchema, verificationString: z.url() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRevokeToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users/revoke-token',
    tags: ['Session'],
    summary: 'Logout',
    description:
      'Revokes your access token and its associated refresh token, destroying your current session.',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users/token',
    tags: ['Session'],
    summary: 'Login',
    description:
      'With your [client id and secret](#operation/getOAuthClient), you can retrieve an access and refresh tokens.',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersId = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{id}',
    tags: ['Users'],
    summary: 'Get a user',
    successDescription:
      "As an admin/moderator, you can request a response augmented with statistics about the user's\nmoderation relations and videos usage, by using the `withStats` parameter.\n",
  })
  .input(z.object({ id: IdSchema, withStats: z.stringbool().exactOptional() }))
  .output(z.xor([UserSchema, UserWithStatsSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1UsersId = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/{id}',
    tags: ['Users'],
    summary: 'Update a user',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: IdSchema,
      adminFlags: UserAdminFlagsSchema.exactOptional(),
      email: z.unknown().meta({ description: 'The updated email of the user' }).exactOptional(),
      emailVerified: z.boolean().meta({ description: 'Set the email as verified' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{id}',
    tags: ['Users'],
    summary: 'Delete a user',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdTwoFactorConfirmRequest = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/two-factor/confirm-request',
    tags: ['Users'],
    summary: 'Confirm two factor auth',
    description: 'Confirm a two factor authentication request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: IdSchema,
      otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
      requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdTwoFactorDisable = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/two-factor/disable',
    tags: ['Users'],
    summary: 'Disable two factor auth',
    description: 'Disable two factor authentication of a user',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: IdSchema,
      currentPassword: z
        .string()
        .meta({ description: 'Password of the currently authenticated user' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdTwoFactorRequest = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/two-factor/request',
    tags: ['Users'],
    summary: 'Request two factor auth',
    description: 'Request two factor authentication for a user',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/verify-email',
    tags: ['Users', 'Register'],
    summary: 'Verify a user',
    description:
      'Following a user registration, the new user will receive an email asking to click a link\ncontaining a secret.\nThis endpoint can also be used to verify a new email set in the user account.\n',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: IdSchema,
      isPendingEmail: z.boolean().exactOptional(),
      verificationString: z.url(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelSyncs = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channel-syncs',
    tags: ['Channels Sync'],
    summary: 'Create a synchronization for a video channel',
    successDescription: 'successful operation',
  })
  .input(VideoChannelSyncCreateSchema)
  .output(z.object({ videoChannelSync: VideoChannelSyncSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoChannelSyncsChannelSyncId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-channel-syncs/{channelSyncId}',
    tags: ['Channels Sync'],
    summary: 'Delete a video channel synchronization',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ channelSyncId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelSyncsChannelSyncIdSync = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channel-syncs/{channelSyncId}/sync',
    tags: ['Channels Sync'],
    summary:
      'Triggers the channel synchronization job, fetching all the videos from the remote channel',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ channelSyncId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels',
    tags: ['Video Channels'],
    summary: 'List video channels',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['-createdAt'] })
        .exactOptional(),
    }),
  )
  .output(VideoChannelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannels = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels',
    tags: ['Video Channels'],
    summary: 'Create a video channel',
    successDescription: 'successful operation',
  })
  .input(VideoChannelCreateSchema)
  .output(z.object({ videoChannel: z.object({ id: IdSchema.exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandle = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}',
    tags: ['Video Channels'],
    summary: 'Get a video channel',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .output(VideoChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideoChannelsChannelHandle = os
  .route({
    method: 'PUT',
    path: '/api/v1/video-channels/{channelHandle}',
    tags: ['Video Channels'],
    summary: 'Update a video channel',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoChannelsChannelHandle = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-channels/{channelHandle}',
    tags: ['Video Channels'],
    summary: 'Delete a video channel',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoChannelsChannelHandleAvatar = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-channels/{channelHandle}/avatar',
    tags: ['Video Channels'],
    summary: 'Delete channel avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleAvatarPick = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/avatar/pick',
    tags: ['Video Channels'],
    summary: 'Update channel avatar',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoChannelsChannelHandleBanner = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-channels/{channelHandle}/banner',
    tags: ['Video Channels'],
    summary: 'Delete channel banner',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleBannerPick = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/banner/pick',
    tags: ['Video Channels'],
    summary: 'Update channel banner',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
    }),
  )
  .output(z.object({ banners: z.array(ActorImageSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandleFollowers = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}/followers',
    tags: ['Video Channels'],
    summary: 'List followers of a video channel',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleImportVideos = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/import-videos',
    tags: ['Video Channels', 'Channels Sync'],
    summary: 'Import videos in channel',
    description: 'Import a remote channel/playlist videos into a channel',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandleVideoPlaylists = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}/video-playlists',
    tags: ['Video Playlists', 'Video Channels'],
    summary: 'List playlists of a channel',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandleVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}/videos',
    tags: ['Video', 'Video Channels'],
    summary: 'List videos of a video channel',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      categoryOneOf: z
        .union([
          VideoCategorySetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoCategorySetSchema),
          ),
        ])
        .exactOptional(),
      isLive: z.stringbool().exactOptional(),
      tagsOneOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          ),
        ])
        .exactOptional(),
      tagsAllOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      licenceOneOf: z
        .union([
          VideoLicenceSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLicenceSetSchema),
          ),
        ])
        .exactOptional(),
      languageOneOf: z
        .union([
          VideoLanguageSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLanguageSetSchema),
          ),
        ])
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
      skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoPlaylists = os
  .route({
    method: 'GET',
    path: '/api/v1/video-playlists',
    tags: ['Video Playlists'],
    summary: 'List video playlists',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoPlaylists = os
  .route({
    method: 'POST',
    path: '/api/v1/video-playlists',
    tags: ['Video Playlists'],
    summary: 'Create a video playlist',
    description: 'If the video playlist is set as public, `videoChannelId` is mandatory.',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoPlaylistsPrivacies = os
  .route({
    method: 'GET',
    path: '/api/v1/video-playlists/privacies',
    tags: ['Video Playlists'],
    summary: 'List available playlist privacy policies',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoPlaylistsPlaylistId = os
  .route({
    method: 'GET',
    path: '/api/v1/video-playlists/{playlistId}',
    tags: ['Video Playlists'],
    summary: 'Get a video playlist',
    successDescription: 'successful operation',
  })
  .input(z.object({ playlistId: IdSchema }))
  .output(VideoPlaylistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideoPlaylistsPlaylistId = os
  .route({
    method: 'PUT',
    path: '/api/v1/video-playlists/{playlistId}',
    tags: ['Video Playlists'],
    summary: 'Update a video playlist',
    description:
      'If the video playlist is set as public, the playlist must have a assigned channel.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ playlistId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoPlaylistsPlaylistId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-playlists/{playlistId}',
    tags: ['Video Playlists'],
    summary: 'Delete a video playlist',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ playlistId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoPlaylistsPlaylistIdVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/video-playlists/{playlistId}/videos',
    tags: ['Videos', 'Video Playlists'],
    summary: 'List videos of a playlist',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      playlistId: IdSchema,
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoPlaylistsPlaylistIdVideos = os
  .route({
    method: 'POST',
    path: '/api/v1/video-playlists/{playlistId}/videos',
    tags: ['Videos', 'Video Playlists'],
    summary: 'Add a video in a playlist',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoPlaylistsPlaylistIdVideosReorder = os
  .route({
    method: 'POST',
    path: '/api/v1/video-playlists/{playlistId}/videos/reorder',
    tags: ['Video Playlists'],
    summary: 'Reorder a playlist',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId = os
  .route({
    method: 'PUT',
    path: '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}',
    tags: ['Video Playlists'],
    summary: 'Update a playlist element',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}',
    tags: ['Video Playlists'],
    summary: 'Delete an element from a playlist',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ playlistId: IdSchema, playlistElementId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Videos = os
  .route({
    method: 'GET',
    path: '/api/v1/videos',
    tags: ['Video'],
    summary: 'List videos',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      categoryOneOf: z
        .union([
          VideoCategorySetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoCategorySetSchema),
          ),
        ])
        .exactOptional(),
      isLive: z.stringbool().exactOptional(),
      tagsOneOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(5),
          ),
        ])
        .exactOptional(),
      tagsAllOf: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      licenceOneOf: z
        .union([
          VideoLicenceSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLicenceSetSchema),
          ),
        ])
        .exactOptional(),
      languageOneOf: z
        .union([
          VideoLanguageSetSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoLanguageSetSchema),
          ),
        ])
        .exactOptional(),
      nsfw: z.enum(['true', 'false']).exactOptional(),
      isLocal: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
        )
        .exactOptional(),
      privacyOneOf: VideoPrivacySetSchema.exactOptional(),
      hasHLSFiles: z.stringbool().exactOptional(),
      hasWebtorrentFiles: z.stringbool().exactOptional(),
      skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosBlacklist = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/blacklist',
    tags: ['Video Blocks'],
    summary: 'List video blocks',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z
        .enum(['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt'])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosCategories = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/categories',
    tags: ['Video'],
    summary: 'List available video categories',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosImports = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/imports',
    tags: ['Video Imports', 'Video Upload'],
    summary: 'Import a video',
    description:
      'Import a torrent or magnetURI or HTTP resource (if enabled by the instance administrator)',
    successDescription: 'successful operation',
  })
  .output(VideoUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosImportsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/imports/{id}',
    tags: ['Video Imports'],
    summary: 'Delete video import',
    description: 'Delete ended video import',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosImportsIdCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/imports/{id}/cancel',
    tags: ['Video Imports'],
    summary: 'Cancel video import',
    description: 'Cancel a pending video import',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/languages',
    tags: ['Video'],
    summary: 'List available video languages',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLicences = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/licences',
    tags: ['Video'],
    summary: 'List available video licences',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosLive = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/live',
    tags: ['Live Videos', 'Video'],
    summary: 'Create a live',
    successDescription: 'successful operation',
  })
  .output(VideoUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLiveId = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/live/{id}',
    tags: ['Live Videos', 'Video'],
    summary: 'Get information about a live',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(LiveVideoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosLiveId = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/live/{id}',
    tags: ['Live Videos', 'Video'],
    summary: 'Update information about a live',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      latencyMode: LiveVideoLatencyModeSchema.exactOptional(),
      permanentLive: z
        .boolean()
        .meta({ description: 'User can stream multiple times in a permanent live' })
        .exactOptional(),
      saveReplay: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLiveIdSessions = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/live/{id}/sessions',
    tags: ['Live Videos'],
    summary: 'List live sessions',
    description: 'List all sessions created in a particular live',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(
    z.object({
      data: z.array(LiveVideoSessionResponseSchema).exactOptional(),
      total: z
        .int()
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosOwnership = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/ownership',
    tags: ['Video Ownership Change'],
    summary: 'List video ownership changes',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosOwnershipIdAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/ownership/{id}/accept',
    tags: ['Video Ownership Change'],
    summary: 'Accept ownership change request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosOwnershipIdRefuse = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/ownership/{id}/refuse',
    tags: ['Video Ownership Change'],
    summary: 'Refuse ownership change request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosPrivacies = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/privacies',
    tags: ['Video'],
    summary: 'List available video privacy policies',
    successDescription: 'successful operation',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/upload',
    tags: ['Video', 'Video Upload'],
    summary: 'Upload a video',
    description: 'Uses a single request to upload a video.',
    successDescription: 'successful operation',
  })
  .output(VideoUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosUploadResumable = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/upload-resumable',
    tags: ['Video', 'Video Upload'],
    summary: 'Initialize the resumable upload of a video',
    description:
      'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the upload of a video',
    successDescription:
      'file already exists, send a [`resume`](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) request instead',
  })
  .input(VideoUploadRequestResumableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosUploadResumable = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/upload-resumable',
    tags: ['Video', 'Video Upload'],
    summary: 'Send chunk for the resumable upload of a video',
    description:
      'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the upload of a video',
    successDescription: 'last chunk received',
  })
  .input(z.object({ upload_id: z.string() }))
  .output(VideoUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosUploadResumable = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/upload-resumable',
    tags: ['Video', 'Video Upload'],
    summary: 'Cancel the resumable upload of a video, deleting any data uploaded so far',
    description:
      'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the upload of a video',
    successStatus: 204,
    successDescription: 'upload cancelled',
  })
  .input(z.object({ upload_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosId = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}',
    tags: ['Video'],
    summary: 'Get a video',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(VideoDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosId = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}',
    tags: ['Video'],
    summary: 'Update a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}',
    tags: ['Video'],
    summary: 'Delete a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdBlacklist = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/blacklist',
    tags: ['Video Blocks'],
    summary: 'Block a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdBlacklist = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/blacklist',
    tags: ['Video Blocks'],
    summary: 'Unblock a video by its id',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdCaptions = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/captions',
    tags: ['Video Captions'],
    summary: 'List captions of a video',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(
    z.object({
      data: z.array(VideoCaptionSchema).exactOptional(),
      total: z
        .int()
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdCaptionsCaptionLanguage = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/captions/{captionLanguage}',
    tags: ['Video Captions'],
    summary: 'Add or replace a video caption',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      captionLanguage: VideoLanguageSetSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdCaptionsCaptionLanguage = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/captions/{captionLanguage}',
    tags: ['Video Captions'],
    summary: 'Delete a video caption',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      captionLanguage: VideoLanguageSetSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdCommentThreads = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/comment-threads',
    tags: ['Video Comments'],
    summary: 'List threads of a video',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(15)
        .exactOptional(),
      sort: z.enum(['-createdAt', '-totalReplies']).exactOptional(),
    }),
  )
  .output(CommentThreadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdCommentThreads = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/comment-threads',
    tags: ['Video Comments'],
    summary: 'Create a thread',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), text: z.unknown() }))
  .output(CommentThreadPostResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdCommentThreadsThreadId = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/comment-threads/{threadId}',
    tags: ['Video Comments'],
    summary: 'Get a thread',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      threadId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VideoCommentThreadTreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/comments/{commentId}',
    tags: ['Video Comments'],
    summary: 'Reply to a thread of a video',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      commentId: IdSchema,
      text: z.unknown(),
    }),
  )
  .output(CommentThreadPostResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/comments/{commentId}',
    tags: ['Video Comments'],
    summary: 'Delete a comment or a reply',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdDescription = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/description',
    tags: ['Video'],
    summary: 'Get complete video description',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdGiveOwnership = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/give-ownership',
    tags: ['Video Ownership Change'],
    summary: 'Request ownership change',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdHls = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/hls',
    tags: ['Video Files'],
    summary: 'Delete video HLS files',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdLiveSession = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/live-session',
    tags: ['Live Videos'],
    summary: 'Get live session of a replay',
    description:
      'If the video is a replay of a live, you can find the associated live session using this endpoint',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(LiveVideoSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdRate = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/rate',
    tags: ['Video Rates'],
    summary: 'Like/dislike a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      rating: z.enum(['like', 'dislike']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdSource = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/source',
    tags: ['Video'],
    summary: 'Get video source file metadata',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(VideoSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdStatsOverall = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/stats/overall',
    tags: ['Video Stats'],
    summary: 'Get overall stats of a video',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
      endDate: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(VideoStatsOverallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdStatsRetention = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/stats/retention',
    tags: ['Video Stats'],
    summary: 'Get retention stats of a video',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(VideoStatsRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdStatsTimeseriesMetric = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/stats/timeseries/{metric}',
    tags: ['Video Stats'],
    summary: 'Get timeserie stats of a video',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      metric: z.enum(['viewers', 'aggregateWatchTime']),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
      endDate: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(VideoStatsTimeserieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdStudioEdit = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/studio/edit',
    tags: ['Video Transcoding', 'Video'],
    summary: 'Create a studio task',
    description: 'Create a task to edit a video  (cut, add intro/outro etc)',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdToken = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/token',
    tags: ['Video'],
    summary: 'Request video token',
    description:
      'Request special tokens that expire quickly to use them in some context (like accessing private static files)',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(VideoTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdTranscoding = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/transcoding',
    tags: ['Video Transcoding'],
    summary: 'Create a transcoding job',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      transcodingType: z.enum(['hls', 'webtorrent']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdViews = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/views',
    tags: ['Video'],
    summary: 'Notify user is watching a video',
    description:
      "Call this endpoint regularly (every 5-10 seconds for example) to notify the server the user is watching the video. After a while, PeerTube will increase video's viewers counter. If the user is authenticated, PeerTube will also store the current player time.",
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      currentTime: z
        .int()
        .meta({ description: 'timestamp within the video, in seconds', examples: [5] }),
      viewEvent: z
        .literal('seek')
        .meta({
          description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdWatching = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/watching',
    tags: ['Video'],
    summary: 'Set watching progress of a video',
    description: 'This endpoint has been deprecated. Use `/videos/{id}/views` instead',
    deprecated: true,
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      currentTime: z
        .int()
        .meta({ description: 'timestamp within the video, in seconds', examples: [5] }),
      viewEvent: z
        .literal('seek')
        .meta({
          description: 'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdWebtorrent = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/webtorrent',
    tags: ['Video Files'],
    summary: 'Delete video WebTorrent files',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
