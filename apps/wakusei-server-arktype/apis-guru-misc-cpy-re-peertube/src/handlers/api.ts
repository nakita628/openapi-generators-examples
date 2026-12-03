import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'predefinedReason?': PredefinedAbuseReasonsSchema,
      'search?': type('string'),
      'state?': AbuseStateSetSchema,
      'searchReporter?': type('string'),
      'searchReportee?': type('string'),
      'searchVideo?': type('string'),
      'searchVideoChannel?': type('string'),
      'videoIs?': type("'deleted' | 'blacklisted'"),
      'filter?': type("'video' | 'comment' | 'account'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type("'-id' | '-createdAt' | '-state'"),
    }),
  )
  .output(type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' }))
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
    type({
      'account?': type({ 'id?': type('number.integer').describe('Account id to report') }),
      'comment?': type({ 'id?': IdSchema.describe('Comment id to report') }),
      'predefinedReasons?': PredefinedAbuseReasonsSchema,
      reason: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Reason why the user reports this video'),
      'video?': type({
        'endAt?': type('number.integer >= 0').describe(
          'Timestamp in the video that marks the ending of the report',
        ),
        'id?': type('unknown').describe('Video id to report'),
        'startAt?': type('number.integer >= 0').describe(
          'Timestamp in the video that marks the beginning of the report',
        ),
      }),
    }),
  )
  .output(type({ 'abuse?': type({ 'id?': IdSchema }) }))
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
    type({
      abuseId: IdSchema,
      'moderationComment?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Update the report comment visible only to the moderation team'),
      'state?': AbuseStateSetSchema,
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
  .input(type({ abuseId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbusesAbuseIdMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/abuses/{abuseId}/messages',
    tags: ['Abuses'],
    summary: 'List messages of an abuse',
    successDescription: 'successful operation',
  })
  .input(type({ abuseId: IdSchema }))
  .output(type({ 'data?': type(AbuseMessageSchema).array(), 'total?': 'number.integer' }))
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
    type({
      abuseId: IdSchema,
      message: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Message to send'),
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
  .input(type({ abuseId: IdSchema, abuseMessageId: IdSchema }))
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
    }),
  )
  .output(type(AccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsName = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{name}',
    tags: ['Accounts'],
    summary: 'Get an account',
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string') }))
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
    type({
      name: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type("'createdAt'"),
      'search?': type('string'),
    }),
  )
  .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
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
    type({
      name: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
      'rating?': type("'like' | 'dislike'"),
    }),
  )
  .output(type(VideoRatingSchema).array())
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
    type({
      name: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({
      name: type('string'),
      'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({
      name: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
      'search?': type('string'),
      'playlistType?': VideoPlaylistTypeSetSchema,
    }),
  )
  .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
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
    type({
      name: type('string'),
      'categoryOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoCategorySetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoCategorySetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagsOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 5')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'tagsAllOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'licenceOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLicenceSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLicenceSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'languageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLanguageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLanguageSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipCount?': type("'true' | 'false'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
    type({
      'accounts?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'hosts?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'content?': type('string').describe(
        'content of the homepage, that will be injected in the client',
      ),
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
    type({
      state: type("'' | 'active' | 'completed' | 'failed' | 'waiting' | 'delayed'"),
      'jobType?': type(
        "'activitypub-follow' | 'activitypub-http-broadcast' | 'activitypub-http-fetcher' | 'activitypub-http-unicast' | 'email' | 'video-transcoding' | 'video-file-import' | 'video-import' | 'videos-views-stats' | 'activitypub-refresher' | 'video-redundancy' | 'video-live-ending' | 'video-channel-import'",
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'data?': type(type(JobSchema).array()).and(type('unknown[] <= 100')),
      'total?': 'number.integer',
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
    type({
      'pluginType?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'uninstalled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({
      'search?': type('string'),
      'pluginType?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currentPeerTubeEngine?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type(type({ npmName: 'string', '+': 'reject' })).or(type({ path: 'string', '+': 'reject' })),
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
  .input(type({ npmName: type('string').describe('name of the plugin/theme in its package.json') }))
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
    type(type({ npmName: 'string', '+': 'reject' })).or(type({ path: 'string', '+': 'reject' })),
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
  .input(type({ npmName: type('string') }))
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
  .input(type({ npmName: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PluginsNpmNameRegisteredSettings = os
  .route({
    method: 'GET',
    path: '/api/v1/plugins/{npmName}/registered-settings',
    tags: ['Plugins'],
    summary: "Get a plugin's registered settings",
    successDescription: 'successful operation',
  })
  .input(type({ npmName: type('string') }))
  .output(type('unknown'))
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
  .input(type({ npmName: type('string'), 'settings?': type('unknown') }))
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
    type({
      search: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'searchTarget?': type("'local' | 'search-index'"),
      'sort?': type('string'),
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
    type({
      search: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'searchTarget?': type("'local' | 'search-index'"),
      'sort?': type('string'),
    }),
  )
  .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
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
    type({
      search: type('string'),
      'categoryOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoCategorySetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoCategorySetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagsOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 5')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'tagsAllOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'licenceOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLicenceSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLicenceSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'languageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLanguageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLanguageSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'uuids?': type('unknown'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipCount?': type("'true' | 'false'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'searchTarget?': type("'local' | 'search-index'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-match'",
      ),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'originallyPublishedStartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'originallyPublishedEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'durationMin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'durationMax?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(type('string[]'))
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({
      accountName: type('string').describe('account to block, in the form `username@domain`'),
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
  .input(type({ accountName: type('string') }))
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({
      host: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('server domain to block'),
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
    type({
      host: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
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
    type({
      'state?': type("'pending' | 'accepted'"),
      'actorType?': type("'Person' | 'Application' | 'Group' | 'Service' | 'Organization'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
    }),
  )
  .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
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
  .input(type({ nameWithHost: type('string.email') }))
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
  .input(type({ nameWithHost: type('string.email') }))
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
  .input(type({ nameWithHost: type('string.email') }))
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
    type({
      'state?': type("'pending' | 'accepted'"),
      'actorType?': type("'Person' | 'Application' | 'Group' | 'Service' | 'Organization'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
    }),
  )
  .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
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
    type({
      'handles?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'hosts?': type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ hostOrHandle: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/server/logs',
    tags: ['Logs'],
    summary: 'Get instance logs',
    successDescription: 'successful operation',
  })
  .output(type('string[]'))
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
    type({
      target: type("'my-videos' | 'remote-videos'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type("'name'"),
    }),
  )
  .output(type(VideoRedundancySchema).array())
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
  .input(type({ videoId: 'unknown' }))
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
  .input(type({ redundancyId: type('string') }))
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
    type({
      host: type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
      redundancyAllowed: type('boolean').describe("allow mirroring of the host's local videos"),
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
    type({
      'search?': type('string'),
      'blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type("'-id' | '-username' | '-createdAt'"),
    }),
  )
  .output(type(UserSchema).array())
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
  .input(type({ email: type('string').describe('User email') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMe = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me',
    tags: ['My User'],
    summary: 'Get my user information',
    successDescription: 'successful operation',
  })
  .output(type(UserSchema).array())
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
    type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': AbuseStateSetSchema,
      'sort?': type("'-id' | '-createdAt' | '-state'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' }))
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
  .output(type({ 'avatars?': type(ActorImageSchema).array() }))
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'search?': type('string'),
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
  .input(type({ videoId: type('unknown') }))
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
    type({
      'abuseAsModerator?': NotificationSettingValueSchema,
      'autoInstanceFollowing?': NotificationSettingValueSchema,
      'blacklistOnMyVideo?': NotificationSettingValueSchema,
      'commentMention?': NotificationSettingValueSchema,
      'myVideoImportFinished?': NotificationSettingValueSchema,
      'myVideoPublished?': NotificationSettingValueSchema,
      'newCommentOnMyVideo?': NotificationSettingValueSchema,
      'newFollow?': NotificationSettingValueSchema,
      'newInstanceFollower?': NotificationSettingValueSchema,
      'newUserRegistration?': NotificationSettingValueSchema,
      'newVideoFromSubscription?': NotificationSettingValueSchema,
      'videoAutoBlacklistAsModerator?': NotificationSettingValueSchema,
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
    type({
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({ ids: type('number.integer[]').describe('ids of the notifications to mark as read') }),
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
  .input(type({ uri: type('string.url').describe('uri of the video channels to subscribe to') }))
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
    type({
      uris: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
    }),
  )
  .output(type({}))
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
    type({
      'categoryOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoCategorySetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoCategorySetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagsOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 5')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'tagsAllOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'licenceOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLicenceSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLicenceSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'languageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLanguageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLanguageSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipCount?': type("'true' | 'false'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
  .input(type({ subscriptionHandle: type('string') }))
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
  .input(type({ subscriptionHandle: type('string') }))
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
    type({
      videoIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    }),
  )
  .output(
    type({
      'videoId?': type(
        type({
          'playlistElementId?': 'number.integer',
          'playlistId?': 'number.integer',
          'startTimestamp?': 'number.integer',
          'stopTimestamp?': 'number.integer',
        }),
      ).array(),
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
    type({
      'videoQuotaUsed?': type('number').describe('The user video quota used so far in bytes'),
      'videoQuotaUsedDaily?': type('number').describe('The user video quota used today in bytes'),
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
      'targetUrl?': type('string'),
      'videoChannelSyncId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'search?': type('string'),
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
  .input(type({ videoId: type('unknown') }))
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'search?': type('string'),
      'sort?': type("'-createdAt' | 'createdAt' | 'state' | '-state'"),
    }),
  )
  .output(type({ 'data?': type(UserRegistrationSchema).array(), 'total?': 'number.integer' }))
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
  .input(type({ email: type('string').describe('Registration email') }))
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
  .input(type({ registrationId: IdSchema }))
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
    type({
      registrationId: IdSchema,
      moderationResponse: type('string').describe('Moderation response to send to the user'),
      'preventEmailDelivery?': type('boolean').describe(
        "Set it to true if you don't want PeerTube to send an email to the user",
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
    type({
      registrationId: IdSchema,
      moderationResponse: type('string').describe('Moderation response to send to the user'),
      'preventEmailDelivery?': type('boolean').describe(
        "Set it to true if you don't want PeerTube to send an email to the user",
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
  .input(type({ registrationId: IdSchema, verificationString: type('string.url') }))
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
    type({
      'access_token?': type('string').describe('valid for 1 day'),
      'expires_in?': 'number.integer >= 0',
      'refresh_token?': type('string').describe('valid for 2 weeks'),
      'refresh_token_expires_in?': 'number.integer >= 0',
      'token_type?': 'string',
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
  .input(
    type({
      id: IdSchema,
      'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(UserSchema).or(UserWithStatsSchema))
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
    type({
      id: IdSchema,
      'adminFlags?': UserAdminFlagsSchema,
      'email?': type('unknown').describe('The updated email of the user'),
      'emailVerified?': type('boolean').describe('Set the email as verified'),
      'password?': PasswordSchema,
      'pluginAuth?': type('string | null').describe(
        'The auth plugin to use to authenticate the user',
      ),
      'role?': UserRoleSchema,
      'videoQuota?': type('number.integer').describe(
        'The updated video quota of the user in bytes',
      ),
      'videoQuotaDaily?': type('number.integer').describe(
        'The updated daily video quota of the user in bytes',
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
  .input(type({ id: IdSchema }))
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
    type({
      id: IdSchema,
      otpToken: type('string').describe('OTP token generated by the app'),
      requestToken: type('string').describe('Token to identify the two factor request'),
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
    type({
      id: IdSchema,
      'currentPassword?': type('string').describe('Password of the currently authenticated user'),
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
    type({
      id: IdSchema,
      'currentPassword?': type('string').describe('Password of the currently authenticated user'),
    }),
  )
  .output(type(RequestTwoFactorResponseSchema).array())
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
    type({
      id: IdSchema,
      'isPendingEmail?': type('boolean'),
      verificationString: type('string.url'),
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
  .output(type({ 'videoChannelSync?': VideoChannelSyncSchema }))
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
  .input(type({ channelSyncId: IdSchema }))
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
  .input(type({ channelSyncId: IdSchema }))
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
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
  .output(type({ 'videoChannel?': type({ 'id?': IdSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandle = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}',
    tags: ['Video Channels'],
    summary: 'Get a video channel',
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string') }))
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
  .input(type({ channelHandle: type('string') }))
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
  .input(type({ channelHandle: type('string') }))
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
  .input(type({ channelHandle: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleAvatarPick = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/avatar/pick',
    tags: ['Video Channels'],
    summary: 'Update channel avatar',
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string') }))
  .output(type({ 'avatars?': type(ActorImageSchema).array() }))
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
  .input(type({ channelHandle: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleBannerPick = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/banner/pick',
    tags: ['Video Channels'],
    summary: 'Update channel banner',
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string') }))
  .output(type({ 'banners?': type(ActorImageSchema).array() }))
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
    type({
      channelHandle: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type("'createdAt'"),
      'search?': type('string'),
    }),
  )
  .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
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
    type({
      channelHandle: type('string'),
      externalChannelUrl: type('string'),
      'videoChannelSyncId?': type('number.integer').describe(
        'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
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
    type({
      channelHandle: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
      'playlistType?': VideoPlaylistTypeSetSchema,
    }),
  )
  .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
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
    type({
      channelHandle: type('string'),
      'categoryOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoCategorySetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoCategorySetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagsOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 5')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'tagsAllOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'licenceOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLicenceSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLicenceSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'languageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLanguageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLanguageSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipCount?': type("'true' | 'false'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string'),
      'playlistType?': VideoPlaylistTypeSetSchema,
    }),
  )
  .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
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
    type({
      'videoPlaylist?': type({ 'id?': IdSchema, 'shortUUID?': 'unknown', 'uuid?': UUIDv4Schema }),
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
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoPlaylistsPlaylistId = os
  .route({
    method: 'GET',
    path: '/api/v1/video-playlists/{playlistId}',
    tags: ['Video Playlists'],
    summary: 'Get a video playlist',
    successDescription: 'successful operation',
  })
  .input(type({ playlistId: IdSchema }))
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
  .input(type({ playlistId: IdSchema }))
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
  .input(type({ playlistId: IdSchema }))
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
    type({
      playlistId: IdSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      playlistId: IdSchema,
      'startTimestamp?': type('number.integer').describe(
        'Start the video at this specific timestamp',
      ),
      'stopTimestamp?': type('number.integer').describe(
        'Stop the video at this specific timestamp',
      ),
      videoId: type('unknown | unknown').describe('Video to add in the playlist'),
    }),
  )
  .output(type({ 'videoPlaylistElement?': type({ 'id?': 'number.integer' }) }))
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
    type({
      playlistId: IdSchema,
      insertAfterPosition: type('number.integer >= 0').describe(
        'New position for the block to reorder, to add the block before the first element',
      ),
      'reorderLength?': type('number.integer >= 1').describe(
        'How many element from `startPosition` to reorder',
      ),
      startPosition: type('number.integer >= 1').describe(
        'Start position of the element to reorder',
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
    type({
      playlistId: IdSchema,
      playlistElementId: IdSchema,
      'startTimestamp?': type('number.integer').describe(
        'Start the video at this specific timestamp',
      ),
      'stopTimestamp?': type('number.integer').describe(
        'Stop the video at this specific timestamp',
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
  .input(type({ playlistId: IdSchema, playlistElementId: IdSchema }))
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
    type({
      'categoryOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoCategorySetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoCategorySetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'isLive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagsOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 5')),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'tagsAllOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'licenceOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLicenceSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLicenceSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'languageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoLanguageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoLanguageSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'nsfw?': type("'true' | 'false'"),
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8'),
      'privacyOneOf?': VideoPrivacySetSchema,
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebtorrentFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipCount?': type("'true' | 'false'"),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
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
    type({
      'type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      'search?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type(
        "'-id' | 'name' | '-duration' | '-views' | '-likes' | '-dislikes' | '-uuid' | '-createdAt'",
      ),
    }),
  )
  .output(type({ 'data?': type(VideoBlacklistSchema).array(), 'total?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosCategories = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/categories',
    tags: ['Video'],
    summary: 'List available video categories',
    successDescription: 'successful operation',
  })
  .output(type('string[]'))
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
  .input(type({ id: IdSchema }))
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
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/languages',
    tags: ['Video'],
    summary: 'List available video languages',
    successDescription: 'successful operation',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosLicences = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/licences',
    tags: ['Video'],
    summary: 'List available video licences',
    successDescription: 'successful operation',
  })
  .output(type('string[]'))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'latencyMode?': LiveVideoLatencyModeSchema,
      'permanentLive?': type('boolean').describe(
        'User can stream multiple times in a permanent live',
      ),
      'saveReplay?': type('boolean'),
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(
    type({ 'data?': type(LiveVideoSessionResponseSchema).array(), 'total?': 'number.integer' }),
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosPrivacies = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/privacies',
    tags: ['Video'],
    summary: 'List available video privacy policies',
    successDescription: 'successful operation',
  })
  .output(type('string[]'))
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
  .input(type({ upload_id: type('string') }))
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
  .input(type({ upload_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosId = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}',
    tags: ['Video'],
    summary: 'Get a video',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdCaptions = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/captions',
    tags: ['Video Captions'],
    summary: 'List captions of a video',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(type({ 'data?': type(VideoCaptionSchema).array(), 'total?': 'number.integer' }))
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type("'-createdAt' | '-totalReplies'"),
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
  .input(
    type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), text: type('unknown') }),
  )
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      threadId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      commentId: IdSchema,
      text: type('unknown'),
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
  .input(
    type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), commentId: IdSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdDescription = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/description',
    tags: ['Video'],
    summary: 'Get complete video description',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters')),
    ).or('null'),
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      rating: type("'like' | 'dislike'"),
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      metric: type("'viewers' | 'aggregateWatchTime'"),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      transcodingType: type("'hls' | 'webtorrent'"),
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      currentTime: type('number.integer').describe('timestamp within the video, in seconds'),
      'viewEvent?': type("'seek'").describe(
        'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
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
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      currentTime: type('number.integer').describe('timestamp within the video, in seconds'),
      'viewEvent?': type("'seek'").describe(
        'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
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
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
