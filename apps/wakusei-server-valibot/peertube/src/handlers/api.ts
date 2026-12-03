import { os } from '@orpc/server'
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
  .input(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['chocobozzz | chocobozzz@example.org'] })),
    }),
  )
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
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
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
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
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
      includeScheduledLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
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
      ),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      host: v.optional(v.string()),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      stateOneOf: v.optional(
        v.union([
          v.unknown(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.unknown()),
          ),
        ]),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      excludeAlreadyWatched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(FollowSchema),
      }),
    ),
  )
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
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(AccountSchema),
      }),
    ),
  )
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
  .input(
    v.object({ logoType: v.picklist(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
  )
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
  .input(
    v.object({ logoType: v.picklist(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
  )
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
      jobType: v.optional(JobTypeSchema),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.pipe(v.array(JobSchema), v.maxLength(100)),
      }),
    ),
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
  .input(v.object({ jobType: JobTypeSchema, jobId: v.string() }))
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(FollowSchema),
      }),
    ),
  )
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
  .input(v.object({ handle: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ handle: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ handle: v.pipe(v.string(), v.email()) }))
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(FollowSchema),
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
      role: v.optional(UserRoleSchema),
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
  .input(v.object({ id: IdSchema }))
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
  .input(v.object({ id: IdSchema }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(TokenSessionSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersIdTokenSessionsTokenSessionIdRevoke = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{id}/token-sessions/{tokenSessionId}/revoke',
    tags: ['Session'],
    summary: 'Revoke a token session',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: IdSchema, tokenSessionId: IdSchema }))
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

export const postApiV1UsersRegistrationsAskSendVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users/registrations/ask-send-verify-email',
    tags: ['Register'],
    summary: 'Resend verification link to registration request email',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(v.object({ email: v.pipe(v.string(), v.description('Registration email')) }))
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
      verificationString: v.pipe(v.string(), v.url()),
      isPendingEmail: v.optional(v.boolean()),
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
  .input(v.object({ email: v.pipe(v.string(), v.description('User email')) }))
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
  .input(
    v.object({
      id: IdSchema,
      verificationString: v.pipe(v.string(), v.url()),
      password: v.string(),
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
      requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
      otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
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
        v.pipe(
          v.string(),
          v.description(
            'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
          ),
        ),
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
  .input(v.object({ userId: IdSchema, upload_id: v.string() }))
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
  .input(v.object({ userId: IdSchema, upload_id: v.string() }))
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
  .input(v.object({ userId: IdSchema, id: IdSchema }))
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
    v.object({
      search: v.optional(v.string()),
      searchAccount: v.optional(v.string()),
      searchVideo: v.optional(v.string()),
      videoId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      videoChannelId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      isHeldForReview: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeCollaborations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(VideoCommentForOwnerOrAdminSchema),
      }),
    ),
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
      includeCollaborations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      videoId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      stateOneOf: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.unknown()),
        ),
      ),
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

export const getApiV1UsersMeVideosVideoIdOrUUIDRating = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me/videos/{videoIdOrUUID}/rating',
    tags: ['My User', 'Video Rates'],
    summary: 'Get rate of my user for a video',
    successDescription: 'successful operation',
  })
  .input(v.object({ videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({
      channelNameOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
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
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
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
      includeScheduledLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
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
      ),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      host: v.optional(v.string()),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      stateOneOf: v.optional(
        v.union([
          v.unknown(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.unknown()),
          ),
        ]),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      excludeAlreadyWatched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      includeCollaborations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      sort: v.optional(v.picklist(['-id', '-createdAt', '-channelUpdatedAt'])),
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
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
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
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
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
      includeScheduledLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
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
      ),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      host: v.optional(v.string()),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      stateOneOf: v.optional(
        v.union([
          v.unknown(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.unknown()),
          ),
        ]),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      excludeAlreadyWatched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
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
    successStatus: 204,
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
      typeOneOf: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(NotificationTypeSchema),
        ),
      ),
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
  .input(v.object({ feature: NewFeatureInfoTypeSchema }))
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

export const deleteApiV1UsersMeHistoryVideosVideoIdOrUUID = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/me/history/videos/{videoIdOrUUID}',
    tags: ['My History'],
    summary: 'Delete history element',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(v.object({ videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) })))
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
  .output(
    v.partial(
      v.object({
        state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
      }),
    ),
  )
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
      stateOneOf: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserRegistrationStateSchema),
        ),
      ),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      channelId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Target channel id owned by the authenticated user'),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      state: v.optional(ChangeOwnershipStateSchema),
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
    v.object({
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      username: v.string(),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      state: v.optional(ChangeOwnershipStateSchema),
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
  .input(
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      username: v.string(),
    }),
  )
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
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
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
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
      includeScheduledLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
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
      ),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      host: v.optional(v.string()),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      stateOneOf: v.optional(
        v.union([
          v.unknown(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.unknown()),
          ),
        ]),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      excludeAlreadyWatched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      scope: v.optional(VideoRecommendationScopeSetSchema),
      videoId: v.optional(v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema])),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      excludeVideoIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IdSchema),
          v.maxLength(50),
        ),
      ),
      nsfw: v.optional(v.picklist(['true', 'false'])),
      nsfwFlagsIncluded: v.optional(NSFWFlagSchema),
      nsfwFlagsExcluded: v.optional(NSFWFlagSchema),
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
          ),
        ]),
      ),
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

