import { oc } from '@orpc/contract'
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
    .input(z.object({ filename: z.string() })),
  getStaticWebVideosPrivateFilename: oc
    .route({
      method: 'GET',
      path: '/static/web-videos/private/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get private Web Video file',
      description: '**PeerTube >= 6.0**',
      successDescription: 'successful operation',
    })
    .input(z.object({ filename: z.string(), videoFileToken: z.string().exactOptional() })),
  getStaticStreamingPlaylistsHlsFilename: oc
    .route({
      method: 'GET',
      path: '/static/streaming-playlists/hls/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get public HLS video file',
      successDescription: 'successful operation',
    })
    .input(z.object({ filename: z.string() })),
  getStaticStreamingPlaylistsHlsPrivateFilename: oc
    .route({
      method: 'GET',
      path: '/static/streaming-playlists/hls/private/{filename}',
      tags: ['Static Video Files'],
      summary: 'Get private HLS video file',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        filename: z.string(),
        videoFileToken: z.string().exactOptional(),
        reinjectVideoFileToken: z.stringbool().exactOptional(),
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
      z.object({
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        videoFileIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
        videoFileToken: z.string().exactOptional(),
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
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        videoId: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        onLocalVideo: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({})),
  getFeedsVideosFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/videos.{format}',
      tags: ['Video Feeds'],
      summary: 'Common videos feeds',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({})),
  getFeedsSubscriptionsFormat: oc
    .route({
      method: 'GET',
      path: '/feeds/subscriptions.{format}',
      tags: ['Video Feeds'],
      summary: 'Videos of subscriptions feeds',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: z.string(),
        token: z.string(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({})),
  getFeedsPodcastVideosXml: oc
    .route({
      method: 'GET',
      path: '/feeds/podcast/videos.xml',
      tags: ['Video Feeds'],
      summary: 'Videos podcast feed',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        videoChannelId: z.string().exactOptional(),
        playlistId: z.string().exactOptional(),
        enclosurePreference: z.enum(['video-only', 'audio-only']).exactOptional(),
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
    .input(z.object({ videoId: z.string() }))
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
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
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
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        includeScheduledLive: z.stringbool().exactOptional(),
        categoryOneOf: z
          .union([
            VideoCategorySetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoCategorySetSchema),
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
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stateOneOf: z
          .union([
            z.unknown(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.unknown()),
            ),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AccountSchema).exactOptional(),
      }),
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
      z.object({ logoType: z.enum(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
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
      z.object({ logoType: z.enum(['favicon', 'header-wide', 'header-square', 'opengraph']) }),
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
      z.object({
        content: z
          .string()
          .meta({ description: 'content of the homepage, that will be injected in the client' })
          .exactOptional(),
      }),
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
      z.object({
        state: z.enum(['', 'active', 'completed', 'failed', 'waiting', 'delayed']),
        jobType: JobTypeSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(JobSchema).max(100).exactOptional(),
      }),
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
    .input(z.object({ jobType: JobTypeSchema, jobId: z.string() })),
  getApiV1ServerFollowers: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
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
    .input(z.object({ handle: z.email() })),
  postApiV1ServerFollowersHandleReject: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/followers/{handle}/reject',
      tags: ['Instance Follows'],
      summary: 'Reject a pending follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ handle: z.email() })),
  postApiV1ServerFollowersHandleAccept: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/followers/{handle}/accept',
      tags: ['Instance Follows'],
      summary: 'Accept a pending follower to your server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ handle: z.email() })),
  getApiV1ServerFollowing: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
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
    .input(z.object({ hostOrHandle: z.string() })),
  getApiV1Users: oc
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
        role: UserRoleSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-id', '-username', '-createdAt']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema)),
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
    .input(z.object({ id: IdSchema, withStats: z.stringbool().exactOptional() }))
    .output(z.xor([UserSchema, UserWithStatsSchema])),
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
    .input(z.object({ id: IdSchema })),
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
      z.object({
        id: IdSchema,
        reason: z
          .string()
          .min(0)
          .max(500)
          .meta({ description: 'Optional reason for blocking the user' })
          .exactOptional(),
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
    .input(z.object({ id: IdSchema })),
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
    .input(z.object({ id: IdSchema }))
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(TokenSessionSchema).exactOptional(),
      }),
    ),
  postApiV1UsersIdTokenSessionsTokenSessionIdRevoke: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{id}/token-sessions/{tokenSessionId}/revoke',
      tags: ['Session'],
      summary: 'Revoke a token session',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: IdSchema, tokenSessionId: IdSchema })),
  postApiV1UsersAskSendVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/ask-send-verify-email',
      tags: ['Users', 'Register'],
      summary: 'Resend user verification link',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ email: z.string().meta({ description: 'User email' }) })),
  postApiV1UsersRegistrationsAskSendVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/registrations/ask-send-verify-email',
      tags: ['Register'],
      summary: 'Resend verification link to registration request email',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ email: z.string().meta({ description: 'Registration email' }) })),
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
      z.object({
        id: IdSchema,
        verificationString: z.url(),
        isPendingEmail: z.boolean().exactOptional(),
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
    .input(z.object({ registrationId: IdSchema, verificationString: z.url() })),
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
    .input(z.object({ email: z.string().meta({ description: 'User email' }) })),
  postApiV1UsersIdResetPassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{id}/reset-password',
      tags: ['Users'],
      summary: 'Reset password',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ id: IdSchema, verificationString: z.url(), password: z.string() })),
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
      z.object({
        id: IdSchema,
        currentPassword: z
          .string()
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    )
    .output(z.array(RequestTwoFactorResponseSchema)),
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
      z.object({
        id: IdSchema,
        requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
        otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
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
    .input(z.object({ userId: IdSchema, upload_id: z.string() })),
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
    .input(z.object({ userId: IdSchema, upload_id: z.string() })),
  getApiV1UsersUserIdImportsLatest: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/{userId}/imports/latest',
      tags: ['User Imports'],
      summary: 'Get latest user import',
      description: '**PeerTube >= 6.1**',
      successDescription: 'successful operation',
    })
    .input(z.object({ userId: IdSchema }))
    .output(
      z.object({
        id: z.int().exactOptional(),
        state: z
          .object({ id: UserImportStateSchema.exactOptional(), label: z.string().exactOptional() })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
      z.object({
        userId: IdSchema,
        withVideoFiles: z
          .boolean()
          .meta({ description: 'Whether to include video files in the archive' })
          .exactOptional(),
      }),
    )
    .output(z.object({ export: z.object({ id: z.int().exactOptional() }).exactOptional() })),
  getApiV1UsersUserIdExports: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/{userId}/exports',
      tags: ['User Exports'],
      summary: 'List user exports',
      description: '**PeerTube >= 6.1**',
      successDescription: 'successful operation',
    })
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
    .input(z.object({ userId: IdSchema, id: IdSchema })),
  getApiV1UsersMe: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me',
      tags: ['My User'],
      summary: 'Get my user information',
      successDescription: 'successful operation',
    })
    .output(z.array(UserSchema)),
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
      z.object({
        search: z.string().exactOptional(),
        searchAccount: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        videoChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        isHeldForReview: z.stringbool().exactOptional(),
        includeCollaborations: z.stringbool().exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        includeCollaborations: z.stringbool().exactOptional(),
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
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
        stateOneOf: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.unknown()),
          )
          .exactOptional(),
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
    ),
  getApiV1UsersMeVideosVideoIdOrUUIDRating: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me/videos/{videoIdOrUUID}/rating',
      tags: ['My User', 'Video Rates'],
      summary: 'Get rate of my user for a video',
      successDescription: 'successful operation',
    })
    .input(z.object({ videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      z.object({
        channelNameOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        includeScheduledLive: z.stringbool().exactOptional(),
        categoryOneOf: z
          .union([
            VideoCategorySetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoCategorySetSchema),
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
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stateOneOf: z
          .union([
            z.unknown(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.unknown()),
            ),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        includeCollaborations: z.stringbool().exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-channelUpdatedAt']).exactOptional(),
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
      z.object({ uri: z.url().meta({ description: 'uri of the video channels to subscribe to' }) }),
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
      z.object({
        uris: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.url()),
        ),
      }),
    )
    .output(z.object({})),
  getApiV1UsersMeSubscriptionsVideos: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/me/subscriptions/videos',
      tags: ['My Subscriptions', 'Videos'],
      summary: 'List videos of subscriptions of my user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        includeScheduledLive: z.stringbool().exactOptional(),
        categoryOneOf: z
          .union([
            VideoCategorySetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoCategorySetSchema),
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
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stateOneOf: z
          .union([
            z.unknown(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.unknown()),
            ),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        typeOneOf: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NotificationTypeSchema),
          )
          .exactOptional(),
        unread: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ids: z.array(z.int()).meta({ description: 'ids of the notifications to mark as read' }),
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
    .input(z.object({ feature: NewFeatureInfoTypeSchema })),
  getApiV1UsersMeHistoryVideos: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() })),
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
      z.object({
        state: z
          .object({
            id: UserRegistrationStateSchema.exactOptional(),
            label: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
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
    .input(z.object({ registrationId: IdSchema })),
  getApiV1UsersRegistrations: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt', 'state', '-state']).exactOptional(),
        stateOneOf: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserRegistrationStateSchema),
          )
          .exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        channelId: z
          .int()
          .meta({ description: 'Target channel id owned by the authenticated user' }),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
      z.object({
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        state: ChangeOwnershipStateSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        username: z.string(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  postApiV1VideoChannelsOwnershipIdRefuse: oc
    .route({
      method: 'POST',
      path: '/api/v1/video-channels/ownership/{id}/refuse',
      tags: ['Ownership Change'],
      summary: 'Refuse channel ownership change request',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        state: ChangeOwnershipStateSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        username: z.string(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        includeScheduledLive: z.stringbool().exactOptional(),
        categoryOneOf: z
          .union([
            VideoCategorySetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoCategorySetSchema),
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
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stateOneOf: z
          .union([
            z.unknown(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.unknown()),
            ),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        scope: VideoRecommendationScopeSetSchema.exactOptional(),
        videoId: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
        excludeVideoIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IdSchema).max(50),
          )
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        nsfwFlagsIncluded: NSFWFlagSchema.exactOptional(),
        nsfwFlagsExcluded: NSFWFlagSchema.exactOptional(),
        aiUsageOneOf: z
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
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
    .output(z.array(z.string())),
  getApiV1VideosLicences: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/licences',
      tags: ['Video'],
      summary: 'List available video licences',
      successDescription: 'successful operation',
    })
    .output(z.array(z.string())),
  getApiV1VideosLanguages: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/languages',
      tags: ['Video'],
      summary: 'List available video languages',
      successDescription: 'successful operation',
    })
    .input(z.object({ scope: z.literal('subtitle').exactOptional() }))
    .output(z.array(z.string())),
  getApiV1VideosPrivacies: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/privacies',
      tags: ['Video'],
      summary: 'List available video privacy policies',
      successDescription: 'successful operation',
    })
    .output(z.array(z.string())),
  getApiV1VideosId: oc
    .route({
      method: 'GET',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Get a video',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  deleteApiV1VideosId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/videos/{id}',
      tags: ['Video'],
      summary: 'Delete a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        metric: z.enum(['viewers', 'aggregateWatchTime']),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ upload_id: z.string() }))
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
    .input(z.object({ upload_id: z.string() })),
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
    .input(z.object({ id: IdSchema })),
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
    .input(z.object({ id: IdSchema })),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    .input(z.object({ id: IdSchema })),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        filename: z
          .string()
          .meta({
            description: 'Video filename including extension',
            examples: ['what_is_peertube.mp4'],
          })
          .exactOptional(),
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
      z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: z.string() }),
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
      z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), upload_id: z.string() }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: AbuseStateSetSchema.exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .output(z.object({ abuse: z.object({ id: IdSchema.exactOptional() }).exactOptional() })),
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
    .input(z.object({ abuseId: IdSchema })),
  getApiV1AbusesAbuseIdMessages: oc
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(AbuseMessageSchema).exactOptional(),
      }),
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
      z.object({
        abuseId: IdSchema,
        message: z.string().min(2).max(3000).meta({ description: 'Message to send' }),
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
    .input(z.object({ abuseId: IdSchema, abuseMessageId: IdSchema })),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        reason: z
          .string()
          .meta({ description: 'Reason for the block (displayed publicly)' })
          .exactOptional(),
        internalNote: z
          .string()
          .meta({ description: 'Internal note for moderators/admins' })
          .exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
  getApiV1VideosBlacklist: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
    .output(z.object({ storyboards: z.array(StoryboardSchema).exactOptional() })),
  getApiV1VideosIdCaptions: oc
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoCaptionSchema).exactOptional(),
      }),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        forceTranscription: z.boolean().default(false).exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        chapters: z
          .array(z.object({ title: z.string().exactOptional(), timecode: z.int().exactOptional() }))
          .max(500)
          .exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        policy: VideoEmbedPrivacySchema.exactOptional(),
        domains: z
          .array(z.string().meta({ examples: ['example.com'] }))
          .max(500)
          .exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), domain: z.string() }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        password: z.string().exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        passwords: AddVideoPasswordsSchema.exactOptional(),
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
      z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), passwordId: IdSchema }),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.object({ videoChannel: z.object({ id: IdSchema.exactOptional() }).exactOptional() })),
  getApiV1VideoChannelsChannelHandle: oc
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        includeScheduledLive: z.stringbool().exactOptional(),
        categoryOneOf: z
          .union([
            VideoCategorySetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoCategorySetSchema),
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
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stateOneOf: z
          .union([
            z.unknown(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.unknown()),
            ),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(FollowSchema).exactOptional(),
      }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(z.object({ avatars: z.array(ActorImageSchema).exactOptional() })),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    )
    .output(z.object({ banners: z.array(ActorImageSchema).exactOptional() })),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
    .output(z.object({ videoChannelSync: VideoChannelSyncSchema.exactOptional() })),
  deleteApiV1VideoChannelSyncsChannelSyncId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-channel-syncs/{channelSyncId}',
      tags: ['Channels Sync'],
      summary: 'Delete a video channel synchronization',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ channelSyncId: IdSchema })),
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
    .input(z.object({ channelSyncId: IdSchema })),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        raw: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        raw: z.stringbool().default(false).exactOptional(),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
    .output(z.array(z.string())),
  getApiV1VideoPlaylists: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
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
      z.object({
        videoPlaylist: z
          .object({
            id: IdSchema.exactOptional(),
            uuid: UUIDv4Schema.exactOptional(),
            shortUUID: z.unknown().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getApiV1VideoPlaylistsPlaylistId: oc
    .route({
      method: 'GET',
      path: '/api/v1/video-playlists/{playlistId}',
      tags: ['Video Playlists'],
      summary: 'Get a video playlist',
      successDescription: 'successful operation',
    })
    .input(z.object({ playlistId: IdSchema }))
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
    .input(z.object({ playlistId: IdSchema })),
  deleteApiV1VideoPlaylistsPlaylistId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/video-playlists/{playlistId}',
      tags: ['Video Playlists'],
      summary: 'Delete a video playlist',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ playlistId: IdSchema })),
  getApiV1VideoPlaylistsPlaylistIdVideos: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .input(z.object({ playlistId: IdSchema, playlistElementId: IdSchema })),
  getApiV1UsersMeVideoPlaylistsVideosExist: oc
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
              startTimestamp: z.int().nullable().exactOptional(),
              stopTimestamp: z.int().nullable().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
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
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        includeCollaborations: z.stringbool().exactOptional(),
        channelNameOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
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
        data: z.array(VideoPlaylistSchema).exactOptional(),
      }),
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
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        withStats: z.stringbool().exactOptional(),
        statsDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(30), z.literal(90), z.literal(365), z.literal(0)]),
          )
          .default(30)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        includeCollaborations: z.stringbool().exactOptional(),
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
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        includeCollaborations: z.stringbool().exactOptional(),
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
      z.object({
        name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(VideoRatingSchema)),
  getApiV1VideosIdCommentThreads: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-createdAt', '-totalReplies']).exactOptional(),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), text: z.unknown() }))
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        threadId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        maxDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(5)
          .exactOptional(),
        repliesPerLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        commentId: IdSchema,
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['createdAt', '-createdAt']).default('createdAt').exactOptional(),
        maxDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(5)
          .exactOptional(),
        repliesPerLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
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
      z.object({
        search: z.string().exactOptional(),
        searchAccount: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        videoChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        onLocalVideo: z.stringbool().exactOptional(),
        includeMuted: z.stringbool().exactOptional(),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        commentId: IdSchema,
        text: z.unknown(),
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
      z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }),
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
      z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]), commentId: IdSchema }),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        rating: z.enum(['like', 'dislike']),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
    .input(z.object({ id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]) })),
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
      z.object({
        id: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        transcodingType: z.enum(['hls', 'web-video']),
        forceTranscoding: z
          .boolean()
          .default(false)
          .meta({ description: 'If the video is stuck in transcoding state, do it anyway' })
          .exactOptional(),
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
      z.object({
        search: z.string(),
        uuids: z.any().exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
          .union([
            VideoAIUsageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoAIUsageSetSchema),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        includeScheduledLive: z.stringbool().exactOptional(),
        categoryOneOf: z
          .union([
            VideoCategorySetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoCategorySetSchema),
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
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(4),
              z.literal(8),
              z.literal(16),
              z.literal(32),
            ]),
          )
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebVideoFiles: z.stringbool().exactOptional(),
        host: z.string().exactOptional(),
        autoTagOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stateOneOf: z
          .union([
            z.unknown(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.unknown()),
            ),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        excludeAlreadyWatched: z.stringbool().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        durationMin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        durationMax: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        search: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        host: z.string().exactOptional(),
        handles: z.any().exactOptional(),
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
      z.object({
        search: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        accountName: z
          .string()
          .meta({
            description: 'Account name to block (format: name@host)',
            examples: ['user@example.com'],
          }),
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
    .input(z.object({ accountName: z.string().meta({ examples: ['user@example.com'] }) })),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        host: z.string().meta({ description: 'Server host to block', examples: ['example.com'] }),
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
    .input(z.object({ host: z.string().meta({ examples: ['example.com'] }) })),
  getApiV1ServerBlocklistAccounts: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/blocklist/accounts',
      tags: ['Server Blocklist'],
      summary: 'List blocked accounts by server',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
      z.object({
        accountName: z
          .string()
          .meta({
            description: 'account to block, in the form `username@domain`',
            examples: ['chocobozzz@example.org'],
          }),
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
    .input(z.object({ accountName: z.string() })),
  getApiV1ServerBlocklistServers: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/blocklist/servers',
      tags: ['Server Blocklist'],
      summary: 'List blocked servers by server',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .input(z.object({ host: z.hostname().meta({ description: 'server domain to block' }) })),
  deleteApiV1ServerBlocklistServersHost: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/blocklist/servers/{host}',
      tags: ['Server Blocklist'],
      summary: 'Unblock a server by server',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ host: z.hostname() })),
  getApiV1ServerBlocklistSubscriptions: oc
    .route({
      method: 'GET',
      path: '/api/v1/server/blocklist/subscriptions',
      tags: ['Server Blocklist'],
      summary: 'List server blocklist subscriptions',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    ),
  postApiV1ServerBlocklistSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/blocklist/subscriptions',
      tags: ['Server Blocklist'],
      summary: 'Add a server blocklist subscription',
      successDescription: 'successful operation',
    })
    .input(z.object({ url: z.url() }))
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ startDate: z.iso.datetime({ offset: true }) }))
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
      z.object({
        host: z.hostname(),
        redundancyAllowed: z
          .boolean()
          .meta({ description: "allow mirroring of the host's local videos" }),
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
      z.object({
        target: z.enum(['my-videos', 'remote-videos']),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('name').exactOptional(),
      }),
    )
    .output(z.array(VideoRedundancySchema)),
  postApiV1ServerRedundancyVideos: oc
    .route({
      method: 'POST',
      path: '/api/v1/server/redundancy/videos',
      tags: ['Video Mirroring'],
      summary: 'Mirror a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ videoId: z.unknown() })),
  deleteApiV1ServerRedundancyVideosRedundancyId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/server/redundancy/videos/{redundancyId}',
      tags: ['Video Mirroring'],
      summary: 'Delete a mirror done on a video',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ redundancyId: z.string() })),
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
      z.object({
        fromName: z.string().meta({ description: 'Display name of the sender' }),
        fromEmail: z.email().meta({ description: 'Email address of the sender' }),
        subject: z.string().meta({ description: 'Subject of the message' }).exactOptional(),
        body: z.string().meta({ description: 'Message body' }),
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
    .output(z.array(z.string())),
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
      z.object({
        format: z.enum(['array', 'list']).default('array').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt']).exactOptional(),
        search: z.string().exactOptional(),
        entityType: AuditLogEntityTypeSchema.exactOptional(),
        entityId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        pluginType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uninstalled: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        search: z.string().exactOptional(),
        pluginType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currentPeerTubeEngine: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        npmName: z
          .string()
          .meta({
            description: 'name of the plugin/theme in its package.json',
            examples: ['peertube-plugin-auth-ldap'],
          }),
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
    .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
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
      z.object({
        npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }),
        settings: z.any().exactOptional(),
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
    .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
    .output(z.any()),
  getApiV1PluginsNpmNameRegisteredSettings: oc
    .route({
      method: 'GET',
      path: '/api/v1/plugins/{npmName}/registered-settings',
      tags: ['Plugins'],
      summary: "Get a plugin's registered settings",
      successDescription: 'successful operation',
    })
    .input(z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }))
    .output(z.any()),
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
      z.object({
        registrationTokenId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .input(z.object({ runnerToken: z.string() })),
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
      z.object({
        runnerId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        runnerToken: z.string(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    .input(z.object({ jobUUID: UUIDv4Schema, runnerToken: z.string() }))
    .output(
      z.object({
        job: z
          .intersection(RunnerJobSchema, z.object({ jobToken: z.string().exactOptional() }))
          .exactOptional(),
      }),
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
      z.object({
        jobUUID: UUIDv4Schema,
        runnerToken: z.string(),
        jobToken: z.string(),
        reason: z.string().meta({ description: 'Why the runner aborts this job' }),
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
      z.object({
        jobUUID: UUIDv4Schema,
        runnerToken: z.string(),
        jobToken: z.string(),
        message: z.string().meta({ description: 'Why the runner failed to process this job' }),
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
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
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
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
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
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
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
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        runnerToken: z.string(),
        jobToken: z.string(),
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
      z.object({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: z.union([IdSchema, UUIDv4Schema, ShortUUIDSchema]),
        filename: z.string(),
        runnerToken: z.string(),
        jobToken: z.string(),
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
    .input(z.object({ jobUUID: UUIDv4Schema })),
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
    .input(z.object({ jobUUID: UUIDv4Schema })),
  getApiV1RunnersJobs: oc
    .route({
      method: 'GET',
      path: '/api/v1/runners/jobs',
      tags: ['Runner Jobs'],
      summary: 'List jobs',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['updatedAt', 'createdAt', 'priority', 'state', 'progress']).exactOptional(),
        search: z.string().exactOptional(),
        stateOneOf: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RunnerJobStateSchema),
          )
          .exactOptional(),
        typeOneOf: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RunnerJobTypeSchema),
          )
          .exactOptional(),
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
    .input(z.object({ accountName: z.string() }))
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
      z.object({
        accountName: z.string(),
        review: z
          .array(z.string())
          .meta({ description: 'Auto tags that automatically set the comment in review state' })
          .exactOptional(),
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
    .input(z.object({ accountName: z.string() }))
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
      z.object({
        autoBlock: z
          .array(z.string())
          .meta({
            description: 'Auto tags that will automatically block videos matching these tags',
          })
          .exactOptional(),
      }),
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
    .input(z.object({ accountName: z.string() }))
    .output(
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(WatchedWordsListsSchema).exactOptional(),
      }),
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
      z.object({
        accountName: z.string(),
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({ watchedWordsList: z.object({ id: z.int().exactOptional() }).exactOptional() }),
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
      z.object({
        accountName: z.string(),
        listId: z.string(),
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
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
    .input(z.object({ accountName: z.string(), listId: z.string() })),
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
      z.object({
        total: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z.array(WatchedWordsListsSchema).exactOptional(),
      }),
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
    .input(
      z.object({
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({ watchedWordsList: z.object({ id: z.int().exactOptional() }).exactOptional() }),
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
      z.object({
        listId: z.string(),
        listName: z.string().exactOptional(),
        words: z.array(z.string()).exactOptional(),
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
    .input(z.object({ listId: z.string() })),
  getApiV1WatchedWordsAccountsAccountNameSubscriptions: oc
    .route({
      method: 'GET',
      path: '/api/v1/watched-words/accounts/{accountName}/subscriptions',
      tags: ['Watched Words'],
      summary: 'List account watched words subscriptions',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        accountName: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    ),
  postApiV1WatchedWordsAccountsAccountNameSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/watched-words/accounts/{accountName}/subscriptions',
      tags: ['Watched Words'],
      summary: 'Add account watched words subscription',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountName: z.string(), url: z.url() }))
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
      z.object({
        accountName: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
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
    ),
  postApiV1WatchedWordsServerSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/watched-words/server/subscriptions',
      tags: ['Watched Words'],
      summary: 'Add server watched words subscription',
      successDescription: 'successful operation',
    })
    .input(z.object({ url: z.url() }))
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        language: z
          .string()
          .nullable()
          .meta({ description: 'Language code to set', examples: ['en-US'] }),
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
      z.object({
        language: z
          .string()
          .nullable()
          .meta({
            description: 'Language code to set, or `null` to clear the preference',
            examples: ['en-US'],
          }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        accountHandle: z
          .string()
          .meta({ description: 'Local user username to invite' })
          .exactOptional(),
      }),
    )
    .output(z.object({ collaborator: VideoChannelCollaboratorSchema.exactOptional() })),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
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
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
        collaboratorId: IdSchema,
      }),
    ),
}
