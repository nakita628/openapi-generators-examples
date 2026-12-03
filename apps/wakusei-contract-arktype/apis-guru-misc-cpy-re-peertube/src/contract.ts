import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiV1Abuses: oc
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
    .output(type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' })),
  postApiV1Abuses: oc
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
    .output(type({ 'abuse?': type({ 'id?': IdSchema }) })),
  putApiV1AbusesAbuseId: oc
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
    ),
  deleteApiV1AbusesAbuseId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/abuses/{abuseId}',
      tags: ['Abuses'],
      summary: 'Delete an abuse',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ abuseId: IdSchema })),
  getApiV1AbusesAbuseIdMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/abuses/{abuseId}/messages',
      tags: ['Abuses'],
      summary: 'List messages of an abuse',
      successDescription: 'successful operation',
    })
    .input(type({ abuseId: IdSchema }))
    .output(type({ 'data?': type(AbuseMessageSchema).array(), 'total?': 'number.integer' })),
  postApiV1AbusesAbuseIdMessages: oc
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
    ),
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/abuses/{abuseId}/messages/{abuseMessageId}',
      tags: ['Abuses'],
      summary: 'Delete an abuse message',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ abuseId: IdSchema, abuseMessageId: IdSchema })),
  getApiV1Accounts: oc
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
    .output(type(AccountSchema).array()),
  getApiV1AccountsName: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{name}',
      tags: ['Accounts'],
      summary: 'Get an account',
      successDescription: 'successful operation',
    })
    .input(type({ name: type('string') }))
    .output(AccountSchema),
  getApiV1AccountsNameFollowers: oc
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' })),
  getApiV1AccountsNameRatings: oc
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
    .output(type(VideoRatingSchema).array()),
  getApiV1AccountsNameVideoChannelSyncs: oc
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
    .output(VideoChannelSyncListSchema),
  getApiV1AccountsNameVideoChannels: oc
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
        'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
    .output(VideoChannelListSchema),
  getApiV1AccountsNameVideoPlaylists: oc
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
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' })),
  getApiV1AccountsNameVideos: oc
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(VideoListResponseSchema),
  getApiV1BlocklistStatus: oc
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
    .output(BlockStatusSchema),
  getApiV1Config: oc
    .route({
      method: 'GET',
      path: '/api/v1/config',
      tags: ['Config'],
      summary: 'Get instance public configuration',
      successDescription: 'successful operation',
    })
    .output(ServerConfigSchema),
  getApiV1ConfigAbout: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/about',
      tags: ['Config'],
      summary: 'Get instance "About" information',
      successDescription: 'successful operation',
    })
    .output(ServerConfigAboutSchema),
  getApiV1ConfigCustom: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/custom',
      tags: ['Config'],
      summary: 'Get instance runtime configuration',
      successDescription: 'successful operation',
    })
    .output(ServerConfigCustomSchema),
  putApiV1ConfigCustom: oc.route({
    method: 'PUT',
    path: '/api/v1/config/custom',
    tags: ['Config'],
    summary: 'Set instance runtime configuration',
    successDescription: 'successful operation',
  }),
  deleteApiV1ConfigCustom: oc.route({
    method: 'DELETE',
    path: '/api/v1/config/custom',
    tags: ['Config'],
    summary: 'Delete instance runtime configuration',
    successDescription: 'successful operation',
  }),
  getApiV1CustomPagesHomepageInstance: oc
    .route({
      method: 'GET',
      path: '/api/v1/custom-pages/homepage/instance',
      tags: ['Homepage'],
      summary: 'Get instance custom homepage',
      successDescription: 'successful operation',
    })
    .output(CustomHomepageSchema),
  putApiV1CustomPagesHomepageInstance: oc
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
    ),
  postApiV1JobsPause: oc.route({
    method: 'POST',
    path: '/api/v1/jobs/pause',
    tags: ['Job'],
    summary: 'Pause job queue',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  postApiV1JobsResume: oc.route({
    method: 'POST',
    path: '/api/v1/jobs/resume',
    tags: ['Job'],
    summary: 'Resume job queue',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  getApiV1JobsState: oc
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
    ),
  postApiV1MetricsPlayback: oc
    .route({
      method: 'POST',
      path: '/api/v1/metrics/playback',
      tags: ['Stats'],
      summary: 'Create playback metrics',
      description: 'These metrics are exposed by OpenTelemetry metrics exporter if enabled.',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(PlaybackMetricCreateSchema),
  getApiV1OauthClientsLocal: oc
    .route({
      method: 'GET',
      path: '/api/v1/oauth-clients/local',
      tags: ['Session'],
      summary: 'Login prerequisite',
      description:
        'You need to retrieve a client id and secret before [logging in](#operation/getOAuthToken).',
      successDescription: 'successful operation',
    })
    .output(OAuthClientSchema),
  getApiV1Plugins: oc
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
    .output(PluginResponseSchema),
  getApiV1PluginsAvailable: oc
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
    .output(PluginResponseSchema),
  postApiV1PluginsInstall: oc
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
    ),
  postApiV1PluginsUninstall: oc
    .route({
      method: 'POST',
      path: '/api/v1/plugins/uninstall',
      tags: ['Plugins'],
      summary: 'Uninstall a plugin',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(
      type({ npmName: type('string').describe('name of the plugin/theme in its package.json') }),
    ),
  postApiV1PluginsUpdate: oc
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
    ),
  getApiV1PluginsNpmName: oc
    .route({
      method: 'GET',
      path: '/api/v1/plugins/{npmName}',
      tags: ['Plugins'],
      summary: 'Get a plugin',
      successDescription: 'successful operation',
    })
    .input(type({ npmName: type('string') }))
    .output(PluginSchema),
  getApiV1PluginsNpmNamePublicSettings: oc
    .route({
      method: 'GET',
      path: '/api/v1/plugins/{npmName}/public-settings',
      tags: ['Plugins'],
      summary: "Get a plugin's public settings",
      successDescription: 'successful operation',
    })
    .input(type({ npmName: type('string') }))
    .output(type('unknown')),
  getApiV1PluginsNpmNameRegisteredSettings: oc
    .route({
      method: 'GET',
      path: '/api/v1/plugins/{npmName}/registered-settings',
      tags: ['Plugins'],
      summary: "Get a plugin's registered settings",
      successDescription: 'successful operation',
    })
    .input(type({ npmName: type('string') }))
    .output(type('unknown')),
  putApiV1PluginsNpmNameSettings: oc
    .route({
      method: 'PUT',
      path: '/api/v1/plugins/{npmName}/settings',
      tags: ['Plugins'],
      summary: "Set a plugin's settings",
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ npmName: type('string'), 'settings?': type('unknown') })),
  getApiV1SearchVideoChannels: oc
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
    .output(VideoChannelListSchema),
  getApiV1SearchVideoPlaylists: oc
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
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' })),
  getApiV1SearchVideos: oc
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(VideoListResponseSchema),
  getApiV1ServerAuditLogs: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/audit-logs',
      tags: ['Logs'],
      summary: 'Get instance audit logs',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  getApiV1ServerBlocklistAccounts: oc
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
    ),
  postApiV1ServerBlocklistAccounts: oc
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
    ),
  deleteApiV1ServerBlocklistAccountsAccountName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/blocklist/accounts/{accountName}',
      tags: ['Account Blocks'],
      summary: 'Unblock an account by its handle',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(type({ accountName: type('string') })),
  getApiV1ServerBlocklistServers: oc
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
    ),
  postApiV1ServerBlocklistServers: oc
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
    ),
  deleteApiV1ServerBlocklistServersHost: oc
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
    ),
  getApiV1ServerFollowers: oc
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' })),
  deleteApiV1ServerFollowersNameWithHost: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/followers/{nameWithHost}',
      tags: ['Instance Follows'],
      summary: 'Remove or reject a follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ nameWithHost: type('string.email') })),
  postApiV1ServerFollowersNameWithHostAccept: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/followers/{nameWithHost}/accept',
      tags: ['Instance Follows'],
      summary: 'Accept a pending follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ nameWithHost: type('string.email') })),
  postApiV1ServerFollowersNameWithHostReject: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/followers/{nameWithHost}/reject',
      tags: ['Instance Follows'],
      summary: 'Reject a pending follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ nameWithHost: type('string.email') })),
  getApiV1ServerFollowing: oc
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' })),
  postApiV1ServerFollowing: oc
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
    ),
  deleteApiV1ServerFollowingHostOrHandle: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/following/{hostOrHandle}',
      tags: ['Instance Follows'],
      summary: 'Unfollow an actor (PeerTube instance, channel or account)',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ hostOrHandle: type('string') })),
  getApiV1ServerLogs: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/logs',
      tags: ['Logs'],
      summary: 'Get instance logs',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  postApiV1ServerLogsClient: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/logs/client',
      tags: ['Logs'],
      summary: 'Send client log',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(SendClientLogSchema),
  getApiV1ServerRedundancyVideos: oc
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
    .output(type(VideoRedundancySchema).array()),
  postApiV1ServerRedundancyVideos: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/redundancy/videos',
      tags: ['Video Mirroring'],
      summary: 'Mirror a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ videoId: 'unknown' })),
  deleteApiV1ServerRedundancyVideosRedundancyId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/redundancy/videos/{redundancyId}',
      tags: ['Video Mirroring'],
      summary: 'Delete a mirror done on a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ redundancyId: type('string') })),
  putApiV1ServerRedundancyHost: oc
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
    ),
  getApiV1ServerStats: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/stats',
      tags: ['Stats'],
      summary: 'Get instance stats',
      description: 'Get instance public statistics. This endpoint is cached.',
      successDescription: 'successful operation',
    })
    .output(ServerStatsSchema),
  getApiV1Users: oc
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
    .output(type(UserSchema).array()),
  postApiV1Users: oc
    .route({
      method: 'POST',
      path: '/api/v1/users',
      tags: ['Users'],
      summary: 'Create a user',
      successDescription: 'user created',
    })
    .input(AddUserSchema)
    .output(AddUserResponseSchema),
  postApiV1UsersAskSendVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/ask-send-verify-email',
      tags: ['Users', 'Register'],
      summary: 'Resend user verification link',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ email: type('string').describe('User email') })),
  getApiV1UsersMe: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me',
      tags: ['My User'],
      summary: 'Get my user information',
      successDescription: 'successful operation',
    })
    .output(type(UserSchema).array()),
  putApiV1UsersMe: oc
    .route({
      method: 'PUT',
      path: '/api/v1/users/me',
      tags: ['My User'],
      summary: 'Update my user information',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(UpdateMeSchema),
  getApiV1UsersMeAbuses: oc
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
    .output(type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' })),
  deleteApiV1UsersMeAvatar: oc.route({
    method: 'DELETE',
    path: '/api/v1/users/me/avatar',
    tags: ['My User'],
    summary: 'Delete my avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  postApiV1UsersMeAvatarPick: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/me/avatar/pick',
      tags: ['My User'],
      summary: 'Update my user avatar',
      successDescription: 'successful operation',
    })
    .output(type({ 'avatars?': type(ActorImageSchema).array() })),
  getApiV1UsersMeHistoryVideos: oc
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
    .output(VideoListResponseSchema),
  postApiV1UsersMeHistoryVideosRemove: oc.route({
    method: 'POST',
    path: '/api/v1/users/me/history/videos/remove',
    tags: ['My History'],
    summary: 'Clear video history',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  deleteApiV1UsersMeHistoryVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/me/history/videos/{videoId}',
      tags: ['My History'],
      summary: 'Delete history element',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ videoId: type('unknown') })),
  putApiV1UsersMeNotificationSettings: oc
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
    ),
  getApiV1UsersMeNotifications: oc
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
    .output(NotificationListResponseSchema),
  postApiV1UsersMeNotificationsRead: oc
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
    ),
  postApiV1UsersMeNotificationsReadAll: oc.route({
    method: 'POST',
    path: '/api/v1/users/me/notifications/read-all',
    tags: ['My Notifications'],
    summary: 'Mark all my notification as read',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  getApiV1UsersMeSubscriptions: oc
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
    .output(VideoChannelListSchema),
  postApiV1UsersMeSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/me/subscriptions',
      tags: ['My Subscriptions'],
      summary: 'Add subscription to my user',
      successDescription: 'successful operation',
    })
    .input(type({ uri: type('string.url').describe('uri of the video channels to subscribe to') })),
  getApiV1UsersMeSubscriptionsExist: oc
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
    .output(type({})),
  getApiV1UsersMeSubscriptionsVideos: oc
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(VideoListResponseSchema),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me/subscriptions/{subscriptionHandle}',
      tags: ['My Subscriptions'],
      summary: 'Get subscription of my user',
      successDescription: 'successful operation',
    })
    .input(type({ subscriptionHandle: type('string') }))
    .output(VideoChannelSchema),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/me/subscriptions/{subscriptionHandle}',
      tags: ['My Subscriptions'],
      summary: 'Delete subscription of my user',
      successDescription: 'successful operation',
    })
    .input(type({ subscriptionHandle: type('string') })),
  getApiV1UsersMeVideoPlaylistsVideosExist: oc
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
    ),
  getApiV1UsersMeVideoQuotaUsed: oc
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
    ),
  getApiV1UsersMeVideos: oc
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
    .output(VideoListResponseSchema),
  getApiV1UsersMeVideosImports: oc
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
    .output(VideoImportsListSchema),
  getApiV1UsersMeVideosVideoIdRating: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me/videos/{videoId}/rating',
      tags: ['My User', 'Video Rates'],
      summary: 'Get rate of my user for a video',
      successDescription: 'successful operation',
    })
    .input(type({ videoId: type('unknown') }))
    .output(GetMeVideoRatingSchema),
  postApiV1UsersRegister: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/register',
      tags: ['Register'],
      summary: 'Register a user',
      description: 'Signup has to be enabled and signup approval is not required',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(RegisterUserSchema),
  getApiV1UsersRegistrations: oc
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
    .output(type({ 'data?': type(UserRegistrationSchema).array(), 'total?': 'number.integer' })),
  postApiV1UsersRegistrationsAskSendVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/registrations/ask-send-verify-email',
      tags: ['Register'],
      summary: 'Resend verification link to registration email',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ email: type('string').describe('Registration email') })),
  postApiV1UsersRegistrationsRequest: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/registrations/request',
      tags: ['Register'],
      summary: 'Request registration',
      description: 'Signup has to be enabled and require approval on the instance',
      successDescription: 'successful operation',
    })
    .input(UserRegistrationRequestSchema)
    .output(UserRegistrationSchema),
  deleteApiV1UsersRegistrationsRegistrationId: oc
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
    .input(type({ registrationId: IdSchema })),
  postApiV1UsersRegistrationsRegistrationIdAccept: oc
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
    ),
  postApiV1UsersRegistrationsRegistrationIdReject: oc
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
    ),
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: oc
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
    .input(type({ registrationId: IdSchema, verificationString: type('string.url') })),
  postApiV1UsersRevokeToken: oc.route({
    method: 'POST',
    path: '/api/v1/users/revoke-token',
    tags: ['Session'],
    summary: 'Logout',
    description:
      'Revokes your access token and its associated refresh token, destroying your current session.',
    successDescription: 'successful operation',
  }),
  postApiV1UsersToken: oc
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
    ),
  getApiV1UsersId: oc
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
        'withStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(UserSchema).or(UserWithStatsSchema)),
  putApiV1UsersId: oc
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
    ),
  deleteApiV1UsersId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/{id}',
      tags: ['Users'],
      summary: 'Delete a user',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: IdSchema })),
  postApiV1UsersIdTwoFactorConfirmRequest: oc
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
    ),
  postApiV1UsersIdTwoFactorDisable: oc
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
    ),
  postApiV1UsersIdTwoFactorRequest: oc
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
    .output(type(RequestTwoFactorResponseSchema).array()),
  postApiV1UsersIdVerifyEmail: oc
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
    ),
  postApiV1VideoChannelSyncs: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channel-syncs',
      tags: ['Channels Sync'],
      summary: 'Create a synchronization for a video channel',
      successDescription: 'successful operation',
    })
    .input(VideoChannelSyncCreateSchema)
    .output(type({ 'videoChannelSync?': VideoChannelSyncSchema })),
  deleteApiV1VideoChannelSyncsChannelSyncId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-channel-syncs/{channelSyncId}',
      tags: ['Channels Sync'],
      summary: 'Delete a video channel synchronization',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ channelSyncId: IdSchema })),
  postApiV1VideoChannelSyncsChannelSyncIdSync: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channel-syncs/{channelSyncId}/sync',
      tags: ['Channels Sync'],
      summary:
        'Triggers the channel synchronization job, fetching all the videos from the remote channel',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ channelSyncId: IdSchema })),
  getApiV1VideoChannels: oc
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
    .output(VideoChannelListSchema),
  postApiV1VideoChannels: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channels',
      tags: ['Video Channels'],
      summary: 'Create a video channel',
      successDescription: 'successful operation',
    })
    .input(VideoChannelCreateSchema)
    .output(type({ 'videoChannel?': type({ 'id?': IdSchema }) })),
  getApiV1VideoChannelsChannelHandle: oc
    .route({
      method: 'GET',
      path: '/api/v1/video-channels/{channelHandle}',
      tags: ['Video Channels'],
      summary: 'Get a video channel',
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') }))
    .output(VideoChannelSchema),
  putApiV1VideoChannelsChannelHandle: oc
    .route({
      method: 'PUT',
      path: '/api/v1/video-channels/{channelHandle}',
      tags: ['Video Channels'],
      summary: 'Update a video channel',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') })),
  deleteApiV1VideoChannelsChannelHandle: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-channels/{channelHandle}',
      tags: ['Video Channels'],
      summary: 'Delete a video channel',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') })),
  deleteApiV1VideoChannelsChannelHandleAvatar: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-channels/{channelHandle}/avatar',
      tags: ['Video Channels'],
      summary: 'Delete channel avatar',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') })),
  postApiV1VideoChannelsChannelHandleAvatarPick: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channels/{channelHandle}/avatar/pick',
      tags: ['Video Channels'],
      summary: 'Update channel avatar',
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') }))
    .output(type({ 'avatars?': type(ActorImageSchema).array() })),
  deleteApiV1VideoChannelsChannelHandleBanner: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-channels/{channelHandle}/banner',
      tags: ['Video Channels'],
      summary: 'Delete channel banner',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') })),
  postApiV1VideoChannelsChannelHandleBannerPick: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channels/{channelHandle}/banner/pick',
      tags: ['Video Channels'],
      summary: 'Update channel banner',
      successDescription: 'successful operation',
    })
    .input(type({ channelHandle: type('string') }))
    .output(type({ 'banners?': type(ActorImageSchema).array() })),
  getApiV1VideoChannelsChannelHandleFollowers: oc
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' })),
  postApiV1VideoChannelsChannelHandleImportVideos: oc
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
    ),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: oc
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
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' })),
  getApiV1VideoChannelsChannelHandleVideos: oc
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(VideoListResponseSchema),
  getApiV1VideoPlaylists: oc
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
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' })),
  postApiV1VideoPlaylists: oc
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
    ),
  getApiV1VideoPlaylistsPrivacies: oc
    .route({
      method: 'GET',
      path: '/api/v1/video-playlists/privacies',
      tags: ['Video Playlists'],
      summary: 'List available playlist privacy policies',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  getApiV1VideoPlaylistsPlaylistId: oc
    .route({
      method: 'GET',
      path: '/api/v1/video-playlists/{playlistId}',
      tags: ['Video Playlists'],
      summary: 'Get a video playlist',
      successDescription: 'successful operation',
    })
    .input(type({ playlistId: IdSchema }))
    .output(VideoPlaylistSchema),
  putApiV1VideoPlaylistsPlaylistId: oc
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
    .input(type({ playlistId: IdSchema })),
  deleteApiV1VideoPlaylistsPlaylistId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-playlists/{playlistId}',
      tags: ['Video Playlists'],
      summary: 'Delete a video playlist',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ playlistId: IdSchema })),
  getApiV1VideoPlaylistsPlaylistIdVideos: oc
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
    .output(VideoListResponseSchema),
  postApiV1VideoPlaylistsPlaylistIdVideos: oc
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
    .output(type({ 'videoPlaylistElement?': type({ 'id?': 'number.integer' }) })),
  postApiV1VideoPlaylistsPlaylistIdVideosReorder: oc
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
    ),
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: oc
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
    ),
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-playlists/{playlistId}/videos/{playlistElementId}',
      tags: ['Video Playlists'],
      summary: 'Delete an element from a playlist',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ playlistId: IdSchema, playlistElementId: IdSchema })),
  getApiV1Videos: oc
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(VideoListResponseSchema),
  getApiV1VideosBlacklist: oc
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
    .output(type({ 'data?': type(VideoBlacklistSchema).array(), 'total?': 'number.integer' })),
  getApiV1VideosCategories: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/categories',
      tags: ['Video'],
      summary: 'List available video categories',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  postApiV1VideosImports: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/imports',
      tags: ['Video Imports', 'Video Upload'],
      summary: 'Import a video',
      description:
        'Import a torrent or magnetURI or HTTP resource (if enabled by the instance administrator)',
      successDescription: 'successful operation',
    })
    .output(VideoUploadResponseSchema),
  deleteApiV1VideosImportsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/imports/{id}',
      tags: ['Video Imports'],
      summary: 'Delete video import',
      description: 'Delete ended video import',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: IdSchema })),
  postApiV1VideosImportsIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/imports/{id}/cancel',
      tags: ['Video Imports'],
      summary: 'Cancel video import',
      description: 'Cancel a pending video import',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: IdSchema })),
  getApiV1VideosLanguages: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/languages',
      tags: ['Video'],
      summary: 'List available video languages',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  getApiV1VideosLicences: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/licences',
      tags: ['Video'],
      summary: 'List available video licences',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  postApiV1VideosLive: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/live',
      tags: ['Live Videos', 'Video'],
      summary: 'Create a live',
      successDescription: 'successful operation',
    })
    .output(VideoUploadResponseSchema),
  getApiV1VideosLiveId: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/live/{id}',
      tags: ['Live Videos', 'Video'],
      summary: 'Get information about a live',
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(LiveVideoResponseSchema),
  putApiV1VideosLiveId: oc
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
    ),
  getApiV1VideosLiveIdSessions: oc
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
    ),
  getApiV1VideosOwnership: oc.route({
    method: 'GET',
    path: '/api/v1/videos/ownership',
    tags: ['Video Ownership Change'],
    summary: 'List video ownership changes',
    successDescription: 'successful operation',
  }),
  postApiV1VideosOwnershipIdAccept: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/ownership/{id}/accept',
      tags: ['Video Ownership Change'],
      summary: 'Accept ownership change request',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  postApiV1VideosOwnershipIdRefuse: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/ownership/{id}/refuse',
      tags: ['Video Ownership Change'],
      summary: 'Refuse ownership change request',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  getApiV1VideosPrivacies: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/privacies',
      tags: ['Video'],
      summary: 'List available video privacy policies',
      successDescription: 'successful operation',
    })
    .output(type('string[]')),
  postApiV1VideosUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/upload',
      tags: ['Video', 'Video Upload'],
      summary: 'Upload a video',
      description: 'Uses a single request to upload a video.',
      successDescription: 'successful operation',
    })
    .output(VideoUploadResponseSchema),
  postApiV1VideosUploadResumable: oc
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
    .input(VideoUploadRequestResumableSchema),
  putApiV1VideosUploadResumable: oc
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
    .output(VideoUploadResponseSchema),
  deleteApiV1VideosUploadResumable: oc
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
    .input(type({ upload_id: type('string') })),
  getApiV1VideosId: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Get a video',
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoDetailsSchema),
  putApiV1VideosId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Update a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  deleteApiV1VideosId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Delete a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  postApiV1VideosIdBlacklist: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/{id}/blacklist',
      tags: ['Video Blocks'],
      summary: 'Block a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  deleteApiV1VideosIdBlacklist: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/blacklist',
      tags: ['Video Blocks'],
      summary: 'Unblock a video by its id',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  getApiV1VideosIdCaptions: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}/captions',
      tags: ['Video Captions'],
      summary: 'List captions of a video',
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(type({ 'data?': type(VideoCaptionSchema).array(), 'total?': 'number.integer' })),
  putApiV1VideosIdCaptionsCaptionLanguage: oc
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
    ),
  deleteApiV1VideosIdCaptionsCaptionLanguage: oc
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
    ),
  getApiV1VideosIdCommentThreads: oc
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
    .output(CommentThreadResponseSchema),
  postApiV1VideosIdCommentThreads: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/{id}/comment-threads',
      tags: ['Video Comments'],
      summary: 'Create a thread',
      successDescription: 'successful operation',
    })
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        text: type('unknown'),
      }),
    )
    .output(CommentThreadPostResponseSchema),
  getApiV1VideosIdCommentThreadsThreadId: oc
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
    .output(VideoCommentThreadTreeSchema),
  postApiV1VideosIdCommentsCommentId: oc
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
    .output(CommentThreadPostResponseSchema),
  deleteApiV1VideosIdCommentsCommentId: oc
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
    ),
  getApiV1VideosIdDescription: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
      ).or('null'),
    ),
  postApiV1VideosIdGiveOwnership: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/{id}/give-ownership',
      tags: ['Video Ownership Change'],
      summary: 'Request ownership change',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  deleteApiV1VideosIdHls: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/hls',
      tags: ['Video Files'],
      summary: 'Delete video HLS files',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  getApiV1VideosIdLiveSession: oc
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
    .output(LiveVideoSessionResponseSchema),
  putApiV1VideosIdRate: oc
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
    ),
  postApiV1VideosIdSource: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/{id}/source',
      tags: ['Video'],
      summary: 'Get video source file metadata',
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoSourceSchema),
  getApiV1VideosIdStatsOverall: oc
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
    .output(VideoStatsOverallSchema),
  getApiV1VideosIdStatsRetention: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}/stats/retention',
      tags: ['Video Stats'],
      summary: 'Get retention stats of a video',
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoStatsRetentionSchema),
  getApiV1VideosIdStatsTimeseriesMetric: oc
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
    .output(VideoStatsTimeserieSchema),
  postApiV1VideosIdStudioEdit: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/{id}/studio/edit',
      tags: ['Video Transcoding', 'Video'],
      summary: 'Create a studio task',
      description: 'Create a task to edit a video  (cut, add intro/outro etc)',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  postApiV1VideosIdToken: oc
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
    .output(VideoTokenResponseSchema),
  postApiV1VideosIdTranscoding: oc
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
    ),
  postApiV1VideosIdViews: oc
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
    ),
  putApiV1VideosIdWatching: oc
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
    ),
  deleteApiV1VideosIdWebtorrent: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/webtorrent',
      tags: ['Video Files'],
      summary: 'Delete video WebTorrent files',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) })),
  getFeedsSubscriptionsFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/subscriptions.{format}',
      tags: ['Video Feeds'],
      summary: 'List videos of subscriptions tied to a token',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(
      type({
        format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
        accountId: type('string'),
        token: type('string'),
        'sort?': type('string'),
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({})),
  getFeedsVideoCommentsFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/video-comments.{format}',
      tags: ['Video Feeds'],
      summary: 'List comments on videos',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(
      type({
        format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
        'videoId?': type('string'),
        'accountId?': type('string'),
        'accountName?': type('string'),
        'videoChannelId?': type('string'),
        'videoChannelName?': type('string'),
      }),
    )
    .output(type({})),
  getFeedsVideosFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/videos.{format}',
      tags: ['Video Feeds'],
      summary: 'List videos',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(
      type({
        format: type("'xml' | 'rss' | 'rss2' | 'atom' | 'atom1' | 'json' | 'json1'"),
        'accountId?': type('string'),
        'accountName?': type('string'),
        'videoChannelId?': type('string'),
        'videoChannelName?': type('string'),
        'sort?': type('string'),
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
        'hasWebtorrentFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({})),
  getStaticStreamingPlaylistsHlsPrivateFilename: oc
    .route({
      method: 'GET',
      path: '/static/streaming-playlists/hls/private/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get private HLS video file',
      successDescription: 'successful operation',
    })
    .input(
      type({
        filename: type('string'),
        'videoFileToken?': type('string'),
        'reinjectVideoFileToken?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getStaticStreamingPlaylistsHlsFilename: oc
    .route({
      method: 'GET',
      path: '/static/streaming-playlists/hls/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get public HLS video file',
      successDescription: 'successful operation',
    })
    .input(type({ filename: type('string') })),
  getStaticWebseedPrivateFilename: oc
    .route({
      method: 'GET',
      path: '/static/webseed/private/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get private WebTorrent video file',
      successDescription: 'successful operation',
    })
    .input(type({ filename: type('string'), 'videoFileToken?': type('string') })),
  getStaticWebseedFilename: oc
    .route({
      method: 'GET',
      path: '/static/webseed/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get public WebTorrent video file',
      successDescription: 'successful operation',
    })
    .input(type({ filename: type('string') })),
}