export const getApiV1VideosLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/languages',
    tags: ['Video'],
    summary: 'List available video languages',
    successDescription: 'successful operation',
  })
  .input(v.object({ scope: v.optional(v.literal('subtitle')) }))
  .output(v.array(v.string()))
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

export const getApiV1VideosIdStatsUserAgent = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/stats/user-agent',
    tags: ['Video Stats'],
    summary: 'Get user agent stats of a video',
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
  .input(v.object({ id: IdSchema }))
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
  .input(v.object({ id: IdSchema }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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

export const getApiV1VideosIdSource = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/source',
    tags: ['Video'],
    summary: 'Get video source file metadata',
    description: 'Get metadata and download link of original video file',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: v.string() }),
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
    v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: v.string() }),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(AbuseSchema),
      }),
    ),
  )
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(AbuseSchema),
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
    description:
      'You cannot report a video that you own or on which you are a collaborator (video channel editor).\n',
    successDescription: 'successful operation',
  })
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
      state: v.optional(AbuseStateSetSchema),
      moderationComment: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3000)),
          v.description('Update the report comment visible only to the moderation team'),
        ),
      ),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(AbuseMessageSchema),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      reason: v.optional(v.pipe(v.string(), v.description('Reason for the block (public)'))),
      unfederate: v.optional(v.pipe(v.boolean(), v.description('Whether to unfederate the video'))),
      internalNote: v.optional(
        v.pipe(v.string(), v.description('Internal note for moderators/admins')),
      ),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(VideoBlacklistSchema),
      }),
    ),
  )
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
  .output(v.partial(v.object({ storyboards: v.array(StoryboardSchema) })))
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(VideoCaptionSchema),
      }),
    ),
  )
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      forceTranscription: v.optional(v.optional(v.boolean(), false)),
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

