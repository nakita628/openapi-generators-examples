import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'skipCount?': type("'true' | 'false'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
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
      'includeScheduledLive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'host?': type('string'),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'stateOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'privacyOneOf?': VideoPrivacySetSchema,
      'excludeAlreadyWatched?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
    }),
  )
  .output(VideoListResponseSchema)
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
  .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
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
  .output(type({ 'total?': 'number.integer', 'data?': type(AccountSchema).array() }))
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
    description:
      'Translatable information is returned in the language of the request, using the `x-peertube-language` header\nor the `Accept-Language` header. If the instance has no translation for this language, the default information is returned.\n',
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
    description:
      'Changing `instance.customizations.javascript` or `instance.customizations.css` requires a [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation): set `currentPassword` at the root of the request body.\n',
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

export const postApiV1ConfigInstanceBannerPick = os
  .route({
    method: 'POST',
    path: '/api/v1/config/instance-banner/pick',
    tags: ['Config'],
    summary: 'Update instance banner',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ConfigInstanceBanner = os
  .route({
    method: 'DELETE',
    path: '/api/v1/config/instance-banner',
    tags: ['Config'],
    summary: 'Delete instance banner',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ConfigInstanceAvatarPick = os
  .route({
    method: 'POST',
    path: '/api/v1/config/instance-avatar/pick',
    tags: ['Config'],
    summary: 'Update instance avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ConfigInstanceAvatar = os
  .route({
    method: 'DELETE',
    path: '/api/v1/config/instance-avatar',
    tags: ['Config'],
    summary: 'Delete instance avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ConfigInstanceLogoLogoTypePick = os
  .route({
    method: 'POST',
    path: '/api/v1/config/instance-logo/{logoType}/pick',
    tags: ['Config'],
    summary: 'Update instance logo',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ logoType: type("'favicon' | 'header-wide' | 'header-square' | 'opengraph'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ConfigInstanceLogoLogoType = os
  .route({
    method: 'DELETE',
    path: '/api/v1/config/instance-logo/{logoType}',
    tags: ['Config'],
    summary: 'Delete instance logo',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ logoType: type("'favicon' | 'header-wide' | 'header-square' | 'opengraph'") }))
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
  .input(
    type({
      'processRoles?': type(type("'primary' | 'secondary'").array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
        ),
    }),
  )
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
  .input(
    type({
      'processRoles?': type(type("'primary' | 'secondary'").array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
        ),
    }),
  )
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
      'jobType?': JobTypeSchema,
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
      'total?': 'number.integer',
      'data?': type(type(JobSchema).array()).and(type('unknown[] <= 100')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1JobsJobTypeJobIdCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/jobs/{jobType}/{jobId}/cancel',
    tags: ['Job'],
    summary: 'Cancel a job',
    description:
      'Abort a running job and its underlying ffmpeg/child process. Only active jobs that support cancellation can be cancelled.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ jobType: JobTypeSchema, jobId: type('string') }))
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
  .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerFollowersHandle = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/followers/{handle}',
    tags: ['Instance Follows'],
    summary: 'Remove or reject a follower to your server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ handle: type('string.email') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerFollowersHandleReject = os
  .route({
    method: 'POST',
    path: '/api/v1/server/followers/{handle}/reject',
    tags: ['Instance Follows'],
    summary: 'Reject a pending follower to your server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ handle: type('string.email') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerFollowersHandleAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/server/followers/{handle}/accept',
    tags: ['Instance Follows'],
    summary: 'Accept a pending follower to your server',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ handle: type('string.email') }))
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
  .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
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
      'hosts?': type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'handles?': type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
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
      'role?': UserRoleSchema,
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
      'email?': type('unknown').describe('The updated email of the user'),
      'emailVerified?': type('boolean').describe('Set the email as verified'),
      'videoQuota?': type('number.integer').describe(
        'The updated video quota of the user in bytes',
      ),
      'videoQuotaDaily?': type('number.integer').describe(
        'The updated daily video quota of the user in bytes',
      ),
      'pluginAuth?': type('string | null').describe(
        'The auth plugin to use to authenticate the user',
      ),
      'role?': UserRoleSchema,
      'adminFlags?': UserAdminFlagsSchema,
      'password?': PasswordSchema,
      'currentPassword?': CurrentPasswordSchema.describe(
        'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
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

export const postApiV1UsersIdBlock = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/block',
    tags: ['Users'],
    summary: 'Block a user',
    description: 'Prevent a user from logging in and interacting with the instance',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: IdSchema,
      'reason?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Optional reason for blocking the user'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdUnblock = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/unblock',
    tags: ['Users'],
    summary: 'Unblock a user',
    description: 'Allow a previously blocked user to login and interact with the instance',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OauthClientsLocal = os
  .route({
    method: 'GET',
    path: '/api/v1/oauth-clients/local',
    tags: ['Session'],
    summary: 'Login prerequisite',
    description:
      'You need to retrieve a client id and secret before [logging in](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthtoken.html).',
    successDescription: 'successful operation',
  })
  .output(OAuthClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users/token',
    tags: ['Session'],
    summary: 'Login',
    description:
      'With your [client id and secret](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthclient.html), you can retrieve an access and refresh tokens.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'token_type?': 'string',
      'access_token?': type('string').describe('valid for 1 day'),
      'refresh_token?': type('string').describe('valid for 2 weeks'),
      'expires_in?': 'number.integer >= 0',
      'refresh_token_expires_in?': 'number.integer >= 0',
    }),
  )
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

export const getApiV1UsersIdTokenSessions = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{id}/token-sessions',
    tags: ['Session'],
    summary: 'List token sessions',
    successDescription: 'successful operation',
  })
  .input(type({ id: IdSchema }))
  .output(type({ 'total?': 'number.integer', 'data?': type(TokenSessionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdTokenSessionsTokenSessionIdRevoke = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/token-sessions/{tokenSessionId}/revoke',
    tags: ['Session'],
    summary: 'Revoke a token session',
    successDescription: 'successful operation',
  })
  .input(type({ id: IdSchema, tokenSessionId: IdSchema }))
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

export const postApiV1UsersRegistrationsAskSendVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/ask-send-verify-email',
    tags: ['Register'],
    summary: 'Resend verification link to registration request email',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ email: type('string').describe('Registration email') }))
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
      verificationString: type('string.url'),
      'isPendingEmail?': type('boolean'),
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

export const postApiV1UsersAskResetPassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users/ask-reset-password',
    tags: ['Users'],
    summary: 'Ask to reset password',
    description: 'An email containing a reset password link',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ email: type('string').describe('User email') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdResetPassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/reset-password',
    tags: ['Users'],
    summary: 'Reset password',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: IdSchema, verificationString: type('string.url'), password: type('string') }))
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
      requestToken: type('string').describe('Token to identify the two factor request'),
      otpToken: type('string').describe('OTP token generated by the app'),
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
      'currentPassword?': type('string').describe(
        'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdImportsImportResumable = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/imports/import-resumable',
    tags: ['User Imports'],
    summary: 'Initialize the resumable user import',
    description:
      '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the import of the archive',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      userId: IdSchema,
      'filename?': type('string').describe('Archive filename including extension'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1UsersUserIdImportsImportResumable = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/{userId}/imports/import-resumable',
    tags: ['User Imports'],
    summary: 'Send chunk for the resumable user import',
    description:
      '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the import of the archive',
    successStatus: 204,
    successDescription: 'last chunk received: successful operation',
  })
  .input(type({ userId: IdSchema, upload_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserIdImportsImportResumable = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{userId}/imports/import-resumable',
    tags: ['User Imports'],
    summary: 'Cancel the resumable user import',
    description:
      '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the resumable user import',
    successStatus: 204,
    successDescription: 'import cancelled',
  })
  .input(type({ userId: IdSchema, upload_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersUserIdImportsLatest = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{userId}/imports/latest',
    tags: ['User Imports'],
    summary: 'Get latest user import',
    description: '**PeerTube >= 6.1**',
    successDescription: 'successful operation',
  })
  .input(type({ userId: IdSchema }))
  .output(
    type({
      'id?': 'number.integer',
      'state?': type({ 'id?': UserImportStateSchema, 'label?': 'string' }),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdExportsRequest = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/exports/request',
    tags: ['User Exports'],
    summary: 'Request user export',
    description: 'Request an archive of user data. An email is sent when the archive is ready.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      userId: IdSchema,
      'withVideoFiles?': type('boolean').describe('Whether to include video files in the archive'),
    }),
  )
  .output(type({ 'export?': type({ 'id?': 'number.integer' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersUserIdExports = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{userId}/exports',
    tags: ['User Exports'],
    summary: 'List user exports',
    description: '**PeerTube >= 6.1**',
    successDescription: 'successful operation',
  })
  .input(type({ userId: IdSchema }))
  .output(
    type({
      'id?': 'number.integer',
      'state?': type({ 'id?': UserExportStateSchema, 'label?': 'string' }),
      'size?': type('number.integer').describe('Size of the archive file in bytes'),
      'privateDownloadUrl?': type('string').describe(
        'This URL already contains the JWT token, so no additional authentication credentials are required',
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'expiresOn?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserIdExportsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{userId}/exports/{id}',
    tags: ['User Exports'],
    summary: 'Delete a user export',
    description: '**PeerTube >= 6.1**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ userId: IdSchema, id: IdSchema }))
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

export const deleteApiV1UsersMe = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me',
    tags: ['My User'],
    summary: 'Delete my account',
    description: "Delete the authenticated user's account and all associated data",
    successStatus: 204,
    successDescription: 'successful operation - account deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideosComments = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos/comments',
    tags: ['Video Comments'],
    summary: "List comments on user's videos",
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'search?': type('string'),
      'searchAccount?': type('string'),
      'searchVideo?': type('string'),
      'videoId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'videoChannelId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'isHeldForReview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeCollaborations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({ 'total?': 'number.integer', 'data?': type(VideoCommentForOwnerOrAdminSchema).array() }),
  )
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
      'includeCollaborations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'videoId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'targetUrl?': type('string'),
      'videoChannelSyncId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'search?': type('string'),
      'stateOneOf?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    }),
  )
  .output(VideoImportsListSchema)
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

export const getApiV1UsersMeVideosVideoIdOrUUIDRating = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos/{videoIdOrUUID}/rating',
    tags: ['My User', 'Video Rates'],
    summary: 'Get rate of my user for a video',
    successDescription: 'successful operation',
  })
  .input(type({ videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(GetMeVideoRatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos',
    tags: ['My User', 'Videos'],
    summary: 'List videos of my user',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'channelNameOneOf?': type('unknown').pipe((data, ctx) => {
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
      'skipCount?': type("'true' | 'false'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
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
      'includeScheduledLive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'host?': type('string'),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'stateOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'privacyOneOf?': VideoPrivacySetSchema,
      'excludeAlreadyWatched?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
      'includeCollaborations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/subscriptions',
    tags: ['My Subscriptions'],
    summary: 'List my user subscriptions',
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
      'sort?': type("'-id' | '-createdAt' | '-channelUpdatedAt'"),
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
    successStatus: 204,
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
      'skipCount?': type("'true' | 'false'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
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
      'includeScheduledLive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'host?': type('string'),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'stateOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'privacyOneOf?': VideoPrivacySetSchema,
      'excludeAlreadyWatched?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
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
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ subscriptionHandle: type('string') }))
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
      'typeOneOf?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NotificationTypeSchema).array(),
      ),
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

export const putApiV1UsersMeNotificationSettings = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/me/notification-settings',
    tags: ['My Notifications'],
    summary: 'Update my notification settings',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(UserNotificationSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeNewFeatureInfoRead = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/new-feature-info/read',
    tags: ['My User'],
    summary: 'Mark feature info as read',
    description: '**PeerTube >= v8.0.0',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ feature: NewFeatureInfoTypeSchema }))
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

export const deleteApiV1UsersMeHistoryVideosVideoIdOrUUID = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/history/videos/{videoIdOrUUID}',
    tags: ['My History'],
    summary: 'Delete history element',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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

export const postApiV1UsersRegister = os
  .route({
    method: 'POST',
    path: '/api/v1/users/register',
    tags: ['Register'],
    summary: 'Register a user',
    description:
      'Signup has to be enabled and signup approval is not required.\n\nA plugin can still require approval for this registration: the user is not created, a registration request is created instead\nand returned with a `pending` state. If no `registrationReason` is provided, a default one is used.\n',
    successDescription: 'successful operation',
  })
  .input(
    type(RegisterUserSchema).and(
      type({
        'registrationReason?': type('string').describe(
          'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
        ),
      }),
    ),
  )
  .output(type({ 'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }) }))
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
  .output(type({ 'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }) }))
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
      'stateOneOf?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UserRegistrationStateSchema).array(),
      ),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(UserRegistrationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosOwnership = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/ownership',
    tags: ['Ownership Change'],
    summary: 'List video ownership changes',
    description:
      'List ownership change requests received by the authenticated user and requests sent by a channel managed by the authenticated user',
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
      'sort?': type("'-createdAt' | 'createdAt'"),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosOwnershipIdAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/ownership/{id}/accept',
    tags: ['Ownership Change'],
    summary: 'Accept ownership change request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      channelId: type('number.integer').describe(
        'Target channel id owned by the authenticated user',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosOwnershipIdRefuse = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/ownership/{id}/refuse',
    tags: ['Ownership Change'],
    summary: 'Refuse ownership change request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosOwnershipId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/ownership/{id}',
    tags: ['Ownership Change'],
    summary: 'Delete ownership change request',
    description:
      'Delete an ownership change request. Only users who can manage the video can delete the request.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosVideoIdOrUUIDOwnership = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{videoIdOrUUID}/ownership',
    tags: ['Ownership Change'],
    summary: 'List ownership change requests for a video',
    description:
      'List all ownership change requests for a specific video. The authenticated user must be able to manage the video.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'state?': ChangeOwnershipStateSchema,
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
      'sort?': type("'-createdAt' | 'createdAt'"),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosVideoIdOrUUIDGiveOwnership = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{videoIdOrUUID}/give-ownership',
    tags: ['Ownership Change'],
    summary: 'Request ownership change',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      username: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsOwnership = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/ownership',
    tags: ['Ownership Change'],
    summary: 'List channel ownership changes',
    description:
      'List ownership change requests received by the authenticated user and requests sent by channels managed by the authenticated user',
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
      'sort?': type("'-createdAt' | 'createdAt'"),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsOwnershipIdAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/ownership/{id}/accept',
    tags: ['Ownership Change'],
    summary: 'Accept channel ownership change request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsOwnershipIdRefuse = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/ownership/{id}/refuse',
    tags: ['Ownership Change'],
    summary: 'Refuse channel ownership change request',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoChannelsOwnershipId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-channels/ownership/{id}',
    tags: ['Ownership Change'],
    summary: 'Delete channel ownership change request',
    description:
      'Delete a channel ownership change request. Only channel owners can delete the request.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandleOwnership = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}/ownership',
    tags: ['Ownership Change'],
    summary: 'List ownership change requests for a channel',
    description:
      'List all ownership change requests for a specific channel. The authenticated user must be able to manage the channel.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      channelHandle: type('string'),
      'state?': ChangeOwnershipStateSchema,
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
      'sort?': type("'-createdAt' | 'createdAt'"),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleGiveOwnership = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/give-ownership',
    tags: ['Ownership Change'],
    summary: 'Request channel ownership change',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string'), username: type('string') }))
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

export const postApiV1VideosIdStudioEdit = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/studio/edit',
    tags: ['Video Transcoding', 'Video'],
    summary: 'Create a studio task',
    description:
      'Create a task to edit a video (cut, add intro/outro etc). By default the video is edited in place. Set `saveAsNewVideo` to keep it untouched and save the result in a new video.',
    successDescription:
      'successful operation, when `saveAsNewVideo` is `true`. Returns the identifiers of the new video',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(VideoUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdDuplicate = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/duplicate',
    tags: ['Video'],
    summary: 'Duplicate a video',
    description:
      'Create a copy of a local video, in the same channel.\n\nThe copy of a blocked video (that only moderators can duplicate) is blocked for the same reason.\n',
    successDescription: 'successful operation. Returns the identifiers of the new video',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe(
          'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
        ),
    }),
  )
  .output(VideoUploadResponseSchema)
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
      'skipCount?': type("'true' | 'false'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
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
      'includeScheduledLive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'host?': type('string'),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'stateOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'privacyOneOf?': VideoPrivacySetSchema,
      'excludeAlreadyWatched?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecommendationsVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/recommendations/videos',
    tags: ['Video'],
    summary: 'List recommended videos',
    description:
      'Return videos recommended next to a reference video (or general recommendations if no reference video is given).\n\nPeerTube decides the recommendation algorithm: it currently lists videos sharing tags with the reference video\n(excluding videos already watched by the authenticated user), then the latest videos.\nAll returned videos are restricted to the `scope`, which defaults to the `recommendationScope` of the reference video.\n',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'scope?': VideoRecommendationScopeSetSchema,
      'videoId?': type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'excludeVideoIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(IdSchema).array()).and(type('unknown[] <= 50')),
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(VideoListResponseSchema)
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

export const getApiV1VideosLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/languages',
    tags: ['Video'],
    summary: 'List available video languages',
    successDescription: 'successful operation',
  })
  .input(type({ 'scope?': type("'subtitle'") }))
  .output(type('string[]'))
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
      'sessionId?': type('string').describe(
        'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
      ),
      'client?': type('string').describe(
        'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
      ),
      'device?': VideoStatsUserAgentDeviceSchema.describe(
        'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
      ),
      'operatingSystem?': type('string').describe(
        'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
      ),
    }),
  )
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

export const getApiV1VideosIdStatsUserAgent = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/stats/user-agent',
    tags: ['Video Stats'],
    summary: 'Get user agent stats of a video',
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
  .output(VideoStatsUserAgentSchema)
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

export const postApiV1VideosImportsIdRetry = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/imports/{id}/retry',
    tags: ['Video Imports'],
    summary: 'Retry video import',
    description:
      '**PeerTube >= 8.0** Retry a failed or cancelled (**PeerTube >= 8.3**) video import.\n',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdImportRetry = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/import/retry',
    tags: ['Video Imports'],
    summary: 'Retry the import of a video',
    description:
      '**PeerTube >= 9.0** Retry the failed or cancelled import of a video, without having to know the video import id.\n',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
      'saveReplay?': type('boolean'),
      'replaySettings?': LiveVideoReplaySettingsSchema,
      'permanentLive?': type('boolean').describe(
        'User can stream multiple times in a permanent live',
      ),
      'latencyMode?': LiveVideoLatencyModeSchema.describe(
        'User can select live latency mode if enabled by the instance',
      ),
      'dvrWindow?': LiveVideoDVRWindowSchema,
      'schedules?': type(type(LiveScheduleSchema).array()).and(type('unknown[] <= 10')),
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
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'sort?': type('string'),
    }),
  )
  .output(
    type({ 'total?': 'number.integer', 'data?': type(LiveVideoSessionResponseSchema).array() }),
  )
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

export const getApiV1VideosIdSource = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/source',
    tags: ['Video'],
    summary: 'Get video source file metadata',
    description: 'Get metadata and download link of original video file',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(VideoSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdSourceFile = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/source/file',
    tags: ['Video'],
    summary: 'Delete video source file',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdSourceReplaceResumable = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/source/replace-resumable',
    tags: ['Video', 'Video Upload'],
    summary: 'Initialize the resumable replacement of a video',
    description:
      '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the replacement of a video',
    successDescription:
      'file already exists, send a [`resume`](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) request instead',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'filename?': type('string').describe('Video filename including extension'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdSourceReplaceResumable = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/source/replace-resumable',
    tags: ['Video', 'Video Upload'],
    summary: 'Send chunk for the resumable replacement of a video',
    description:
      '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the replacement of a video',
    successStatus: 204,
    successDescription: 'last chunk received: successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      upload_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdSourceReplaceResumable = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/source/replace-resumable',
    tags: ['Video', 'Video Upload'],
    summary: 'Cancel the resumable replacement of a video',
    description:
      '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the replacement of a video',
    successStatus: 204,
    successDescription: 'source file replacement cancelled',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      upload_id: type('string'),
    }),
  )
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
  .output(type({ 'total?': 'number.integer', 'data?': type(AbuseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
  .output(type({ 'total?': 'number.integer', 'data?': type(AbuseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Abuses = os
  .route({
    method: 'POST',
    path: '/api/v1/abuses',
    tags: ['Abuses'],
    summary: 'Report an abuse',
    description:
      'You cannot report a video that you own or on which you are a collaborator (video channel editor).\n',
    successDescription: 'successful operation',
  })
  .input(
    type({
      reason: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Reason why the user reports this video'),
      'predefinedReasons?': PredefinedAbuseReasonsSchema,
      'video?': type({
        'id?': type('unknown').describe('Video id to report'),
        'startAt?': type('number.integer >= 0').describe(
          'Timestamp in the video that marks the beginning of the report',
        ),
        'endAt?': type('number.integer >= 0').describe(
          'Timestamp in the video that marks the ending of the report',
        ),
      }),
      'comment?': type({
        'id?': IdSchema.describe('Comment id to report'),
        'videoUUID?': type('string.uuid').describe(
          'UUID of the video of the comment, required to report a comment of an unlisted video',
        ),
      }),
      'account?': type({ 'id?': type('number.integer').describe('Account id to report') }),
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
      'state?': AbuseStateSetSchema,
      'moderationComment?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Update the report comment visible only to the moderation team'),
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
  .output(type({ 'total?': 'number.integer', 'data?': type(AbuseMessageSchema).array() }))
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

export const postApiV1VideosIdBlacklist = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/blacklist',
    tags: ['Video Blocks'],
    summary: 'Block a video',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'reason?': type('string').describe('Reason for the block (public)'),
      'unfederate?': type('boolean').describe('Whether to unfederate the video'),
      'internalNote?': type('string').describe('Internal note for moderators/admins'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdBlacklist = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/blacklist',
    tags: ['Video Blocks'],
    summary: 'Update a video block',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'reason?': type('string').describe('Reason for the block (displayed publicly)'),
      'internalNote?': type('string').describe('Internal note for moderators/admins'),
    }),
  )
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
  .output(type({ 'total?': 'number.integer', 'data?': type(VideoBlacklistSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdStoryboards = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/storyboards',
    tags: ['Video'],
    summary: 'List storyboards of a video',
    description: '**PeerTube >= 6.0**',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(type({ 'storyboards?': type(StoryboardSchema).array() }))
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
  .output(type({ 'total?': 'number.integer', 'data?': type(VideoCaptionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdCaptionsGenerate = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/captions/generate',
    tags: ['Video Captions'],
    summary: 'Generate a video caption',
    description: '**PeerTube >= 6.2** This feature has to be enabled by the administrator',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'forceTranscription?': type('boolean'),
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

export const getApiV1VideosIdChapters = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/chapters',
    tags: ['Video Chapters'],
    summary: 'Get chapters of a video',
    description: '**PeerTube >= 6.0**',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(VideoChaptersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdChapters = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/chapters',
    tags: ['Video Chapters'],
    summary: 'Replace video chapters',
    description: '**PeerTube >= 6.0**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'chapters?': type(
        type(type({ 'title?': 'string', 'timecode?': 'number.integer' })).array(),
      ).and(type('unknown[] <= 500')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdEmbedPrivacy = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/embed-privacy',
    tags: ['Video Embed Privacy'],
    summary: 'Get video embed privacy',
    description: '**PeerTube >= 8.1**',
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
  .output(
    type({
      'policy?': type({ 'id?': VideoEmbedPrivacySchema, 'label?': 'string' }),
      'domains?': 'string[]',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdEmbedPrivacy = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/embed-privacy',
    tags: ['Video Embed Privacy'],
    summary: 'Update video embed privacy',
    description: '**PeerTube >= 8.1**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'policy?': VideoEmbedPrivacySchema,
      'domains?': type('string[]').and(type('unknown[] <= 500')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdEmbedPrivacyAllowed = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/embed-privacy/allowed',
    tags: ['Video Embed Privacy'],
    summary: 'Check if embed is allowed',
    description:
      '**PeerTube >= 8.1** Check if video embed is allowed on a specific domain according to the video embed privacy settings',
    successDescription: 'successful operation',
  })
  .input(
    type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), domain: type('string') }),
  )
  .output(
    type({
      'domainAllowed?': 'boolean',
      'userBypassAllowed?': type('boolean | null').describe(
        'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdPasswords = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/passwords',
    tags: ['Video Passwords'],
    summary: 'List video passwords',
    description: '**PeerTube >= 6.0**',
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
      'sort?': type('string'),
    }),
  )
  .output(VideoPasswordListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideosIdPasswords = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/passwords',
    tags: ['Video Passwords'],
    summary: 'Add a video password',
    description: '**PeerTube >= 8.0**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'password?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VideosIdPasswords = os
  .route({
    method: 'PUT',
    path: '/api/v1/videos/{id}/passwords',
    tags: ['Video Passwords'],
    summary: 'Update video passwords',
    description: '**PeerTube >= 6.0**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'passwords?': AddVideoPasswordsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideosIdPasswordsPasswordId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/passwords/{passwordId}',
    tags: ['Video Passwords'],
    summary: 'Delete a video password',
    description: '**PeerTube >= 6.0**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), passwordId: IdSchema }),
  )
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
      'skipCount?': type("'true' | 'false'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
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
      'includeScheduledLive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'host?': type('string'),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'stateOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'privacyOneOf?': VideoPrivacySetSchema,
      'excludeAlreadyWatched?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'search?': type('string'),
    }),
  )
  .output(VideoListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandleActivities = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}/activities',
    tags: ['Video Channels'],
    summary: 'List activities of a video channel',
    description: '**PeerTube >= 8.0**',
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
    }),
  )
  .output(ChannelActivityListResponseSchema)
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
  .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/video-playlists/reorder',
    tags: ['Video Playlists', 'Video Channels'],
    summary: 'Reorder channel playlists',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      channelHandle: type('string'),
      startPosition: type('number.integer >= 1').describe(
        'Start position of the element to reorder',
      ),
      insertAfterPosition: type('number.integer >= 0').describe(
        'New position for the block to reorder, to add the block before the first element',
      ),
      'reorderLength?': type('number.integer >= 1').describe(
        'How many element from `startPosition` to reorder',
      ),
    }),
  )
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
  .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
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

export const getApiV1PlayerSettingsVideosId = os
  .route({
    method: 'GET',
    path: '/api/v1/player-settings/videos/{id}',
    tags: ['Player Settings'],
    summary: 'Get video player settings',
    description:
      'Get player settings for a specific video. Returns video-specific settings merged with channel player settings.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PlayerVideoSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PlayerSettingsVideosId = os
  .route({
    method: 'PUT',
    path: '/api/v1/player-settings/videos/{id}',
    tags: ['Player Settings'],
    summary: 'Update video player settings',
    description: 'Update player settings for a specific video',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      theme: PlayerThemeVideoSettingSchema,
    }),
  )
  .output(PlayerVideoSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PlayerSettingsVideoChannelsChannelHandle = os
  .route({
    method: 'GET',
    path: '/api/v1/player-settings/video-channels/{channelHandle}',
    tags: ['Player Settings'],
    summary: 'Get channel player settings',
    description: 'Get player settings for a video channel.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      channelHandle: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PlayerChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PlayerSettingsVideoChannelsChannelHandle = os
  .route({
    method: 'PUT',
    path: '/api/v1/player-settings/video-channels/{channelHandle}',
    tags: ['Player Settings'],
    summary: 'Update channel player settings',
    description: 'Update default player settings for a video channel.',
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string'), theme: PlayerThemeChannelSettingSchema }))
  .output(PlayerChannelSettingsSchema)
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
  .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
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
      'videoPlaylist?': type({ 'id?': IdSchema, 'uuid?': UUIDv4Schema, 'shortUUID?': 'unknown' }),
    }),
  )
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
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(
        type(
          type({
            'id?': IdSchema.describe('Playlist element id'),
            'position?': 'number.integer',
            'startTimestamp?': 'number.integer | null',
            'stopTimestamp?': 'number.integer | null',
            'video?': VideoSchema,
          }),
        ).array(),
      ).and(type('unknown[] <= 100')),
    }),
  )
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
      videoId: type('unknown | unknown').describe('Video to add in the playlist'),
      'startTimestamp?': type('number.integer').describe(
        'Start the video at this specific timestamp',
      ),
      'stopTimestamp?': type('number.integer').describe(
        'Stop the video at this specific timestamp',
      ),
    }),
  )
  .output(type({ 'videoPlaylistElement?': type({ 'id?': 'number.integer' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoPlaylistsPlaylistIdVideosReorder = os
  .route({
    method: 'POST',
    path: '/api/v1/video-playlists/{playlistId}/videos/reorder',
    tags: ['Video Playlists'],
    summary: 'Reorder playlist elements',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      playlistId: IdSchema,
      startPosition: type('number.integer >= 1').describe(
        'Start position of the element to reorder',
      ),
      insertAfterPosition: type('number.integer >= 0').describe(
        'New position for the block to reorder, to add the block before the first element',
      ),
      'reorderLength?': type('number.integer >= 1').describe(
        'How many element from `startPosition` to reorder',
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
          'startTimestamp?': 'number.integer | null',
          'stopTimestamp?': 'number.integer | null',
        }),
      ).array(),
    }),
  )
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
      'includeCollaborations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'channelNameOneOf?': type('unknown').pipe((data, ctx) => {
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
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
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
      'statsDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('30 | 90 | 365 | 0'),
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
      'sort?': type('string'),
      'includeCollaborations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(VideoChannelListSchema)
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
      'includeCollaborations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(VideoChannelSyncListSchema)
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
    description:
      'Since PeerTube 8.3 the returned tree is truncated: only the first replies of each comment are included, and only down to `maxDepth` nesting levels. Use `GET /api/v1/videos/{id}/comments/{commentId}/replies` to fetch the replies that are missing, comparing `children` and `totalChildren` of each node of the tree.\n',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      threadId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDepth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'repliesPerLevel?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
    }),
  )
  .output(VideoCommentThreadTreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosIdCommentsCommentIdReplies = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/comments/{commentId}/replies',
    tags: ['Video Comments'],
    summary: 'List replies of a comment',
    description:
      '**PeerTube >= 8.3** List the direct replies of a comment, each of them nested up to `maxDepth` levels. Used to unfold the parts of a thread that `GET /api/v1/videos/{id}/comment-threads/{threadId}` truncated.\n',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      commentId: IdSchema,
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
      'sort?': type("'createdAt' | '-createdAt'"),
      'maxDepth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'repliesPerLevel?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
    }),
  )
  .output(
    type({
      'total?': type('number.integer').describe('Total number of direct replies of the comment'),
      'data?': type(VideoCommentThreadTreeSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideosComments = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/comments',
    tags: ['Video Comments'],
    summary: 'List instance comments',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'search?': type('string'),
      'searchAccount?': type('string'),
      'searchVideo?': type('string'),
      'videoId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'videoChannelId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onLocalVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMuted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({ 'total?': 'number.integer', 'data?': type(VideoCommentForOwnerOrAdminSchema).array() }),
  )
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

export const postApiV1VideosIdCommentsCommentIdApprove = os
  .route({
    method: 'POST',
    path: '/api/v1/videos/{id}/comments/{commentId}/approve',
    tags: ['Video Comments'],
    summary: 'Approve a comment',
    description: '**PeerTube >= 6.2** Approve a comment that requires a review',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), commentId: IdSchema }),
  )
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

export const deleteApiV1VideosIdWebVideos = os
  .route({
    method: 'DELETE',
    path: '/api/v1/videos/{id}/web-videos',
    tags: ['Video Files'],
    summary: 'Delete video Web Video files',
    description: '**PeerTube >= 6.0**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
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
      transcodingType: type("'hls' | 'web-video'"),
      'forceTranscoding?': type('boolean').describe(
        'If the video is stuck in transcoding state, do it anyway',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/search/videos',
    tags: ['Search', 'Video'],
    summary: 'Search videos',
    successDescription: 'successful operation',
  })
  .input(
    type({
      search: type('string'),
      'uuids?': type('unknown'),
      'searchTarget?': type("'local' | 'search-index'"),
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
      'skipCount?': type("'true' | 'false'"),
      'sort?': type(
        "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
      ).describe(
        'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
      ),
      'nsfw?': type("'true' | 'false'"),
      'nsfwFlagsIncluded?': NSFWFlagSchema,
      'nsfwFlagsExcluded?': NSFWFlagSchema,
      'aiUsageOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          VideoAIUsageSetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAIUsageSetSchema).array(),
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
      'includeScheduledLive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'isLocal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 4 | 8 | 16 | 32'),
      'hasHLSFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hasWebVideoFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'host?': type('string'),
      'autoTagOneOf?': type('unknown').pipe((data, ctx) => {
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
      'stateOneOf?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'privacyOneOf?': VideoPrivacySetSchema,
      'excludeAlreadyWatched?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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

export const getApiV1SearchVideoChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/search/video-channels',
    tags: ['Search', 'Video Channels'],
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
      'host?': type('string'),
      'handles?': type('unknown'),
    }),
  )
  .output(VideoChannelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchVideoPlaylists = os
  .route({
    method: 'GET',
    path: '/api/v1/search/video-playlists',
    tags: ['Search', 'Video Playlists'],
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
      'host?': type('string'),
      'uuids?': type('unknown'),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BlocklistStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/blocklist/status',
    tags: ['Account Blocklist', 'Server Blocklist'],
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

export const getApiV1UsersMeBlocklistAccounts = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/blocklist/accounts',
    tags: ['Account Blocklist'],
    summary: 'List accounts blocked by my account',
    description: 'Get the list of accounts that the authenticated user has blocked',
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
      'search?': type('string'),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(AccountBlockSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeBlocklistAccounts = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/blocklist/accounts',
    tags: ['Account Blocklist'],
    summary: 'Block an account by my account',
    description: "Add an account to the authenticated user's blocklist",
    successStatus: 204,
    successDescription: 'successful operation - account blocked',
  })
  .input(
    type({ accountName: type('string').describe('Account name to block (format: name@host)') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersMeBlocklistAccountsAccountName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/blocklist/accounts/{accountName}',
    tags: ['Account Blocklist'],
    summary: 'Unblock an account by my account',
    description: "Remove an account from the authenticated user's blocklist",
    successStatus: 204,
    successDescription: 'successful operation - account unblocked',
  })
  .input(type({ accountName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMeBlocklistServers = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/blocklist/servers',
    tags: ['Account Blocklist'],
    summary: 'List servers blocked by my account',
    description: 'Get the list of servers that the authenticated user has blocked',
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
      'search?': type('string'),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(ServerBlockSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersMeBlocklistServers = os
  .route({
    method: 'POST',
    path: '/api/v1/users/me/blocklist/servers',
    tags: ['Account Blocklist'],
    summary: 'Block a server by my account',
    description: "Add a server to the authenticated user's blocklist",
    successStatus: 204,
    successDescription: 'successful operation - server blocked',
  })
  .input(type({ host: type('string').describe('Server host to block') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersMeBlocklistServersHost = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/blocklist/servers/{host}',
    tags: ['Account Blocklist'],
    summary: 'Unblock a server by my account',
    description: "Remove a server from the authenticated user's blocklist",
    successStatus: 204,
    successDescription: 'successful operation - server unblocked',
  })
  .input(type({ host: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerBlocklistAccounts = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/accounts',
    tags: ['Server Blocklist'],
    summary: 'List blocked accounts by server',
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
      'subscriptionName?': type('string'),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(AccountBlockSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerBlocklistAccounts = os
  .route({
    method: 'POST',
    path: '/api/v1/server/blocklist/accounts',
    tags: ['Server Blocklist'],
    summary: 'Block an account by server',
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
    tags: ['Server Blocklist'],
    summary: 'Unblock an account by server',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(type({ accountName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerBlocklistServers = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/servers',
    tags: ['Server Blocklist'],
    summary: 'List blocked servers by server',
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
      'subscriptionName?': type('string'),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(ServerBlockSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerBlocklistServers = os
  .route({
    method: 'POST',
    path: '/api/v1/server/blocklist/servers',
    tags: ['Server Blocklist'],
    summary: 'Block a server by server',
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
    tags: ['Server Blocklist'],
    summary: 'Unblock a server by server',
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

export const getApiV1ServerBlocklistSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/subscriptions',
    tags: ['Server Blocklist'],
    summary: 'List server blocklist subscriptions',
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
      'search?': type('string'),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(BlocklistSubscriptionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerBlocklistSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/server/blocklist/subscriptions',
    tags: ['Server Blocklist'],
    summary: 'Add a server blocklist subscription',
    successDescription: 'successful operation',
  })
  .input(type({ url: 'string.url' }))
  .output(BlocklistSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ServerBlocklistSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/server/blocklist/subscriptions/{id}',
    tags: ['Server Blocklist'],
    summary: 'Delete a server blocklist subscription',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerBlocklistPublicLog = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/public-log',
    tags: ['Server Blocklist'],
    summary: 'List publicly shared server blocklist log entries',
    successDescription: 'successful operation',
  })
  .input(
    type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(AutoMuteListSchema)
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

export const postApiV1ServerContact = os
  .route({
    method: 'POST',
    path: '/api/v1/server/contact',
    tags: ['Contact'],
    summary: 'Contact the instance administrators',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      fromName: type('string').describe('Display name of the sender'),
      fromEmail: type('string.email').describe('Email address of the sender'),
      'subject?': type('string').describe('Subject of the message'),
      body: type('string').describe('Message body'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ServerDebug = os
  .route({
    method: 'GET',
    path: '/api/v1/server/debug',
    tags: ['Debug'],
    summary: 'Get debug information',
    description: 'Retrieve internal debug information for administrators.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'ip?': 'string',
      'activityPubMessagesWaiting?': 'number.integer',
      'secondariesUp?': type('number.integer').describe(
        'Number of secondary processes that recently sent a heartbeat',
      ),
      'processes?': type(
        type({
          'id?': 'string',
          'role?': "'primary' | 'secondary'",
          'hostname?': 'string',
          'pid?': 'number.integer',
          'version?': 'string',
          'startedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the process started to serve requests'),
          'lastSeenAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
        .array()
        .describe('Processes of the platform that recently sent a heartbeat, the primary first'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerDebugRunCommand = os
  .route({
    method: 'POST',
    path: '/api/v1/server/debug/run-command',
    tags: ['Debug'],
    summary: 'Run a debug command',
    description: 'Run an internal debug command as an administrator.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type(
      type({
        command:
          "'remove-dandling-resumable-uploads' | 'remove-expired-user-exports' | 'process-video-stats-buffer' | 'process-video-viewers' | 'process-update-videos-scheduler' | 'process-video-channel-sync-latest' | 'process-remove-old-stats' | 'process-video-files-lifecycle'",
      }),
    ).or(type({ command: "'test-emails'", email: 'string.email' })),
  )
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

export const getApiV1ServerAuditLogs = os
  .route({
    method: 'GET',
    path: '/api/v1/server/audit-logs',
    tags: ['Logs'],
    summary: 'Get instance audit logs',
    description:
      'User, administration and moderation actions recorded by all the PeerTube processes of the instance.\n\nBy default (`format=array`), returns an array of at most the 10,000 most recent entries of the requested date range, oldest first.\n`startDate` is then required and pagination parameters are ignored.\n\nWith `format=list`, returns a paginated list.\n',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'format?': type("'array' | 'list'"),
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
      'sort?': type("'-createdAt' | 'createdAt'"),
      'search?': type('string'),
      'entityType?': AuditLogEntityTypeSchema,
      'entityId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'action?': AuditLogActionSchema,
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(
    type(type(AuditLogSchema).array().describe('Default `array` format')).or(
      type({ 'total?': 'number.integer', 'data?': type(AuditLogSchema).array() }).describe(
        '`list` format',
      ),
    ),
  )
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
    type(type({ npmName: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' })).or(
      type({ path: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' }),
    ),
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
    type(type({ npmName: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' })).or(
      type({ path: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' }),
    ),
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

export const postApiV1RunnersRegistrationTokensGenerate = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/registration-tokens/generate',
    tags: ['Runner Registration Token'],
    summary: 'Generate registration token',
    description: 'Generate a new runner registration token',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RunnersRegistrationTokensRegistrationTokenId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/runners/registration-tokens/{registrationTokenId}',
    tags: ['Runner Registration Token'],
    summary: 'Remove registration token',
    description:
      'Remove a registration token. Runners that used this token for their registration are automatically removed.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      registrationTokenId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RunnersRegistrationTokens = os
  .route({
    method: 'GET',
    path: '/api/v1/runners/registration-tokens',
    tags: ['Runner Registration Token'],
    summary: 'List registration tokens',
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
      'sort?': type("'createdAt'"),
    }),
  )
  .output(
    type({ 'total?': 'number.integer', 'data?': type(RunnerRegistrationTokenSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersRegister = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/register',
    tags: ['Runners'],
    summary: 'Register a new runner',
    description: 'API used by PeerTube runners',
    successDescription: 'successful operation',
  })
  .input(
    type({
      registrationToken: 'string',
      name: 'string',
      'description?': 'string',
      'version?': RunnerVersionSchema,
    }),
  )
  .output(type({ 'id?': type('number.integer').describe('Runner id'), 'runnerToken?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersUnregister = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/unregister',
    tags: ['Runners'],
    summary: 'Unregister a runner',
    description: 'API used by PeerTube runners',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ runnerToken: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RunnersRunnerId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/runners/{runnerId}',
    tags: ['Runners'],
    summary: 'Delete a runner',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      runnerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      runnerToken: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Runners = os
  .route({
    method: 'GET',
    path: '/api/v1/runners',
    tags: ['Runners'],
    summary: 'List runners',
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
      'sort?': type("'createdAt'"),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(RunnerSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsRequest = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/request',
    tags: ['Runner Jobs'],
    summary: 'Request a new job',
    description: 'API used by PeerTube runners',
    successDescription: 'successful operation',
  })
  .input(
    type({
      runnerToken: 'string',
      'jobTypes?': type('string[]').describe('Filter jobs depending on their types'),
      'version?': RunnerVersionSchema,
    }),
  )
  .output(
    type({
      'availableJobs?': type(
        type({
          'uuid?': UUIDv4Schema,
          'type?': RunnerJobTypeSchema,
          'payload?': RunnerJobPayloadSchema,
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/accept',
    tags: ['Runner Jobs'],
    summary: 'Accept job',
    description: 'API used by PeerTube runners',
    successDescription: 'successful operation',
  })
  .input(type({ jobUUID: UUIDv4Schema, runnerToken: type('string') }))
  .output(type({ 'job?': type(RunnerJobSchema).and(type({ 'jobToken?': 'string' })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDAbort = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/abort',
    tags: ['Runner Jobs'],
    summary: 'Abort job',
    description: 'API used by PeerTube runners',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      runnerToken: type('string'),
      jobToken: type('string'),
      reason: type('string').describe('Why the runner aborts this job'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/update',
    tags: ['Runner Jobs'],
    summary: 'Update job',
    description: 'API used by PeerTube runners',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      runnerToken: type('string'),
      jobToken: type('string'),
      'progress?': type('number.integer').describe('Update job progression percentage (optional)'),
      'payload?': type({
        'type?': "'add-chunk' | 'remove-chunk'",
        'masterPlaylistFile?': 'File',
        'resolutionPlaylistFile?': 'File',
        'resolutionPlaylistFilename?': 'string',
        'videoChunkFile?': 'File',
        'videoChunkFilename?': 'string',
      }).describe('Provide live transcoding chunks update'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDError = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/error',
    tags: ['Runner Jobs'],
    summary: 'Post job error',
    description: 'API used by PeerTube runners',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      runnerToken: type('string'),
      jobToken: type('string'),
      message: type('string').describe('Why the runner failed to process this job'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDSuccess = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/success',
    tags: ['Runner Jobs'],
    summary: 'Post job success',
    description: 'API used by PeerTube runners',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      runnerToken: type('string'),
      jobToken: type('string'),
      payload: type(
        type(
          type(type({ 'videoFile?': 'File' })).or(
            type({ 'videoFile?': 'File', 'resolutionPlaylistFile?': 'File' }),
          ),
        ).or(type({ 'videoFile?': 'File' })),
      ).or(type({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/max-quality/audio',
    tags: ['Runner Jobs'],
    summary: 'Download the max-quality audio file for a job video',
    description: 'API used by PeerTube runners.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      runnerToken: type('string'),
      jobToken: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/max-quality',
    tags: ['Runner Jobs'],
    summary: 'Download the max-quality video file for a job video',
    description: 'API used by PeerTube runners.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      runnerToken: type('string'),
      jobToken: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/thumbnails/max-quality',
    tags: ['Runner Jobs'],
    summary: 'Download the max-quality thumbnail for a job video',
    description: 'API used by PeerTube runners.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      runnerToken: type('string'),
      jobToken: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/previews/max-quality',
    tags: ['Runner Jobs'],
    summary: 'Download the max-quality preview for a job video',
    description: 'API used by PeerTube runners.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      runnerToken: type('string'),
      jobToken: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/files/videos/{videoIdOrUUID}/studio/task-files/{filename}',
    tags: ['Runner Jobs'],
    summary: 'Download a video studio task file for a job video',
    description: 'API used by PeerTube runners.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
      filename: type('string'),
      runnerToken: type('string'),
      jobToken: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RunnersJobsJobUUIDCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/runners/jobs/{jobUUID}/cancel',
    tags: ['Runner Jobs'],
    summary: 'Cancel a job',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ jobUUID: UUIDv4Schema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RunnersJobsJobUUID = os
  .route({
    method: 'DELETE',
    path: '/api/v1/runners/jobs/{jobUUID}',
    tags: ['Runner Jobs'],
    summary: 'Delete a job',
    description:
      'The endpoint will first cancel the job if needed, and then remove it from the database. Children jobs will also be removed',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ jobUUID: UUIDv4Schema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RunnersJobs = os
  .route({
    method: 'GET',
    path: '/api/v1/runners/jobs',
    tags: ['Runner Jobs'],
    summary: 'List jobs',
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
      'sort?': type("'updatedAt' | 'createdAt' | 'priority' | 'state' | 'progress'"),
      'search?': type('string'),
      'stateOneOf?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RunnerJobStateSchema).array(),
      ),
      'typeOneOf?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RunnerJobTypeSchema).array(),
      ),
    }),
  )
  .output(type({ 'total?': 'number.integer', 'data?': type(RunnerJobAdminSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutomaticTagsPoliciesAccountsAccountNameComments = os
  .route({
    method: 'GET',
    path: '/api/v1/automatic-tags/policies/accounts/{accountName}/comments',
    tags: ['Automatic Tags'],
    summary: 'Get account auto tag policies on comments',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .input(type({ accountName: type('string') }))
  .output(CommentAutoTagPoliciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AutomaticTagsPoliciesAccountsAccountNameComments = os
  .route({
    method: 'PUT',
    path: '/api/v1/automatic-tags/policies/accounts/{accountName}/comments',
    tags: ['Automatic Tags'],
    summary: 'Update account auto tag policies on comments',
    description: '**PeerTube >= 6.2**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountName: type('string'),
      'review?': type('string[]').describe(
        'Auto tags that automatically set the comment in review state',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutomaticTagsAccountsAccountNameAvailable = os
  .route({
    method: 'GET',
    path: '/api/v1/automatic-tags/accounts/{accountName}/available',
    tags: ['Automatic Tags'],
    summary: 'Get account available auto tags',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .input(type({ accountName: type('string') }))
  .output(AutomaticTagAvailableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutomaticTagsServerAvailable = os
  .route({
    method: 'GET',
    path: '/api/v1/automatic-tags/server/available',
    tags: ['Automatic Tags'],
    summary: 'Get server available auto tags',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .output(AutomaticTagAvailableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutomaticTagsPoliciesServerVideos = os
  .route({
    method: 'GET',
    path: '/api/v1/automatic-tags/policies/server/videos',
    tags: ['Automatic Tags'],
    summary: 'Get server auto tag policies for videos',
    description: '**PeerTube >= 8.3**',
    successDescription: 'successful operation',
  })
  .output(VideoAutoTagPoliciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AutomaticTagsPoliciesServerVideos = os
  .route({
    method: 'PUT',
    path: '/api/v1/automatic-tags/policies/server/videos',
    tags: ['Automatic Tags'],
    summary: 'Update server auto tag policies for videos',
    description: '**PeerTube >= 8.3**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'autoBlock?': type('string[]').describe(
        'Auto tags that will automatically block videos matching these tags',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WatchedWordsAccountsAccountNameLists = os
  .route({
    method: 'GET',
    path: '/api/v1/watched-words/accounts/{accountName}/lists',
    tags: ['Watched Words'],
    summary: 'List account watched words',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .input(type({ accountName: type('string') }))
  .output(type({ 'total?': 'number.integer', 'data?': type(WatchedWordsListsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WatchedWordsAccountsAccountNameLists = os
  .route({
    method: 'POST',
    path: '/api/v1/watched-words/accounts/{accountName}/lists',
    tags: ['Watched Words'],
    summary: 'Add account watched words',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .input(
    type({ accountName: type('string'), 'listName?': type('string'), 'words?': type('string[]') }),
  )
  .output(type({ 'watchedWordsList?': type({ 'id?': 'number.integer' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1WatchedWordsAccountsAccountNameListsListId = os
  .route({
    method: 'PUT',
    path: '/api/v1/watched-words/accounts/{accountName}/lists/{listId}',
    tags: ['Watched Words'],
    summary: 'Update account watched words',
    description: '**PeerTube >= 6.2**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountName: type('string'),
      listId: type('string'),
      'listName?': type('string'),
      'words?': type('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WatchedWordsAccountsAccountNameListsListId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/watched-words/accounts/{accountName}/lists/{listId}',
    tags: ['Watched Words'],
    summary: 'Delete account watched words',
    description: '**PeerTube >= 6.2**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ accountName: type('string'), listId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WatchedWordsServerLists = os
  .route({
    method: 'GET',
    path: '/api/v1/watched-words/server/lists',
    tags: ['Watched Words'],
    summary: 'List server watched words',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .output(type({ 'total?': 'number.integer', 'data?': type(WatchedWordsListsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WatchedWordsServerLists = os
  .route({
    method: 'POST',
    path: '/api/v1/watched-words/server/lists',
    tags: ['Watched Words'],
    summary: 'Add server watched words',
    description: '**PeerTube >= 6.2**',
    successDescription: 'successful operation',
  })
  .input(type({ 'listName?': 'string', 'words?': 'string[]' }))
  .output(type({ 'watchedWordsList?': type({ 'id?': 'number.integer' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1WatchedWordsServerListsListId = os
  .route({
    method: 'PUT',
    path: '/api/v1/watched-words/server/lists/{listId}',
    tags: ['Watched Words'],
    summary: 'Update server watched words',
    description: '**PeerTube >= 6.2**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ listId: type('string'), 'listName?': type('string'), 'words?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WatchedWordsServerListsListId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/watched-words/server/lists/{listId}',
    tags: ['Watched Words'],
    summary: 'Delete server watched words',
    description: '**PeerTube >= 6.2**',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ listId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WatchedWordsAccountsAccountNameSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/watched-words/accounts/{accountName}/subscriptions',
    tags: ['Watched Words'],
    summary: 'List account watched words subscriptions',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountName: type('string'),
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
    }),
  )
  .output(
    type({ 'total?': 'number.integer', 'data?': type(WatchedWordsSubscriptionSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WatchedWordsAccountsAccountNameSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/watched-words/accounts/{accountName}/subscriptions',
    tags: ['Watched Words'],
    summary: 'Add account watched words subscription',
    successDescription: 'successful operation',
  })
  .input(type({ accountName: type('string'), url: type('string.url') }))
  .output(WatchedWordsSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/watched-words/accounts/{accountName}/subscriptions/{id}',
    tags: ['Watched Words'],
    summary: 'Delete account watched words subscription',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountName: type('string'),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WatchedWordsServerSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/watched-words/server/subscriptions',
    tags: ['Watched Words'],
    summary: 'List server watched words subscriptions',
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
      'search?': type('string'),
    }),
  )
  .output(
    type({ 'total?': 'number.integer', 'data?': type(WatchedWordsSubscriptionSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WatchedWordsServerSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/watched-words/server/subscriptions',
    tags: ['Watched Words'],
    summary: 'Add server watched words subscription',
    successDescription: 'successful operation',
  })
  .input(type({ url: 'string.url' }))
  .output(WatchedWordsSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WatchedWordsServerSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/watched-words/server/subscriptions/{id}',
    tags: ['Watched Words'],
    summary: 'Delete server watched words subscription',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientConfigUpdateLanguage = os
  .route({
    method: 'POST',
    path: '/api/v1/client-config/update-language',
    tags: ['Client Config'],
    summary: 'Update client language',
    description:
      'Set a cookie so that the next time the client refreshes the HTML of the web interface, PeerTube uses the selected language.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ language: type('string | null').describe('Language code to set') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientConfigUpdateInterfaceLanguage = os
  .route({
    method: 'POST',
    path: '/api/v1/client-config/update-interface-language',
    tags: ['Client Config'],
    summary: 'Update client language',
    description:
      'Set a cookie so that the next time the client refreshes the HTML of the web interface, PeerTube uses the selected language.',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(
    type({
      language: type('string | null').describe(
        'Language code to set, or `null` to clear the preference',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VideoChannelsChannelHandleCollaborators = os
  .route({
    method: 'GET',
    path: '/api/v1/video-channels/{channelHandle}/collaborators',
    tags: ['Video Channels'],
    summary: 'List channel collaborators',
    description: '**PeerTube >= 8.0**',
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string') }))
  .output(
    type({ 'total?': 'number.integer', 'data?': type(VideoChannelCollaboratorSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleCollaboratorsInvite = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/collaborators/invite',
    tags: ['Video Channels'],
    summary: 'Invite a collaborator',
    description:
      '**PeerTube >= 8.0**  Invite a local user to collaborate on the specified video channel.',
    successDescription: 'Collaborator invited',
  })
  .input(
    type({
      channelHandle: type('string'),
      'accountHandle?': type('string').describe('Local user username to invite'),
    }),
  )
  .output(type({ 'collaborator?': VideoChannelCollaboratorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}/accept',
    tags: ['Video Channels'],
    summary: 'Accept a collaboration invitation',
    description: '**PeerTube >= 8.0**',
    successStatus: 204,
    successDescription: 'Collaboration accepted',
  })
  .input(type({ channelHandle: type('string'), collaboratorId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject = os
  .route({
    method: 'POST',
    path: '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}/reject',
    tags: ['Video Channels'],
    summary: 'Reject a collaboration invitation',
    description: '**PeerTube >= 8.0**',
    successStatus: 204,
    successDescription: 'Collaboration rejected',
  })
  .input(type({ channelHandle: type('string'), collaboratorId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/video-channels/{channelHandle}/collaborators/{collaboratorId}',
    tags: ['Video Channels'],
    summary: 'Remove a channel collaborator',
    description:
      '**PeerTube >= 8.0** Only the channel owner or the collaborator themselves can remove a collaborator from a channel',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ channelHandle: type('string'), collaboratorId: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
