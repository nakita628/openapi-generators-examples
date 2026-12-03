import { oc } from '@orpc/contract'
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
  PodcastChaptersSchema,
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
} from './components'

export const contract = {
  getStaticWebVideosFilename: oc
    .route({
      method: 'GET',
      path: '/static/web-videos/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get public Web Video file',
      description: '**PeerTube >= 6.0**',
      successDescription: 'successful operation',
    })
    .input(v.object({ filename: v.string() })),
  getStaticWebVideosPrivateFilename: oc
    .route({
      method: 'GET',
      path: '/static/web-videos/private/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get private Web Video file',
      description: '**PeerTube >= 6.0**',
      successDescription: 'successful operation',
    })
    .input(v.object({ filename: v.string(), videoFileToken: v.optional(v.string()) })),
  getStaticStreamingPlaylistsHlsFilename: oc
    .route({
      method: 'GET',
      path: '/static/streaming-playlists/hls/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get public HLS video file',
      successDescription: 'successful operation',
    })
    .input(v.object({ filename: v.string() })),
  getStaticStreamingPlaylistsHlsPrivateFilename: oc
    .route({
      method: 'GET',
      path: '/static/streaming-playlists/hls/private/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get private HLS video file',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        filename: v.string(),
        videoFileToken: v.optional(v.string()),
        reinjectVideoFileToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getDownloadVideosGenerateVideoIdOrUUID: oc
    .route({
      method: 'GET',
      path: '/download/videos/generate/{videoIdOrUUID}',
      tags: ['Video Download'],
      summary: 'Download video file',
      description:
        'Generate a mp4 container that contains at most 1 video stream and at most 1 audio stream. Mainly used to merge the HLS audio only video file and the HLS video only resolution file.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        videoFileIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        videoFileToken: v.optional(v.string()),
      }),
    ),
  getFeedsVideoCommentsFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/video-comments.{format}',
      tags: ['Video Feeds'],
      summary: 'Comments on videos feeds',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        videoId: v.optional(v.string()),
        accountId: v.optional(v.string()),
        accountName: v.optional(v.string()),
        videoChannelId: v.optional(v.string()),
        videoChannelName: v.optional(v.string()),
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
      }),
    )
    .output(v.object({})),
  getFeedsVideosFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/videos.{format}',
      tags: ['Video Feeds'],
      summary: 'Common videos feeds',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: v.optional(v.string()),
        accountName: v.optional(v.string()),
        videoChannelId: v.optional(v.string()),
        videoChannelName: v.optional(v.string()),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
        privacyOneOf: v.optional(VideoPrivacySetSchema),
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
      }),
    )
    .output(v.object({})),
  getFeedsSubscriptionsFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/subscriptions.{format}',
      tags: ['Video Feeds'],
      summary: 'Videos of subscriptions feeds',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: v.string(),
        token: v.string(),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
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
        privacyOneOf: v.optional(VideoPrivacySetSchema),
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
      }),
    )
    .output(v.object({})),
  getFeedsPodcastVideosXml: oc
    .route({
      method: 'GET',
      path: '/feeds/podcast/videos.xml',
      tags: ['Video Feeds'],
      summary: 'Videos podcast feed',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        videoChannelId: v.optional(v.string()),
        playlistId: v.optional(v.string()),
        enclosurePreference: v.optional(v.picklist(['video-only', 'audio-only'])),
      }),
    ),
  getFeedsPodcastVideoChaptersJson: oc
    .route({
      method: 'GET',
      path: '/feeds/podcast/video-chapters.json',
      tags: ['Video Feeds'],
      summary: 'Video chapters of podcast feeds',
      description:
        '**PeerTube >= 9.0** Chapters of a video in the Podcasting 2.0 JSON format, referenced by the `podcast:chapters` tag of podcast feed items.\nSee https://podcasting2.org/docs/podcast-namespace/tags/chapters\n',
      successDescription: 'successful operation',
    })
    .input(v.object({ videoId: v.string() }))
    .output(PodcastChaptersSchema),
  getApiV1AccountsName: oc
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
    .output(AccountSchema),
  getApiV1AccountsNameVideos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoCategorySetSchema),
            ),
          ]),
        ),
        licenceOneOf: v.optional(
          v.union([
            VideoLicenceSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLicenceSetSchema),
            ),
          ]),
        ),
        languageOneOf: v.optional(
          v.union([
            VideoLanguageSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLanguageSetSchema),
            ),
          ]),
        ),
        tagsOneOf: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stateOneOf: v.optional(
          v.union([
            v.unknown(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    .output(VideoListResponseSchema),
  getApiV1AccountsNameFollowers: oc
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
    ),
  getApiV1Accounts: oc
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
    ),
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
      description:
        'Translatable information is returned in the language of the request, using the `x-peertube-language` header\nor the `Accept-Language` header. If the instance has no translation for this language, the default information is returned.\n',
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
    description:
      'Changing `instance.customizations.javascript` or `instance.customizations.css` requires a [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation): set `currentPassword` at the root of the request body.\n',
    successDescription: 'successful operation',
  }),
  deleteApiV1ConfigCustom: oc.route({
    method: 'DELETE',
    path: '/api/v1/config/custom',
    tags: ['Config'],
    summary: 'Delete instance runtime configuration',
    successDescription: 'successful operation',
  }),
  postApiV1ConfigInstanceBannerPick: oc.route({
    method: 'POST',
    path: '/api/v1/config/instance-banner/pick',
    tags: ['Config'],
    summary: 'Update instance banner',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  deleteApiV1ConfigInstanceBanner: oc.route({
    method: 'DELETE',
    path: '/api/v1/config/instance-banner',
    tags: ['Config'],
    summary: 'Delete instance banner',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  postApiV1ConfigInstanceAvatarPick: oc.route({
    method: 'POST',
    path: '/api/v1/config/instance-avatar/pick',
    tags: ['Config'],
    summary: 'Update instance avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  deleteApiV1ConfigInstanceAvatar: oc.route({
    method: 'DELETE',
    path: '/api/v1/config/instance-avatar',
    tags: ['Config'],
    summary: 'Delete instance avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  postApiV1ConfigInstanceLogoLogoTypePick: oc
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
    ),
  deleteApiV1ConfigInstanceLogoLogoType: oc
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
    ),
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
      v.partial(
        v.object({
          content: v.pipe(
            v.string(),
            v.description('content of the homepage, that will be injected in the client'),
          ),
        }),
      ),
    ),
  postApiV1JobsPause: oc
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
    ),
  postApiV1JobsResume: oc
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
    ),
  getApiV1JobsState: oc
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
    ),
  postApiV1JobsJobTypeJobIdCancel: oc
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
    .input(v.object({ jobType: JobTypeSchema, jobId: v.string() })),
  getApiV1ServerFollowers: oc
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
    ),
  deleteApiV1ServerFollowersHandle: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/followers/{handle}',
      tags: ['Instance Follows'],
      summary: 'Remove or reject a follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ handle: v.pipe(v.string(), v.email()) })),
  postApiV1ServerFollowersHandleReject: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/followers/{handle}/reject',
      tags: ['Instance Follows'],
      summary: 'Reject a pending follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ handle: v.pipe(v.string(), v.email()) })),
  postApiV1ServerFollowersHandleAccept: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/followers/{handle}/accept',
      tags: ['Instance Follows'],
      summary: 'Accept a pending follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ handle: v.pipe(v.string(), v.email()) })),
  getApiV1ServerFollowing: oc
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
    ),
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
    .input(v.object({ hostOrHandle: v.string() })),
  getApiV1Users: oc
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
    .output(v.array(UserSchema)),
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
    .output(v.union([UserSchema, UserWithStatsSchema])),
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
    .input(v.object({ id: IdSchema })),
  postApiV1UsersIdBlock: oc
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
    ),
  postApiV1UsersIdUnblock: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{id}/unblock',
      tags: ['Users'],
      summary: 'Unblock a user',
      description: 'Allow a previously blocked user to login and interact with the instance',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: IdSchema })),
  getApiV1OauthClientsLocal: oc
    .route({
      method: 'GET',
      path: '/api/v1/oauth-clients/local',
      tags: ['Session'],
      summary: 'Login prerequisite',
      description:
        'You need to retrieve a client id and secret before [logging in](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthtoken.html).',
      successDescription: 'successful operation',
    })
    .output(OAuthClientSchema),
  postApiV1UsersToken: oc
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
    ),
  postApiV1UsersRevokeToken: oc.route({
    method: 'POST',
    path: '/api/v1/users/revoke-token',
    tags: ['Session'],
    summary: 'Logout',
    description:
      'Revokes your access token and its associated refresh token, destroying your current session.',
    successDescription: 'successful operation',
  }),
  getApiV1UsersIdTokenSessions: oc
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
    ),
  postApiV1UsersIdTokenSessionsTokenSessionIdRevoke: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{id}/token-sessions/{tokenSessionId}/revoke',
      tags: ['Session'],
      summary: 'Revoke a token session',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: IdSchema, tokenSessionId: IdSchema })),
  postApiV1UsersAskSendVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/ask-send-verify-email',
      tags: ['Users', 'Register'],
      summary: 'Resend user verification link',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ email: v.pipe(v.string(), v.description('User email')) })),
  postApiV1UsersRegistrationsAskSendVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/registrations/ask-send-verify-email',
      tags: ['Register'],
      summary: 'Resend verification link to registration request email',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ email: v.pipe(v.string(), v.description('Registration email')) })),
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
      v.object({
        id: IdSchema,
        verificationString: v.pipe(v.string(), v.url()),
        isPendingEmail: v.optional(v.boolean()),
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
    .input(v.object({ registrationId: IdSchema, verificationString: v.pipe(v.string(), v.url()) })),
  postApiV1UsersAskResetPassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/ask-reset-password',
      tags: ['Users'],
      summary: 'Ask to reset password',
      description: 'An email containing a reset password link',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ email: v.pipe(v.string(), v.description('User email')) })),
  postApiV1UsersIdResetPassword: oc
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
      v.object({
        id: IdSchema,
        currentPassword: v.optional(
          v.pipe(v.string(), v.description('Password of the currently authenticated user')),
        ),
      }),
    )
    .output(v.array(RequestTwoFactorResponseSchema)),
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
      v.object({
        id: IdSchema,
        requestToken: v.pipe(v.string(), v.description('Token to identify the two factor request')),
        otpToken: v.pipe(v.string(), v.description('OTP token generated by the app')),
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
    ),
  postApiV1UsersUserIdImportsImportResumable: oc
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
    ),
  putApiV1UsersUserIdImportsImportResumable: oc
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
    .input(v.object({ userId: IdSchema, upload_id: v.string() })),
  deleteApiV1UsersUserIdImportsImportResumable: oc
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
    .input(v.object({ userId: IdSchema, upload_id: v.string() })),
  getApiV1UsersUserIdImportsLatest: oc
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
    ),
  postApiV1UsersUserIdExportsRequest: oc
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
    ),
  getApiV1UsersUserIdExports: oc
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
    ),
  deleteApiV1UsersUserIdExportsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/{userId}/exports/{id}',
      tags: ['User Exports'],
      summary: 'Delete a user export',
      description: '**PeerTube >= 6.1**',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ userId: IdSchema, id: IdSchema })),
  getApiV1UsersMe: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me',
      tags: ['My User'],
      summary: 'Get my user information',
      successDescription: 'successful operation',
    })
    .output(v.array(UserSchema)),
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
  deleteApiV1UsersMe: oc.route({
    method: 'DELETE',
    path: '/api/v1/users/me',
    tags: ['My User'],
    summary: 'Delete my account',
    description: "Delete the authenticated user's account and all associated data",
    successStatus: 204,
    successDescription: 'successful operation - account deleted',
  }),
  getApiV1UsersMeVideosComments: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
  getApiV1UsersMeVideosImports: oc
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
    .output(VideoImportsListSchema),
  getApiV1UsersMeVideoQuotaUsed: oc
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
    ),
  getApiV1UsersMeVideosVideoIdOrUUIDRating: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me/videos/{videoIdOrUUID}/rating',
      tags: ['My User', 'Video Rates'],
      summary: 'Get rate of my user for a video',
      successDescription: 'successful operation',
    })
    .input(v.object({ videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(GetMeVideoRatingSchema),
  getApiV1UsersMeVideos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoCategorySetSchema),
            ),
          ]),
        ),
        licenceOneOf: v.optional(
          v.union([
            VideoLicenceSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLicenceSetSchema),
            ),
          ]),
        ),
        languageOneOf: v.optional(
          v.union([
            VideoLanguageSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLanguageSetSchema),
            ),
          ]),
        ),
        tagsOneOf: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stateOneOf: v.optional(
          v.union([
            v.unknown(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    .output(VideoListResponseSchema),
  getApiV1UsersMeSubscriptions: oc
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
    .output(VideoChannelListSchema),
  postApiV1UsersMeSubscriptions: oc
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
    ),
  getApiV1UsersMeSubscriptionsExist: oc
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
    .output(v.object({})),
  getApiV1UsersMeSubscriptionsVideos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoCategorySetSchema),
            ),
          ]),
        ),
        licenceOneOf: v.optional(
          v.union([
            VideoLicenceSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLicenceSetSchema),
            ),
          ]),
        ),
        languageOneOf: v.optional(
          v.union([
            VideoLanguageSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLanguageSetSchema),
            ),
          ]),
        ),
        tagsOneOf: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stateOneOf: v.optional(
          v.union([
            v.unknown(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    .output(VideoListResponseSchema),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: oc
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
    .output(VideoChannelSchema),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: oc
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
      v.object({
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('ids of the notifications to mark as read'),
        ),
      }),
    ),
  postApiV1UsersMeNotificationsReadAll: oc.route({
    method: 'POST',
    path: '/api/v1/users/me/notifications/read-all',
    tags: ['My Notifications'],
    summary: 'Mark all my notification as read',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  putApiV1UsersMeNotificationSettings: oc
    .route({
      method: 'PUT',
      path: '/api/v1/users/me/notification-settings',
      tags: ['My Notifications'],
      summary: 'Update my notification settings',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(UserNotificationSettingsSchema),
  postApiV1UsersMeNewFeatureInfoRead: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/me/new-feature-info/read',
      tags: ['My User'],
      summary: 'Mark feature info as read',
      description: '**PeerTube >= v8.0.0',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ feature: NewFeatureInfoTypeSchema })),
  getApiV1UsersMeHistoryVideos: oc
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
    .output(VideoListResponseSchema),
  deleteApiV1UsersMeHistoryVideosVideoIdOrUUID: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/me/history/videos/{videoIdOrUUID}',
      tags: ['My History'],
      summary: 'Delete history element',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ videoIdOrUUID: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  postApiV1UsersMeHistoryVideosRemove: oc.route({
    method: 'POST',
    path: '/api/v1/users/me/history/videos/remove',
    tags: ['My History'],
    summary: 'Clear video history',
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
    .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) }))),
  deleteApiV1UsersMeAvatar: oc.route({
    method: 'DELETE',
    path: '/api/v1/users/me/avatar',
    tags: ['My User'],
    summary: 'Delete my avatar',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  postApiV1UsersRegister: oc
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
    ),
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
    .output(
      v.partial(
        v.object({
          state: v.partial(v.object({ id: UserRegistrationStateSchema, label: v.string() })),
        }),
      ),
    ),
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
    ),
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
    .input(v.object({ registrationId: IdSchema })),
  getApiV1UsersRegistrations: oc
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
    ),
  getApiV1VideosOwnership: oc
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
    ),
  postApiV1VideosOwnershipIdAccept: oc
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
    ),
  postApiV1VideosOwnershipIdRefuse: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/ownership/{id}/refuse',
      tags: ['Ownership Change'],
      summary: 'Refuse ownership change request',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  deleteApiV1VideosOwnershipId: oc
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  getApiV1VideosVideoIdOrUUIDOwnership: oc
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
    ),
  postApiV1VideosVideoIdOrUUIDGiveOwnership: oc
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
    ),
  getApiV1VideoChannelsOwnership: oc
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
    ),
  postApiV1VideoChannelsOwnershipIdAccept: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channels/ownership/{id}/accept',
      tags: ['Ownership Change'],
      summary: 'Accept channel ownership change request',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  postApiV1VideoChannelsOwnershipIdRefuse: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channels/ownership/{id}/refuse',
      tags: ['Ownership Change'],
      summary: 'Refuse channel ownership change request',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  deleteApiV1VideoChannelsOwnershipId: oc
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  getApiV1VideoChannelsChannelHandleOwnership: oc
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
    ),
  postApiV1VideoChannelsChannelHandleGiveOwnership: oc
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
    ),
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoTokenResponseSchema),
  postApiV1VideosIdStudioEdit: oc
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
    .output(VideoUploadResponseSchema),
  postApiV1VideosIdDuplicate: oc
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
    .output(VideoUploadResponseSchema),
  getApiV1Videos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoCategorySetSchema),
            ),
          ]),
        ),
        licenceOneOf: v.optional(
          v.union([
            VideoLicenceSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLicenceSetSchema),
            ),
          ]),
        ),
        languageOneOf: v.optional(
          v.union([
            VideoLanguageSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLanguageSetSchema),
            ),
          ]),
        ),
        tagsOneOf: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stateOneOf: v.optional(
          v.union([
            v.unknown(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    .output(VideoListResponseSchema),
  getApiV1RecommendationsVideos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoAIUsageSetSchema),
            ),
          ]),
        ),
      }),
    )
    .output(VideoListResponseSchema),
  getApiV1VideosCategories: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/categories',
      tags: ['Video'],
      summary: 'List available video categories',
      successDescription: 'successful operation',
    })
    .output(v.array(v.string())),
  getApiV1VideosLicences: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/licences',
      tags: ['Video'],
      summary: 'List available video licences',
      successDescription: 'successful operation',
    })
    .output(v.array(v.string())),
  getApiV1VideosLanguages: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/languages',
      tags: ['Video'],
      summary: 'List available video languages',
      successDescription: 'successful operation',
    })
    .input(v.object({ scope: v.optional(v.literal('subtitle')) }))
    .output(v.array(v.string())),
  getApiV1VideosPrivacies: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/privacies',
      tags: ['Video'],
      summary: 'List available video privacy policies',
      successDescription: 'successful operation',
    })
    .output(v.array(v.string())),
  getApiV1VideosId: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Get a video',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  deleteApiV1VideosId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Delete a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    ),
  getApiV1VideosIdStatsOverall: oc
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
    .output(VideoStatsOverallSchema),
  getApiV1VideosIdStatsUserAgent: oc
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
    .output(VideoStatsUserAgentSchema),
  getApiV1VideosIdStatsRetention: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}/stats/retention',
      tags: ['Video Stats'],
      summary: 'Get retention stats of a video',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    .output(VideoStatsTimeserieSchema),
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
    .input(v.object({ upload_id: v.string() }))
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
    .input(v.object({ upload_id: v.string() })),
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
    .input(v.object({ id: IdSchema })),
  postApiV1VideosImportsIdRetry: oc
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
    .input(v.object({ id: IdSchema })),
  postApiV1VideosIdImportRetry: oc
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    .input(v.object({ id: IdSchema })),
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    ),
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
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(LiveVideoSessionResponseSchema),
  getApiV1VideosIdSource: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}/source',
      tags: ['Video'],
      summary: 'Get video source file metadata',
      description: 'Get metadata and download link of original video file',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoSourceSchema),
  deleteApiV1VideosIdSourceFile: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/source/file',
      tags: ['Video'],
      summary: 'Delete video source file',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  postApiV1VideosIdSourceReplaceResumable: oc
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
    ),
  putApiV1VideosIdSourceReplaceResumable: oc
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
    ),
  deleteApiV1VideosIdSourceReplaceResumable: oc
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
    ),
  getApiV1UsersMeAbuses: oc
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
    ),
  getApiV1Abuses: oc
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
    ),
  postApiV1Abuses: oc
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
    .output(v.partial(v.object({ abuse: v.partial(v.object({ id: IdSchema })) }))),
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
    .input(v.object({ abuseId: IdSchema })),
  getApiV1AbusesAbuseIdMessages: oc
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
    ),
  postApiV1AbusesAbuseIdMessages: oc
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
    .input(v.object({ abuseId: IdSchema, abuseMessageId: IdSchema })),
  postApiV1VideosIdBlacklist: oc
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
        unfederate: v.optional(
          v.pipe(v.boolean(), v.description('Whether to unfederate the video')),
        ),
        internalNote: v.optional(
          v.pipe(v.string(), v.description('Internal note for moderators/admins')),
        ),
      }),
    ),
  putApiV1VideosIdBlacklist: oc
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
    ),
  deleteApiV1VideosIdBlacklist: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/blacklist',
      tags: ['Video Blocks'],
      summary: 'Unblock a video by its id',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  getApiV1VideosBlacklist: oc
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
    ),
  getApiV1VideosIdStoryboards: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}/storyboards',
      tags: ['Video'],
      summary: 'List storyboards of a video',
      description: '**PeerTube >= 6.0**',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(v.partial(v.object({ storyboards: v.array(StoryboardSchema) }))),
  getApiV1VideosIdCaptions: oc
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
    ),
  postApiV1VideosIdCaptionsGenerate: oc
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
    ),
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
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    ),
  getApiV1VideosIdChapters: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}/chapters',
      tags: ['Video Chapters'],
      summary: 'Get chapters of a video',
      description: '**PeerTube >= 6.0**',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(VideoChaptersSchema),
  putApiV1VideosIdChapters: oc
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
    ),
  getApiV1VideosIdEmbedPrivacy: oc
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
    ),
  putApiV1VideosIdEmbedPrivacy: oc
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
    ),
  getApiV1VideosIdEmbedPrivacyAllowed: oc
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
    ),
  getApiV1VideosIdPasswords: oc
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
    .output(VideoPasswordListSchema),
  postApiV1VideosIdPasswords: oc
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
    ),
  putApiV1VideosIdPasswords: oc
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
    ),
  deleteApiV1VideosIdPasswordsPasswordId: oc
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
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), passwordId: IdSchema }),
    ),
  getApiV1VideoChannels: oc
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
    .output(v.partial(v.object({ videoChannel: v.partial(v.object({ id: IdSchema })) }))),
  getApiV1VideoChannelsChannelHandle: oc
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
    .input(
      v.object({
        channelHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['my_username | my_username@example.com'] }),
        ),
      }),
    ),
  deleteApiV1VideoChannelsChannelHandle: oc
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
    ),
  getApiV1VideoChannelsChannelHandleVideos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoCategorySetSchema),
            ),
          ]),
        ),
        licenceOneOf: v.optional(
          v.union([
            VideoLicenceSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLicenceSetSchema),
            ),
          ]),
        ),
        languageOneOf: v.optional(
          v.union([
            VideoLanguageSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLanguageSetSchema),
            ),
          ]),
        ),
        tagsOneOf: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stateOneOf: v.optional(
          v.union([
            v.unknown(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    .output(VideoListResponseSchema),
  getApiV1VideoChannelsChannelHandleActivities: oc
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
    .output(ChannelActivityListResponseSchema),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: oc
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
    ),
  postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder: oc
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
    ),
  getApiV1VideoChannelsChannelHandleFollowers: oc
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
    ),
  postApiV1VideoChannelsChannelHandleAvatarPick: oc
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
    .output(v.partial(v.object({ avatars: v.array(ActorImageSchema) }))),
  deleteApiV1VideoChannelsChannelHandleAvatar: oc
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
    ),
  postApiV1VideoChannelsChannelHandleBannerPick: oc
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
    .output(v.partial(v.object({ banners: v.array(ActorImageSchema) }))),
  deleteApiV1VideoChannelsChannelHandleBanner: oc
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
    ),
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
    .output(v.partial(v.object({ videoChannelSync: VideoChannelSyncSchema }))),
  deleteApiV1VideoChannelSyncsChannelSyncId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-channel-syncs/{channelSyncId}',
      tags: ['Channels Sync'],
      summary: 'Delete a video channel synchronization',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ channelSyncId: IdSchema })),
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
    .input(v.object({ channelSyncId: IdSchema })),
  getApiV1PlayerSettingsVideosId: oc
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
    .output(PlayerVideoSettingsSchema),
  putApiV1PlayerSettingsVideosId: oc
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
    .output(PlayerVideoSettingsSchema),
  getApiV1PlayerSettingsVideoChannelsChannelHandle: oc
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
    .output(PlayerChannelSettingsSchema),
  putApiV1PlayerSettingsVideoChannelsChannelHandle: oc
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
    .output(PlayerChannelSettingsSchema),
  getApiV1VideoPlaylistsPrivacies: oc
    .route({
      method: 'GET',
      path: '/api/v1/video-playlists/privacies',
      tags: ['Video Playlists'],
      summary: 'List available playlist privacy policies',
      successDescription: 'successful operation',
    })
    .output(v.array(v.string())),
  getApiV1VideoPlaylists: oc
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
    ),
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
      v.partial(
        v.object({
          videoPlaylist: v.partial(
            v.object({ id: IdSchema, uuid: UUIDv4Schema, shortUUID: v.unknown() }),
          ),
        }),
      ),
    ),
  getApiV1VideoPlaylistsPlaylistId: oc
    .route({
      method: 'GET',
      path: '/api/v1/video-playlists/{playlistId}',
      tags: ['Video Playlists'],
      summary: 'Get a video playlist',
      successDescription: 'successful operation',
    })
    .input(v.object({ playlistId: IdSchema }))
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
    .input(v.object({ playlistId: IdSchema })),
  deleteApiV1VideoPlaylistsPlaylistId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-playlists/{playlistId}',
      tags: ['Video Playlists'],
      summary: 'Delete a video playlist',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ playlistId: IdSchema })),
  getApiV1VideoPlaylistsPlaylistIdVideos: oc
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
    ),
  postApiV1VideoPlaylistsPlaylistIdVideos: oc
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
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
            }),
          ),
        }),
      ),
    ),
  postApiV1VideoPlaylistsPlaylistIdVideosReorder: oc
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
    .input(v.object({ playlistId: IdSchema, playlistElementId: IdSchema })),
  getApiV1UsersMeVideoPlaylistsVideosExist: oc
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
    ),
  getApiV1AccountsNameVideoPlaylists: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
  getApiV1AccountsNameVideoChannels: oc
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
    .output(VideoChannelListSchema),
  getApiV1AccountsNameVideoChannelSyncs: oc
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
    .output(VideoChannelSyncListSchema),
  getApiV1AccountsNameRatings: oc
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
    .output(v.array(VideoRatingSchema)),
  getApiV1VideosIdCommentThreads: oc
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
    .output(CommentThreadResponseSchema),
  postApiV1VideosIdCommentThreads: oc
    .route({
      method: 'POST',
      path: '/api/v1/videos/{id}/comment-threads',
      tags: ['Video Comments'],
      summary: 'Create a thread',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), text: v.unknown() }))
    .output(CommentThreadPostResponseSchema),
  getApiV1VideosIdCommentThreadsThreadId: oc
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
    .output(VideoCommentThreadTreeSchema),
  getApiV1VideosIdCommentsCommentIdReplies: oc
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
    ),
  getApiV1VideosComments: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
  postApiV1VideosIdCommentsCommentId: oc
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
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }),
    ),
  postApiV1VideosIdCommentsCommentIdApprove: oc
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
      v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }),
    ),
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
      v.object({
        id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        rating: v.picklist(['like', 'dislike']),
      }),
    ),
  deleteApiV1VideosIdHls: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/hls',
      tags: ['Video Files'],
      summary: 'Delete video HLS files',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  deleteApiV1VideosIdWebVideos: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}/web-videos',
      tags: ['Video Files'],
      summary: 'Delete video Web Video files',
      description: '**PeerTube >= 6.0**',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    ),
  getApiV1SearchVideos: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoCategorySetSchema),
            ),
          ]),
        ),
        licenceOneOf: v.optional(
          v.union([
            VideoLicenceSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLicenceSetSchema),
            ),
          ]),
        ),
        languageOneOf: v.optional(
          v.union([
            VideoLanguageSetSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoLanguageSetSchema),
            ),
          ]),
        ),
        tagsOneOf: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stateOneOf: v.optional(
          v.union([
            v.unknown(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    .output(VideoListResponseSchema),
  getApiV1SearchVideoChannels: oc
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
    .output(VideoChannelListSchema),
  getApiV1SearchVideoPlaylists: oc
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
    ),
  getApiV1BlocklistStatus: oc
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
    .output(BlockStatusSchema),
  getApiV1UsersMeBlocklistAccounts: oc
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
    ),
  postApiV1UsersMeBlocklistAccounts: oc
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
    ),
  deleteApiV1UsersMeBlocklistAccountsAccountName: oc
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
    ),
  getApiV1UsersMeBlocklistServers: oc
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
    ),
  postApiV1UsersMeBlocklistServers: oc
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
    ),
  deleteApiV1UsersMeBlocklistServersHost: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/me/blocklist/servers/{host}',
      tags: ['Account Blocklist'],
      summary: 'Unblock a server by my account',
      description: "Remove a server from the authenticated user's blocklist",
      successStatus: 204,
      successDescription: 'successful operation - server unblocked',
    })
    .input(v.object({ host: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) })),
  getApiV1ServerBlocklistAccounts: oc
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
    ),
  postApiV1ServerBlocklistAccounts: oc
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
    ),
  deleteApiV1ServerBlocklistAccountsAccountName: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/blocklist/accounts/{accountName}',
      tags: ['Server Blocklist'],
      summary: 'Unblock an account by server',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(v.object({ accountName: v.string() })),
  getApiV1ServerBlocklistServers: oc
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
    ),
  postApiV1ServerBlocklistServers: oc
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
    ),
  deleteApiV1ServerBlocklistServersHost: oc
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
    ),
  getApiV1ServerBlocklistSubscriptions: oc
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
    ),
  postApiV1ServerBlocklistSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/blocklist/subscriptions',
      tags: ['Server Blocklist'],
      summary: 'Add a server blocklist subscription',
      successDescription: 'successful operation',
    })
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(BlocklistSubscriptionSchema),
  deleteApiV1ServerBlocklistSubscriptionsId: oc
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
    ),
  getApiV1ServerBlocklistPublicLog: oc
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
    .output(AutoMuteListSchema),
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
    ),
  getApiV1ServerRedundancyVideos: oc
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
    .output(v.array(VideoRedundancySchema)),
  postApiV1ServerRedundancyVideos: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/redundancy/videos',
      tags: ['Video Mirroring'],
      summary: 'Mirror a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ videoId: v.unknown() })),
  deleteApiV1ServerRedundancyVideosRedundancyId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/redundancy/videos/{redundancyId}',
      tags: ['Video Mirroring'],
      summary: 'Delete a mirror done on a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ redundancyId: v.string() })),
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
  postApiV1ServerContact: oc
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
    ),
  getApiV1ServerDebug: oc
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
    ),
  postApiV1ServerDebugRunCommand: oc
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
    ),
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
  getApiV1ServerLogs: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/logs',
      tags: ['Logs'],
      summary: 'Get instance logs',
      successDescription: 'successful operation',
    })
    .output(v.array(v.string())),
  getApiV1ServerAuditLogs: oc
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
    ),
  getApiV1Plugins: oc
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
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
          currentPassword: v.optional(CurrentPasswordSchema),
        }),
        v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
      ]),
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
      v.union([
        v.strictObject({
          npmName: v.pipe(v.string(), v.metadata({ examples: ['peertube-plugin-auth-ldap'] })),
          currentPassword: v.optional(CurrentPasswordSchema),
        }),
        v.strictObject({ path: v.string(), currentPassword: v.optional(CurrentPasswordSchema) }),
      ]),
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
      v.object({
        npmName: v.pipe(
          v.string(),
          v.description('name of the plugin/theme in its package.json'),
          v.metadata({ examples: ['peertube-plugin-auth-ldap'] }),
        ),
      }),
    ),
  getApiV1PluginsNpmName: oc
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
    .output(PluginSchema),
  putApiV1PluginsNpmNameSettings: oc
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
    ),
  getApiV1PluginsNpmNamePublicSettings: oc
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
    .output(v.any()),
  getApiV1PluginsNpmNameRegisteredSettings: oc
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
    .output(v.any()),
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
  postApiV1RunnersRegistrationTokensGenerate: oc.route({
    method: 'POST',
    path: '/api/v1/runners/registration-tokens/generate',
    tags: ['Runner Registration Token'],
    summary: 'Generate registration token',
    description: 'Generate a new runner registration token',
    successStatus: 204,
    successDescription: 'successful operation',
  }),
  deleteApiV1RunnersRegistrationTokensRegistrationTokenId: oc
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
    ),
  getApiV1RunnersRegistrationTokens: oc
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
    ),
  postApiV1RunnersRegister: oc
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
    ),
  postApiV1RunnersUnregister: oc
    .route({
      method: 'POST',
      path: '/api/v1/runners/unregister',
      tags: ['Runners'],
      summary: 'Unregister a runner',
      description: 'API used by PeerTube runners',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ runnerToken: v.string() })),
  deleteApiV1RunnersRunnerId: oc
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
    ),
  getApiV1Runners: oc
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
    ),
  postApiV1RunnersJobsRequest: oc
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
    ),
  postApiV1RunnersJobsJobUUIDAccept: oc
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
    ),
  postApiV1RunnersJobsJobUUIDAbort: oc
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
    ),
  postApiV1RunnersJobsJobUUIDUpdate: oc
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
    ),
  postApiV1RunnersJobsJobUUIDError: oc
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
    ),
  postApiV1RunnersJobsJobUUIDSuccess: oc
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
    ),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio: oc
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
    ),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality: oc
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
    ),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality: oc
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
    ),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality: oc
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
    ),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename: oc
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
    ),
  postApiV1RunnersJobsJobUUIDCancel: oc
    .route({
      method: 'POST',
      path: '/api/v1/runners/jobs/{jobUUID}/cancel',
      tags: ['Runner Jobs'],
      summary: 'Cancel a job',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ jobUUID: UUIDv4Schema })),
  deleteApiV1RunnersJobsJobUUID: oc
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
    .input(v.object({ jobUUID: UUIDv4Schema })),
  getApiV1RunnersJobs: oc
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
    ),
  getApiV1AutomaticTagsPoliciesAccountsAccountNameComments: oc
    .route({
      method: 'GET',
      path: '/api/v1/automatic-tags/policies/accounts/{accountName}/comments',
      tags: ['Automatic Tags'],
      summary: 'Get account auto tag policies on comments',
      description: '**PeerTube >= 6.2**',
      successDescription: 'successful operation',
    })
    .input(v.object({ accountName: v.string() }))
    .output(CommentAutoTagPoliciesSchema),
  putApiV1AutomaticTagsPoliciesAccountsAccountNameComments: oc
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
    ),
  getApiV1AutomaticTagsAccountsAccountNameAvailable: oc
    .route({
      method: 'GET',
      path: '/api/v1/automatic-tags/accounts/{accountName}/available',
      tags: ['Automatic Tags'],
      summary: 'Get account available auto tags',
      description: '**PeerTube >= 6.2**',
      successDescription: 'successful operation',
    })
    .input(v.object({ accountName: v.string() }))
    .output(AutomaticTagAvailableSchema),
  getApiV1AutomaticTagsServerAvailable: oc
    .route({
      method: 'GET',
      path: '/api/v1/automatic-tags/server/available',
      tags: ['Automatic Tags'],
      summary: 'Get server available auto tags',
      description: '**PeerTube >= 6.2**',
      successDescription: 'successful operation',
    })
    .output(AutomaticTagAvailableSchema),
  getApiV1AutomaticTagsPoliciesServerVideos: oc
    .route({
      method: 'GET',
      path: '/api/v1/automatic-tags/policies/server/videos',
      tags: ['Automatic Tags'],
      summary: 'Get server auto tag policies for videos',
      description: '**PeerTube >= 8.3**',
      successDescription: 'successful operation',
    })
    .output(VideoAutoTagPoliciesSchema),
  putApiV1AutomaticTagsPoliciesServerVideos: oc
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
    ),
  getApiV1WatchedWordsAccountsAccountNameLists: oc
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
    ),
  postApiV1WatchedWordsAccountsAccountNameLists: oc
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
        v.object({
          watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
        }),
      ),
    ),
  putApiV1WatchedWordsAccountsAccountNameListsListId: oc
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
    ),
  deleteApiV1WatchedWordsAccountsAccountNameListsListId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/watched-words/accounts/{accountName}/lists/{listId}',
      tags: ['Watched Words'],
      summary: 'Delete account watched words',
      description: '**PeerTube >= 6.2**',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ accountName: v.string(), listId: v.string() })),
  getApiV1WatchedWordsServerLists: oc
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
    ),
  postApiV1WatchedWordsServerLists: oc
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
        v.object({
          watchedWordsList: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
        }),
      ),
    ),
  putApiV1WatchedWordsServerListsListId: oc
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
    ),
  deleteApiV1WatchedWordsServerListsListId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/watched-words/server/lists/{listId}',
      tags: ['Watched Words'],
      summary: 'Delete server watched words',
      description: '**PeerTube >= 6.2**',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(v.object({ listId: v.string() })),
  getApiV1WatchedWordsAccountsAccountNameSubscriptions: oc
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
    ),
  postApiV1WatchedWordsAccountsAccountNameSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/watched-words/accounts/{accountName}/subscriptions',
      tags: ['Watched Words'],
      summary: 'Add account watched words subscription',
      successDescription: 'successful operation',
    })
    .input(v.object({ accountName: v.string(), url: v.pipe(v.string(), v.url()) }))
    .output(WatchedWordsSubscriptionSchema),
  deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId: oc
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
    ),
  getApiV1WatchedWordsServerSubscriptions: oc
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
    ),
  postApiV1WatchedWordsServerSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/watched-words/server/subscriptions',
      tags: ['Watched Words'],
      summary: 'Add server watched words subscription',
      successDescription: 'successful operation',
    })
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(WatchedWordsSubscriptionSchema),
  deleteApiV1WatchedWordsServerSubscriptionsId: oc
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
    ),
  postApiV1ClientConfigUpdateLanguage: oc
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
    ),
  postApiV1ClientConfigUpdateInterfaceLanguage: oc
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
    ),
  getApiV1VideoChannelsChannelHandleCollaborators: oc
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
    ),
  postApiV1VideoChannelsChannelHandleCollaboratorsInvite: oc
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
        accountHandle: v.optional(
          v.pipe(v.string(), v.description('Local user username to invite')),
        ),
      }),
    )
    .output(v.partial(v.object({ collaborator: VideoChannelCollaboratorSchema }))),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept: oc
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
    ),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject: oc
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
    ),
  deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId: oc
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
    ),
}