export const getApiV1VideosIdChapters = os
  .route({
    method: 'GET',
    path: '/api/v1/videos/{id}/chapters',
    tags: ['Video Chapters'],
    summary: 'Get chapters of a video',
    description: '**PeerTube >= 6.0**',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      password: v.optional(v.string()),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      passwords: v.optional(AddVideoPasswordsSchema),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), passwordId: IdSchema }))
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
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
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
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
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
      includeScheduledLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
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
      ),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      host: v.optional(v.string()),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      stateOneOf: v.optional(
        v.union([
          v.unknown(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.unknown()),
          ),
        ]),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      excludeAlreadyWatched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(VideoPlaylistSchema),
      }),
    ),
  )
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(FollowSchema),
      }),
    ),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(VideoPlaylistSchema),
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
          v.object({ id: IdSchema, uuid: UUIDv4Schema, shortUUID: v.unknown() }),
        ),
      }),
    ),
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
    summary: 'Reorder playlist elements',
    successStatus: 204,
    successDescription: 'successful operation',
  })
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
              startTimestamp: v.nullable(v.pipe(v.number(), v.integer())),
              stopTimestamp: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
        ),
      }),
    ),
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
      includeCollaborations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      channelNameOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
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
      statsDays: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [30, 90, 365, 0] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(30), v.literal(90), v.literal(365), v.literal(0)]),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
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
      search: v.optional(v.string()),
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
      includeCollaborations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      includeCollaborations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    description:
      'Since PeerTube 8.3 the returned tree is truncated: only the first replies of each comment are included, and only down to `maxDepth` nesting levels. Use `GET /api/v1/videos/{id}/comments/{commentId}/replies` to fetch the replies that are missing, comparing `children` and `totalChildren` of each node of the tree.\n',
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
      maxDepth: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      repliesPerLevel: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
    v.object({
      id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      commentId: IdSchema,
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
      sort: v.optional(v.optional(v.picklist(['createdAt', '-createdAt']), 'createdAt')),
      maxDepth: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      repliesPerLevel: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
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
    v.object({
      search: v.optional(v.string()),
      searchAccount: v.optional(v.string()),
      searchVideo: v.optional(v.string()),
      videoId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      videoChannelId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      isLocal: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      onLocalVideo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeMuted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(VideoCommentForOwnerOrAdminSchema),
      }),
    ),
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }))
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
  .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      transcodingType: v.picklist(['hls', 'web-video']),
      forceTranscoding: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If the video is stuck in transcoding state, do it anyway'),
        ),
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
    v.object({
      search: v.string(),
      uuids: v.optional(v.any()),
      searchTarget: v.optional(v.picklist(['local', 'search-index'])),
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
      skipCount: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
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
      aiUsageOneOf: v.optional(
        v.union([
          VideoAIUsageSetSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VideoAIUsageSetSchema),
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
      includeScheduledLive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
          v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 8, 16, 32] }),
          v.transform((input) => Number(input)),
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
      ),
      hasHLSFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hasWebVideoFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      host: v.optional(v.string()),
      autoTagOneOf: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      stateOneOf: v.optional(
        v.union([
          v.unknown(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.unknown()),
          ),
        ]),
      ),
      privacyOneOf: v.optional(VideoPrivacySetSchema),
      excludeAlreadyWatched: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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

