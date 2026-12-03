import { os } from '@orpc/server'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      predefinedReason: v.optional(PredefinedAbuseReasonsSchema),
      search: v.optional(v.string()),
      state: v.optional(AbuseStateSetSchema),
      searchReporter: v.optional(v.string()),
      searchReportee: v.optional(v.string()),
      searchVideo: v.optional(v.string()),
      searchVideoChannel: v.optional(v.string()),
      videoIs: v.optional(v.picklist(['deleted', 'blacklisted'])),
      filter: v.optional(v.picklist(['video', 'comment', 'account'])),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .input(v.object({ abuseId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbusesAbuseIdMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/abuses/{abuseId}/messages',
    tags: ['Abuses'],
    summary: 'List messages of an abuse',
    successDescription: 'successful operation',
  })
  .input(v.object({ abuseId: IdSchema }))
  .output(
    v.partial(
      v.object({
        data: v.array(AbuseMessageSchema),
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    ),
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
    v.object({
      abuseId: IdSchema,
      message: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
        v.description('Message to send'),
      ),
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
  .input(v.object({ abuseId: IdSchema, abuseMessageId: IdSchema }))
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
    }),
  )
  .output(v.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsName = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}',
    tags: ['Accounts'],
    summary: 'Get an account',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
    }),
  )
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      rating: v.optional(v.picklist(['like', 'dislike'])),
    }),
  )
  .output(v.array(VideoRatingSchema))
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      withStats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
      categoryOneOf: v.optional(
        v.union([
          VideoCategorySetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoCategorySetSchema),
          ),
        ]),
      ),
      isLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tagsOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(5),
          ),
        ]),
      ),
      tagsAllOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      licenceOneOf: v.optional(
        v.union([
          VideoLicenceSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLicenceSetSchema),
          ),
        ]),
      ),
      languageOneOf: v.optional(
        v.union([
          VideoLanguageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLanguageSetSchema),
          ),
        ]),
      ),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebtorrentFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      accounts: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      hosts: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('content of the homepage, that will be injected in the client'),
        ),
      }),
    ),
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
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      pluginType: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      uninstalled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      search: v.optional(v.string()),
      pluginType: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      currentPeerTubeEngine: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.union([
      v.strictObject({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
      v.strictObject({ path: v.string() }),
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
    v.object({
      npmName: v.pipe(
        v.string(),
        v.description('name of the plugin/theme in its package.json'),
        v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
      ),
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
    v.union([
      v.strictObject({
        npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      }),
      v.strictObject({ path: v.string() }),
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
  .input(
    v.object({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    }),
  )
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
  .input(
    v.object({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PluginsNpmNameRegisteredSettings = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins/{npmName}/registered-settings',
    tags: ['Plugins'],
    summary: "Get a plugin's registered settings",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
    }),
  )
  .output(v.any())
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
    v.object({
      npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
      settings: v.optional(v.any()),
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
    v.object({
      search: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      searchTarget: v.optional(v.picklist(['local', 'search-index'])),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      search: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      search: v.string(),
      categoryOneOf: v.optional(
        v.union([
          VideoCategorySetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoCategorySetSchema),
          ),
        ]),
      ),
      isLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tagsOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(5),
          ),
        ]),
      ),
      tagsAllOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      licenceOneOf: v.optional(
        v.union([
          VideoLicenceSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLicenceSetSchema),
          ),
        ]),
      ),
      languageOneOf: v.optional(
        v.union([
          VideoLanguageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLanguageSetSchema),
          ),
        ]),
      ),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      uuids: v.optional(v.any()),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebtorrentFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
      durationMin: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      durationMax: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .output(v.array(v.string()))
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      accountName: v.pipe(
        v.string(),
        v.description('account to block, in the form `username@domain`'),
        v.metadata({ examples: ['chocobozzz@example.org'] }),
      ),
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
  .input(v.object({ accountName: v.string() }))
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      state: v.optional(v.picklist(['pending', 'accepted'])),
      actorType: v.optional(
        v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .input(v.object({ nameWithHost: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ nameWithHost: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ nameWithHost: v.pipe(v.string(), v.email()) }))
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
    v.object({
      state: v.optional(v.picklist(['pending', 'accepted'])),
      actorType: v.optional(
        v.picklist(['Person', 'Application', 'Group', 'Service', 'Organization']),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .input(v.object({ hostOrHandle: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/server/logs',
    tags: ['Logs'],
    summary: 'Get instance logs',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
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
    v.object({
      target: v.picklist(['my-videos', 'remote-videos']),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.literal('name')),
    }),
  )
  .output(v.array(VideoRedundancySchema))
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
  .input(v.object({ videoId: v.unknown() }))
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
  .input(v.object({ redundancyId: v.string() }))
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
    v.object({
      search: v.optional(v.string()),
      blocked: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.picklist(['-id', '-username', '-createdAt'])),
    }),
  )
  .output(v.array(UserSchema))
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
  .input(v.object({ email: v.pipe(v.string(), v.description('User email')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMe = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me',
    tags: ['My User'],
    summary: 'Get my user information',
    successDescription: 'successful operation',
  })
  .output(v.array(UserSchema))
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
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      state: v.optional(AbuseStateSetSchema),
      sort: v.optional(v.picklist(['-id', '-createdAt', '-state'])),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) })))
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(v.object({ videoId: v.unknown() }))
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
    v.object({
      unread: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('ids of the notifications to mark as read'),
      ),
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('uri of the video channels to subscribe to'),
      ),
    }),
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
    v.object({
      uris: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.url())),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      categoryOneOf: v.optional(
        v.union([
          VideoCategorySetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoCategorySetSchema),
          ),
        ]),
      ),
      isLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tagsOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(5),
          ),
        ]),
      ),
      tagsAllOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      licenceOneOf: v.optional(
        v.union([
          VideoLicenceSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLicenceSetSchema),
          ),
        ]),
      ),
      languageOneOf: v.optional(
        v.union([
          VideoLanguageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLanguageSetSchema),
          ),
        ]),
      ),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebtorrentFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      subscriptionHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      subscriptionHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      videoIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.unknown()),
      ),
    }),
  )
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      targetUrl: v.optional(v.string()),
      videoChannelSyncId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(v.object({ videoId: v.unknown() }))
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .input(v.object({ email: v.pipe(v.string(), v.description('Registration email')) }))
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
  .input(v.object({ registrationId: IdSchema }))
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
  .input(v.object({ registrationId: IdSchema, verificationString: v.pipe(v.string(), v.url()) }))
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
  .input(
    v.object({
      id: IdSchema,
      withStats: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.union([UserSchema, UserWithStatsSchema]))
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
  .input(v.object({ id: IdSchema }))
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
    v.object({
      id: IdSchema,
      otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
      requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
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
    v.object({
      id: IdSchema,
      currentPassword: v.optional(
        v.pipe(v.string(), v.description('Password of the currently authenticated user')),
      ),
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
    v.object({
      id: IdSchema,
      currentPassword: v.optional(
        v.pipe(v.string(), v.description('Password of the currently authenticated user')),
      ),
    }),
  )
  .output(v.array(RequestTwoFactorResponseSchema))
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
    v.object({
      id: IdSchema,
      isPendingEmail: v.optional(v.boolean()),
      verificationString: v.pipe(v.string(), v.url()),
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
  .output(v.partial(v.object({ videoChannelSync: VideoChannelSyncSchema })))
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
  .input(v.object({ channelSyncId: IdSchema }))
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
  .input(v.object({ channelSyncId: IdSchema }))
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
  .output(v.partial(v.object({ videoChannel: v.partial(v.object({ id: IdSchema })) })))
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) })))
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ banners: v.array(ActorImageSchema) })))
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      categoryOneOf: v.optional(
        v.union([
          VideoCategorySetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoCategorySetSchema),
          ),
        ]),
      ),
      isLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tagsOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(5),
          ),
        ]),
      ),
      tagsAllOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      licenceOneOf: v.optional(
        v.union([
          VideoLicenceSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLicenceSetSchema),
          ),
        ]),
      ),
      languageOneOf: v.optional(
        v.union([
          VideoLanguageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLanguageSetSchema),
          ),
        ]),
      ),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebtorrentFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.partial(
      v.object({
        videoPlaylist: v.partial(
          v.object({ id: IdSchema, shortUUID: v.unknown(), uuid: UUIDv4Schema }),
        ),
      }),
    ),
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
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoPlaylistsPlaylistId = os
  .route({
    method: 'GET',
    path: '/api/v1/video-playlists/{playlistId}',
    tags: ['Video Playlists'],
    summary: 'Get a video playlist',
    successDescription: 'successful operation',
  })
  .input(v.object({ playlistId: IdSchema }))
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
  .input(v.object({ playlistId: IdSchema }))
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
  .input(v.object({ playlistId: IdSchema }))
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
    v.object({
      playlistId: IdSchema,
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
          v.object({ id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })) }),
        ),
      }),
    ),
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
  .input(v.object({ playlistId: IdSchema, playlistElementId: IdSchema }))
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
    v.object({
      categoryOneOf: v.optional(
        v.union([
          VideoCategorySetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoCategorySetSchema),
          ),
        ]),
      ),
      isLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tagsOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(5),
          ),
        ]),
      ),
      tagsAllOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      licenceOneOf: v.optional(
        v.union([
          VideoLicenceSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLicenceSetSchema),
          ),
        ]),
      ),
      languageOneOf: v.optional(
        v.union([
          VideoLanguageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoLanguageSetSchema),
          ),
        ]),
      ),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebtorrentFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
    v.object({
      type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      ),
      search: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosCategories = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/categories',
    tags: ['Video'],
    summary: 'List available video categories',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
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
  .input(v.object({ id: IdSchema }))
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
  .input(v.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/languages',
    tags: ['Video'],
    summary: 'List available video languages',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLicences = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/licences',
    tags: ['Video'],
    summary: 'List available video licences',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      latencyMode: v.optional(LiveVideoLatencyModeSchema),
      permanentLive: v.optional(
        v.pipe(v.boolean(), v.description('User can stream multiple times in a permanent live')),
      ),
      saveReplay: v.optional(v.boolean()),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        data: v.array(LiveVideoSessionResponseSchema),
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    ),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosPrivacies = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/privacies',
    tags: ['Video'],
    summary: 'List available video privacy policies',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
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
  .input(v.object({ upload_id: v.string() }))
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
  .input(v.object({ upload_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosId = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}',
    tags: ['Video'],
    summary: 'Get a video',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdCaptions = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/captions',
    tags: ['Video Captions'],
    summary: 'List captions of a video',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        data: v.array(VideoCaptionSchema),
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    ),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      sort: v.optional(v.picklist(['-createdAt', '-totalReplies'])),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), text: v.unknown() }))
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      threadId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      commentId: IdSchema,
      text: v.unknown(),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdDescription = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/description',
    tags: ['Video'],
    summary: 'Get complete video description',
    successDescription: 'successful operation',
  })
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      rating: v.picklist(['like', 'dislike']),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdStatsRetention = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/stats/retention',
    tags: ['Video Stats'],
    summary: 'Get retention stats of a video',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      transcodingType: v.picklist(['hls', 'webtorrent']),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