export const getApiV1SearchVideoChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/search/video-channels',
    tags: ['Search', 'Video Channels'],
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
      host: v.optional(v.string()),
      handles: v.optional(v.any()),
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
    v.object({
      accountName: v.pipe(
        v.string(),
        v.description('Account name to block (format: name@host)'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    }),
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
  .input(
    v.object({ accountName: v.pipe(v.string(), v.metadata({ examples: ['user@example.com'] })) }),
  )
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
  .input(
    v.object({
      host: v.pipe(
        v.string(),
        v.description('Server host to block'),
        v.metadata({ examples: ['example.com'] }),
      ),
    }),
  )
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
  .input(v.object({ host: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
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
    tags: ['Server Blocklist'],
    summary: 'Unblock an account by server',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(v.object({ accountName: v.string() }))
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
    tags: ['Server Blocklist'],
    summary: 'Unblock a server by server',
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

export const getApiV1ServerBlocklistSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/server/blocklist/subscriptions',
    tags: ['Server Blocklist'],
    summary: 'List server blocklist subscriptions',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ServerBlocklistSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/server/blocklist/subscriptions',
    tags: ['Server Blocklist'],
    summary: 'Add a server blocklist subscription',
    successDescription: 'successful operation',
  })
  .input(v.object({ url: v.pipe(v.string(), v.url()) }))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .output(v.array(v.string()))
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
    v.object({
      format: v.optional(v.optional(v.picklist(['array', 'list']), 'array')),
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
      sort: v.optional(v.picklist(['-createdAt', 'createdAt'])),
      search: v.optional(v.string()),
      entityType: v.optional(AuditLogEntityTypeSchema),
      entityId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
        currentPassword: v.optional(CurrentPasswordSchema),
      }),
      v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
    ]),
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
        currentPassword: v.optional(CurrentPasswordSchema),
      }),
      v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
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
    v.object({
      registrationTokenId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .input(v.object({ runnerToken: v.string() }))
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
    v.object({
      runnerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      runnerToken: v.string(),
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
  .input(v.object({ jobUUID: UUIDv4Schema, runnerToken: v.string() }))
  .output(
    v.partial(
      v.object({
        job: v.intersect([RunnerJobSchema, v.partial(v.object({ jobToken: v.string() }))]),
      }),
    ),
  )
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
    v.object({
      jobUUID: UUIDv4Schema,
      runnerToken: v.string(),
      jobToken: v.string(),
      reason: v.pipe(v.string(), v.description('Why the runner aborts this job')),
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
    v.object({
      jobUUID: UUIDv4Schema,
      runnerToken: v.string(),
      jobToken: v.string(),
      message: v.pipe(v.string(), v.description('Why the runner failed to process this job')),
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
    v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      runnerToken: v.string(),
      jobToken: v.string(),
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
    v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      runnerToken: v.string(),
      jobToken: v.string(),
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
    v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      runnerToken: v.string(),
      jobToken: v.string(),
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
    v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      runnerToken: v.string(),
      jobToken: v.string(),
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
    v.object({
      jobUUID: UUIDv4Schema,
      videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
      filename: v.string(),
      runnerToken: v.string(),
      jobToken: v.string(),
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
  .input(v.object({ jobUUID: UUIDv4Schema }))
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
  .input(v.object({ jobUUID: UUIDv4Schema }))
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
      sort: v.optional(v.picklist(['updatedAt', 'createdAt', 'priority', 'state', 'progress'])),
      search: v.optional(v.string()),
      stateOneOf: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RunnerJobStateSchema),
        ),
      ),
      typeOneOf: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RunnerJobTypeSchema),
        ),
      ),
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
  .input(v.object({ accountName: v.string() }))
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
  .input(v.object({ accountName: v.string() }))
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
    v.partial(
      v.object({
        autoBlock: v.pipe(
          v.array(v.string()),
          v.description('Auto tags that will automatically block videos matching these tags'),
        ),
      }),
    ),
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
  .input(v.object({ accountName: v.string() }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(WatchedWordsListsSchema),
      }),
    ),
  )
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
    v.object({
      accountName: v.string(),
      listName: v.optional(v.string()),
      words: v.optional(v.array(v.string())),
    }),
  )
  .output(
    v.partial(
      v.object({ watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })) }),
    ),
  )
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
    v.object({
      accountName: v.string(),
      listId: v.string(),
      listName: v.optional(v.string()),
      words: v.optional(v.array(v.string())),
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
  .input(v.object({ accountName: v.string(), listId: v.string() }))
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
  .output(
    v.partial(
      v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        data: v.array(WatchedWordsListsSchema),
      }),
    ),
  )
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
  .input(v.partial(v.object({ listName: v.string(), words: v.array(v.string()) })))
  .output(
    v.partial(
      v.object({ watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })) }),
    ),
  )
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
  .input(
    v.object({
      listId: v.string(),
      listName: v.optional(v.string()),
      words: v.optional(v.array(v.string())),
    }),
  )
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
  .input(v.object({ listId: v.string() }))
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
    v.object({
      accountName: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WatchedWordsAccountsAccountNameSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/watched-words/accounts/{accountName}/subscriptions',
    tags: ['Watched Words'],
    summary: 'Add account watched words subscription',
    successDescription: 'successful operation',
  })
  .input(v.object({ accountName: v.string(), url: v.pipe(v.string(), v.url()) }))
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
    v.object({
      accountName: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WatchedWordsServerSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/watched-words/server/subscriptions',
    tags: ['Watched Words'],
    summary: 'Add server watched words subscription',
    successDescription: 'successful operation',
  })
  .input(v.object({ url: v.pipe(v.string(), v.url()) }))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .input(
    v.object({
      language: v.pipe(
        v.nullable(v.string()),
        v.description('Language code to set'),
        v.metadata({ examples: ['en-US'] }),
      ),
    }),
  )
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
    v.object({
      language: v.pipe(
        v.nullable(v.string()),
        v.description('Language code to set, or `null` to clear the preference'),
        v.metadata({ examples: ['en-US'] }),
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
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      accountHandle: v.optional(v.pipe(v.string(), v.description('Local user username to invite'))),
    }),
  )
  .output(v.partial(v.object({ collaborator: VideoChannelCollaboratorSchema })))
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
  .input(
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      collaboratorId: IdSchema,
    }),
  )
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
  .input(
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      collaboratorId: IdSchema,
    }),
  )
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
  .input(
    v.object({
      channelHandle: v.pipe(
        v.string(),
        v.metadata({ examples: ['my_username | my_username@example.com'] }),
      ),
      collaboratorId: IdSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
