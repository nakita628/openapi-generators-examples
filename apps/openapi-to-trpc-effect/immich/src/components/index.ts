import { Effect, Schema } from 'effect'

export const ReactionTypeSchema = Schema.Literals(['comment', 'like']).annotate({
  description: 'Reaction type',
})

export type ReactionTypeSchema = Schema.Schema.Type<typeof ReactionTypeSchema>

export const ActivityCreateDtoSchema = Schema.Struct({
  albumId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  assetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Asset ID (if activity is for an asset)' }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comment text (required if type is comment)' }),
  ),
  type: ReactionTypeSchema,
}).annotate({ description: 'Activity create' })

export type ActivityCreateDtoSchema = Schema.Schema.Type<typeof ActivityCreateDtoSchema>

export const UserAvatarColorSchema = Schema.Literals([
  'primary',
  'pink',
  'red',
  'yellow',
  'blue',
  'green',
  'purple',
  'orange',
  'gray',
  'amber',
]).annotate({ description: 'User avatar color' })

export type UserAvatarColorSchema = Schema.Schema.Type<typeof UserAvatarColorSchema>

export const UserResponseDtoSchema = Schema.Struct({
  avatarColor: UserAvatarColorSchema,
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Profile change date' }),
  profileImagePath: Schema.NullOr(Schema.String).annotate({ description: 'Profile image path' }),
})

export type UserResponseDtoSchema = Schema.Schema.Type<typeof UserResponseDtoSchema>

export const ActivityResponseDtoSchema = Schema.Struct({
  assetId: Schema.NullOr(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset ID (if activity is for an asset)' }),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Comment text (for comment activities)' }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Activity ID' }),
  type: ReactionTypeSchema,
  user: UserResponseDtoSchema,
})

export type ActivityResponseDtoSchema = Schema.Schema.Type<typeof ActivityResponseDtoSchema>

export const ActivityStatisticsResponseDtoSchema = Schema.Struct({
  comments: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of comments' }),
  likes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of likes' }),
})

export type ActivityStatisticsResponseDtoSchema = Schema.Schema.Type<
  typeof ActivityStatisticsResponseDtoSchema
>

export const AlbumUserRoleSchema = Schema.Literals(['editor', 'owner', 'viewer']).annotate({
  description: 'Album user role',
})

export type AlbumUserRoleSchema = Schema.Schema.Type<typeof AlbumUserRoleSchema>

export const AlbumUserAddDtoSchema = Schema.Struct({
  role: AlbumUserRoleSchema.pipe(Schema.withDecodingDefault(Effect.succeed('editor'))).annotate({
    description: 'Album user role',
  }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type AlbumUserAddDtoSchema = Schema.Schema.Type<typeof AlbumUserAddDtoSchema>

export const AddUsersDtoSchema = Schema.Struct({
  albumUsers: Schema.Array(AlbumUserAddDtoSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Album users to add' }),
})

export type AddUsersDtoSchema = Schema.Schema.Type<typeof AddUsersDtoSchema>

export const AdminConfigDatabaseBackupDtoSchema = Schema.Struct({
  cronExpression: Schema.String.annotate({ description: 'Cron expression' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  keepLastAmount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Keep last amount' }),
})

export type AdminConfigDatabaseBackupDtoSchema = Schema.Schema.Type<
  typeof AdminConfigDatabaseBackupDtoSchema
>

export const AdminConfigBackupsDtoSchema = Schema.Struct({
  beta: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the backups feature is enabled' }),
  ),
  database: AdminConfigDatabaseBackupDtoSchema,
})

export type AdminConfigBackupsDtoSchema = Schema.Schema.Type<typeof AdminConfigBackupsDtoSchema>

export const AdminConfigClipDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
  modelName: Schema.String.annotate({ description: 'Name of the model to use' }),
})

export type AdminConfigClipDtoSchema = Schema.Schema.Type<typeof AdminConfigClipDtoSchema>

export const TranscodeHWAccelSchema = Schema.Literals([
  'nvenc',
  'qsv',
  'vaapi',
  'rkmpp',
  'disabled',
]).annotate({ description: 'Transcode hardware acceleration' })

export type TranscodeHWAccelSchema = Schema.Schema.Type<typeof TranscodeHWAccelSchema>

export const AudioCodecSchema = Schema.Literals(['mp3', 'aac', 'opus', 'pcm_s16le']).annotate({
  description: 'Target audio codec',
})

export type AudioCodecSchema = Schema.Schema.Type<typeof AudioCodecSchema>

export const VideoContainerSchema = Schema.Literals(['mov', 'mp4', 'ogg', 'webm']).annotate({
  description: 'Accepted video containers',
})

export type VideoContainerSchema = Schema.Schema.Type<typeof VideoContainerSchema>

export const VideoCodecSchema = Schema.Literals(['h264', 'hevc', 'vp9', 'av1']).annotate({
  description: 'Target video codec',
})

export type VideoCodecSchema = Schema.Schema.Type<typeof VideoCodecSchema>

export const CQModeSchema = Schema.Literals(['auto', 'cqp', 'icq']).annotate({
  description: 'CQ mode',
})

export type CQModeSchema = Schema.Schema.Type<typeof CQModeSchema>

export const HlsVideoResolutionSchema = Schema.Literals([480, 720, 1080, 1440, 2160]).annotate({
  description: 'HLS video resolution',
})

export type HlsVideoResolutionSchema = Schema.Schema.Type<typeof HlsVideoResolutionSchema>

export const AdminConfigFFmpegRealtimeDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enable real-time HLS transcoding (alpha)' }),
  resolutions: Schema.Array(HlsVideoResolutionSchema).annotate({
    description: 'Resolutions to use for real-time HLS transcoding',
  }),
  videoCodecs: Schema.Array(VideoCodecSchema).annotate({
    description: 'Video codecs to use for real-time HLS transcoding',
  }),
})

export type AdminConfigFFmpegRealtimeDtoSchema = Schema.Schema.Type<
  typeof AdminConfigFFmpegRealtimeDtoSchema
>

export const ToneMappingSchema = Schema.Literals([
  'hable',
  'mobius',
  'reinhard',
  'disabled',
]).annotate({ description: 'Tone mapping' })

export type ToneMappingSchema = Schema.Schema.Type<typeof ToneMappingSchema>

export const TranscodePolicySchema = Schema.Literals([
  'all',
  'optimal',
  'bitrate',
  'required',
  'disabled',
]).annotate({ description: 'Transcode policy' })

export type TranscodePolicySchema = Schema.Schema.Type<typeof TranscodePolicySchema>

export const AdminConfigFFmpegDtoSchema = Schema.Struct({
  accel: TranscodeHWAccelSchema,
  accelDecode: Schema.Boolean.annotate({ description: 'Accelerated decode' }),
  acceptedAudioCodecs: Schema.Array(AudioCodecSchema).annotate({
    description: 'Accepted audio codecs',
  }),
  acceptedContainers: Schema.Array(VideoContainerSchema).annotate({
    description: 'Accepted containers',
  }),
  acceptedVideoCodecs: Schema.Array(VideoCodecSchema).annotate({
    description: 'Accepted video codecs',
  }),
  bframes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-1),
    Schema.isLessThanOrEqualTo(16),
  ).annotate({ description: 'B-frames' }),
  cqMode: CQModeSchema,
  crf: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(51),
  ).annotate({ description: 'CRF' }),
  gopSize: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'GOP size' }),
  maxBitrate: Schema.String.annotate({ description: 'Max bitrate' }),
  preferredHwDevice: Schema.String.annotate({ description: 'Preferred hardware device' }),
  preset: Schema.String.annotate({ description: 'Preset' }),
  realtime: AdminConfigFFmpegRealtimeDtoSchema,
  refs: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(6),
  ).annotate({ description: 'References' }),
  targetAudioCodec: AudioCodecSchema,
  targetResolution: Schema.String.annotate({ description: 'Target resolution' }),
  targetVideoCodec: VideoCodecSchema,
  temporalAQ: Schema.Boolean.annotate({ description: 'Temporal AQ' }),
  threads: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Threads' }),
  tonemap: ToneMappingSchema,
  transcode: TranscodePolicySchema,
  twoPass: Schema.Boolean.annotate({ description: 'Two pass' }),
})

export type AdminConfigFFmpegDtoSchema = Schema.Schema.Type<typeof AdminConfigFFmpegDtoSchema>

export const ColorspaceSchema = Schema.Literals(['srgb', 'p3']).annotate({
  description: 'Colorspace',
})

export type ColorspaceSchema = Schema.Schema.Type<typeof ColorspaceSchema>

export const ImageEffortSchema = Schema.Literals(['low', 'medium', 'high', 'max']).annotate({
  description: 'Image effort',
})

export type ImageEffortSchema = Schema.Schema.Type<typeof ImageEffortSchema>

export const ImageFormatSchema = Schema.Literals(['jpeg', 'jxl', 'webp']).annotate({
  description: 'Image format',
})

export type ImageFormatSchema = Schema.Schema.Type<typeof ImageFormatSchema>

export const AdminConfigGeneratedFullsizeImageDtoSchema = Schema.Struct({
  effort: ImageEffortSchema,
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  format: ImageFormatSchema,
  progressive: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Progressive' })),
  quality: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'Quality' }),
})

export type AdminConfigGeneratedFullsizeImageDtoSchema = Schema.Schema.Type<
  typeof AdminConfigGeneratedFullsizeImageDtoSchema
>

export const AdminConfigGeneratedImageDtoSchema = Schema.Struct({
  effort: ImageEffortSchema,
  format: ImageFormatSchema,
  progressive: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Progressive' })),
  quality: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'Quality' }),
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Size' }),
})

export type AdminConfigGeneratedImageDtoSchema = Schema.Schema.Type<
  typeof AdminConfigGeneratedImageDtoSchema
>

export const AdminConfigImageDtoSchema = Schema.Struct({
  colorspace: ColorspaceSchema,
  extractEmbedded: Schema.Boolean.annotate({ description: 'Extract embedded' }),
  fullsize: AdminConfigGeneratedFullsizeImageDtoSchema,
  preview: AdminConfigGeneratedImageDtoSchema,
  thumbnail: AdminConfigGeneratedImageDtoSchema,
})

export type AdminConfigImageDtoSchema = Schema.Schema.Type<typeof AdminConfigImageDtoSchema>

export const AdminConfigIntegrityChecksumJobDtoSchema = Schema.Struct({
  cronExpression: Schema.String.annotate({
    description: 'Cron expression for when the integrity check should run',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  percentageLimit: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Percentage limit of the integrity checksum job' }),
  timeLimit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'How long the integrity checksum job may run for' }),
}).annotate({ description: 'Integrity checksum job config' })

export type AdminConfigIntegrityChecksumJobDtoSchema = Schema.Schema.Type<
  typeof AdminConfigIntegrityChecksumJobDtoSchema
>

export const AdminConfigIntegrityJobDtoSchema = Schema.Struct({
  cronExpression: Schema.String.annotate({
    description: 'Cron expression for when the integrity check should run',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
}).annotate({ description: 'Integrity job config' })

export type AdminConfigIntegrityJobDtoSchema = Schema.Schema.Type<
  typeof AdminConfigIntegrityJobDtoSchema
>

export const AdminConfigIntegrityChecksDtoSchema = Schema.Struct({
  checksumFiles: AdminConfigIntegrityChecksumJobDtoSchema,
  missingFiles: AdminConfigIntegrityJobDtoSchema,
  untrackedFiles: AdminConfigIntegrityJobDtoSchema,
}).annotate({ description: 'Integrity checks config' })

export type AdminConfigIntegrityChecksDtoSchema = Schema.Schema.Type<
  typeof AdminConfigIntegrityChecksDtoSchema
>

export const AdminConfigJobSettingsDtoSchema = Schema.Struct({
  concurrency: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Concurrency' }),
})

export type AdminConfigJobSettingsDtoSchema = Schema.Schema.Type<
  typeof AdminConfigJobSettingsDtoSchema
>

export const AdminConfigJobDtoSchema = Schema.Struct({
  backgroundTask: AdminConfigJobSettingsDtoSchema,
  editor: AdminConfigJobSettingsDtoSchema,
  faceDetection: AdminConfigJobSettingsDtoSchema,
  integrityCheck: AdminConfigJobSettingsDtoSchema,
  library: AdminConfigJobSettingsDtoSchema,
  metadataExtraction: AdminConfigJobSettingsDtoSchema,
  migration: AdminConfigJobSettingsDtoSchema,
  notifications: AdminConfigJobSettingsDtoSchema,
  ocr: AdminConfigJobSettingsDtoSchema,
  search: AdminConfigJobSettingsDtoSchema,
  sidecar: AdminConfigJobSettingsDtoSchema,
  smartSearch: AdminConfigJobSettingsDtoSchema,
  thumbnailGeneration: AdminConfigJobSettingsDtoSchema,
  videoConversion: AdminConfigJobSettingsDtoSchema,
  workflow: AdminConfigJobSettingsDtoSchema,
})

export type AdminConfigJobDtoSchema = Schema.Schema.Type<typeof AdminConfigJobDtoSchema>

export const AdminConfigLibraryScanDtoSchema = Schema.Struct({
  cronExpression: Schema.String.annotate({ description: 'Cron expression' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigLibraryScanDtoSchema = Schema.Schema.Type<
  typeof AdminConfigLibraryScanDtoSchema
>

export const AdminConfigLibraryWatchDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigLibraryWatchDtoSchema = Schema.Schema.Type<
  typeof AdminConfigLibraryWatchDtoSchema
>

export const AdminConfigLibraryDtoSchema = Schema.Struct({
  scan: AdminConfigLibraryScanDtoSchema,
  watch: AdminConfigLibraryWatchDtoSchema,
})

export type AdminConfigLibraryDtoSchema = Schema.Schema.Type<typeof AdminConfigLibraryDtoSchema>

export const LogLevelSchema = Schema.Literals([
  'verbose',
  'debug',
  'log',
  'warn',
  'error',
  'fatal',
]).annotate({ description: 'Log level' })

export type LogLevelSchema = Schema.Schema.Type<typeof LogLevelSchema>

export const AdminConfigLoggingDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  level: LogLevelSchema,
})

export type AdminConfigLoggingDtoSchema = Schema.Schema.Type<typeof AdminConfigLoggingDtoSchema>

export const AdminConfigMachineLearningAvailabilityChecksDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  interval: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ),
  timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ),
})

export type AdminConfigMachineLearningAvailabilityChecksDtoSchema = Schema.Schema.Type<
  typeof AdminConfigMachineLearningAvailabilityChecksDtoSchema
>

export const AdminConfigDuplicateDetectionDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
  maxDistance: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0.001),
    Schema.isLessThanOrEqualTo(0.1),
  ).annotate({ description: 'Maximum distance threshold for duplicate detection' }),
})

export type AdminConfigDuplicateDetectionDtoSchema = Schema.Schema.Type<
  typeof AdminConfigDuplicateDetectionDtoSchema
>

export const AdminConfigFacialRecognitionDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
  maxDistance: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(2),
  ).annotate({ description: 'Maximum distance threshold for face recognition' }),
  minFaces: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Minimum number of faces required for recognition' }),
  minScore: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Minimum confidence score for face detection' }),
  modelName: Schema.String.annotate({ description: 'Name of the model to use' }),
})

export type AdminConfigFacialRecognitionDtoSchema = Schema.Schema.Type<
  typeof AdminConfigFacialRecognitionDtoSchema
>

export const AdminConfigOcrDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
  maxResolution: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Maximum resolution for OCR processing' }),
  minDetectionScore: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Minimum confidence score for text detection' }),
  minRecognitionScore: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0.1),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Minimum confidence score for text recognition' }),
  modelName: Schema.String.annotate({ description: 'Name of the model to use' }),
})

export type AdminConfigOcrDtoSchema = Schema.Schema.Type<typeof AdminConfigOcrDtoSchema>

export const AdminConfigMachineLearningDtoSchema = Schema.Struct({
  availabilityChecks: AdminConfigMachineLearningAvailabilityChecksDtoSchema,
  clip: AdminConfigClipDtoSchema,
  duplicateDetection: AdminConfigDuplicateDetectionDtoSchema,
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  facialRecognition: AdminConfigFacialRecognitionDtoSchema,
  ocr: AdminConfigOcrDtoSchema,
  urls: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'ML service URLs' }),
})

export type AdminConfigMachineLearningDtoSchema = Schema.Schema.Type<
  typeof AdminConfigMachineLearningDtoSchema
>

export const AdminConfigMapDtoSchema = Schema.Struct({
  darkStyle: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Dark map style URL',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  lightStyle: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Light map style URL',
  }),
})

export type AdminConfigMapDtoSchema = Schema.Schema.Type<typeof AdminConfigMapDtoSchema>

export const AdminConfigFacesDtoSchema = Schema.Struct({
  import: Schema.Boolean.annotate({ description: 'Import' }),
})

export type AdminConfigFacesDtoSchema = Schema.Schema.Type<typeof AdminConfigFacesDtoSchema>

export const AdminConfigMetadataDtoSchema = Schema.Struct({ faces: AdminConfigFacesDtoSchema })

export type AdminConfigMetadataDtoSchema = Schema.Schema.Type<typeof AdminConfigMetadataDtoSchema>

export const ReleaseChannelSchema = Schema.Literals(['stable', 'releaseCandidate']).annotate({
  description: 'Release channel',
})

export type ReleaseChannelSchema = Schema.Schema.Type<typeof ReleaseChannelSchema>

export const AdminConfigNewVersionCheckDtoSchema = Schema.Struct({
  channel: ReleaseChannelSchema,
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigNewVersionCheckDtoSchema = Schema.Schema.Type<
  typeof AdminConfigNewVersionCheckDtoSchema
>

export const AdminConfigNightlyTasksDtoSchema = Schema.Struct({
  clusterNewFaces: Schema.Boolean.annotate({ description: 'Cluster new faces' }),
  databaseCleanup: Schema.Boolean.annotate({ description: 'Database cleanup' }),
  generateMemories: Schema.Boolean.annotate({ description: 'Generate memories' }),
  missingThumbnails: Schema.Boolean.annotate({ description: 'Missing thumbnails' }),
  startTime: Schema.String.check(Schema.isPattern(/^(?:[01]\d|2[0-3]):[0-5]\d$/)).annotate({
    description: 'Start time (HH:MM)',
  }),
  syncQuotaUsage: Schema.Boolean.annotate({ description: 'Sync quota usage' }),
})

export type AdminConfigNightlyTasksDtoSchema = Schema.Schema.Type<
  typeof AdminConfigNightlyTasksDtoSchema
>

export const AdminConfigSmtpTransportDtoSchema = Schema.Struct({
  host: Schema.String.annotate({ description: 'SMTP server hostname' }),
  ignoreCert: Schema.Boolean.annotate({ description: 'Whether to ignore SSL certificate errors' }),
  password: Schema.String.annotate({ description: 'SMTP password' }),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ).annotate({ description: 'SMTP server port' }),
  secure: Schema.Boolean.annotate({ description: 'Whether to use secure connection (TLS/SSL)' }),
  username: Schema.String.annotate({ description: 'SMTP username' }),
})

export type AdminConfigSmtpTransportDtoSchema = Schema.Schema.Type<
  typeof AdminConfigSmtpTransportDtoSchema
>

export const AdminConfigSmtpDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether SMTP email notifications are enabled' }),
  from: Schema.String.annotate({ description: 'Email address to send from' }),
  replyTo: Schema.String.annotate({ description: 'Email address for replies' }),
  transport: AdminConfigSmtpTransportDtoSchema,
})

export type AdminConfigSmtpDtoSchema = Schema.Schema.Type<typeof AdminConfigSmtpDtoSchema>

export const AdminConfigNotificationsDtoSchema = Schema.Struct({ smtp: AdminConfigSmtpDtoSchema })

export type AdminConfigNotificationsDtoSchema = Schema.Schema.Type<
  typeof AdminConfigNotificationsDtoSchema
>

export const OAuthTokenEndpointAuthMethodSchema = Schema.Literals([
  'client_secret_post',
  'client_secret_basic',
]).annotate({ description: 'OAuth token endpoint auth method' })

export type OAuthTokenEndpointAuthMethodSchema = Schema.Schema.Type<
  typeof OAuthTokenEndpointAuthMethodSchema
>

export const AdminConfigOAuthDtoSchema = Schema.Struct({
  accountManagementUrl: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
    { description: 'Account management URL' },
  ),
  allowInsecureRequests: Schema.Boolean.annotate({ description: 'Allow insecure requests' }),
  autoLaunch: Schema.Boolean.annotate({ description: 'Auto launch' }),
  autoRegister: Schema.Boolean.annotate({ description: 'Auto register' }),
  buttonText: Schema.String.annotate({ description: 'Button text' }),
  clientId: Schema.String.annotate({ description: 'Client ID' }),
  clientSecret: Schema.String.annotate({ description: 'Client secret' }),
  defaultStorageQuota: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Default storage quota' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  endSessionEndpoint: Schema.String.annotate({ description: 'End session endpoint' }),
  issuerUrl: Schema.String.annotate({ description: 'Issuer URL' }),
  mobileOverrideEnabled: Schema.Boolean.annotate({ description: 'Mobile override enabled' }),
  mobileRedirectUri: Schema.String.annotate({
    description: 'Mobile redirect URI (set to empty string to disable)',
  }),
  profileSigningAlgorithm: Schema.String.annotate({ description: 'Profile signing algorithm' }),
  prompt: Schema.String.annotate({
    description: 'OAuth prompt parameter (e.g. select_account, login, consent)',
  }),
  roleClaim: Schema.String.annotate({ description: 'Role claim' }),
  scope: Schema.String.annotate({ description: 'Scope' }),
  signingAlgorithm: Schema.String.annotate({ description: 'Signing algorithm' }),
  storageLabelClaim: Schema.String.annotate({ description: 'Storage label claim' }),
  storageQuotaClaim: Schema.String.annotate({ description: 'Storage quota claim' }),
  timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Timeout' }),
  tokenEndpointAuthMethod: OAuthTokenEndpointAuthMethodSchema,
})

export type AdminConfigOAuthDtoSchema = Schema.Schema.Type<typeof AdminConfigOAuthDtoSchema>

export const AdminConfigPasskeyDtoSchema = Schema.Struct({
  additionalDomains: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ description: 'Additional domains' }),
  domain: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ description: 'Passkey domain' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigPasskeyDtoSchema = Schema.Schema.Type<typeof AdminConfigPasskeyDtoSchema>

export const AdminConfigPasswordLoginDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigPasswordLoginDtoSchema = Schema.Schema.Type<
  typeof AdminConfigPasswordLoginDtoSchema
>

export const AdminConfigReverseGeocodingDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigReverseGeocodingDtoSchema = Schema.Schema.Type<
  typeof AdminConfigReverseGeocodingDtoSchema
>

export const AdminConfigServerDtoSchema = Schema.Struct({
  externalDomain: Schema.String.annotate({ description: 'External domain' }),
  loginPageMessage: Schema.String.annotate({ description: 'Login page message' }),
  publicUsers: Schema.Boolean.annotate({ description: 'Public users' }),
})

export type AdminConfigServerDtoSchema = Schema.Schema.Type<typeof AdminConfigServerDtoSchema>

export const AdminConfigStorageTemplateDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  hashVerificationEnabled: Schema.Boolean.annotate({ description: 'Hash verification enabled' }),
  template: Schema.String.annotate({ description: 'Template' }),
})

export type AdminConfigStorageTemplateDtoSchema = Schema.Schema.Type<
  typeof AdminConfigStorageTemplateDtoSchema
>

export const AdminConfigTemplateEmailsDtoSchema = Schema.Struct({
  albumInviteTemplate: Schema.String.annotate({ description: 'Album invite template' }),
  albumUpdateTemplate: Schema.String.annotate({ description: 'Album update template' }),
  welcomeTemplate: Schema.String.annotate({ description: 'Welcome template' }),
})

export type AdminConfigTemplateEmailsDtoSchema = Schema.Schema.Type<
  typeof AdminConfigTemplateEmailsDtoSchema
>

export const AdminConfigTemplatesDtoSchema = Schema.Struct({
  email: AdminConfigTemplateEmailsDtoSchema,
})

export type AdminConfigTemplatesDtoSchema = Schema.Schema.Type<typeof AdminConfigTemplatesDtoSchema>

export const AdminConfigThemeDtoSchema = Schema.Struct({
  customCss: Schema.String.annotate({ description: 'Custom CSS for theming' }),
})

export type AdminConfigThemeDtoSchema = Schema.Schema.Type<typeof AdminConfigThemeDtoSchema>

export const AdminConfigTrashDtoSchema = Schema.Struct({
  days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Days' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type AdminConfigTrashDtoSchema = Schema.Schema.Type<typeof AdminConfigTrashDtoSchema>

export const AdminConfigUserDtoSchema = Schema.Struct({
  deleteDelay: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Delete delay' }),
})

export type AdminConfigUserDtoSchema = Schema.Schema.Type<typeof AdminConfigUserDtoSchema>

export const AdminConfigDtoSchema = Schema.Struct({
  backup: AdminConfigBackupsDtoSchema,
  ffmpeg: AdminConfigFFmpegDtoSchema,
  image: AdminConfigImageDtoSchema,
  integrityChecks: AdminConfigIntegrityChecksDtoSchema,
  job: AdminConfigJobDtoSchema,
  library: AdminConfigLibraryDtoSchema,
  logging: AdminConfigLoggingDtoSchema,
  machineLearning: AdminConfigMachineLearningDtoSchema,
  map: AdminConfigMapDtoSchema,
  metadata: AdminConfigMetadataDtoSchema,
  newVersionCheck: AdminConfigNewVersionCheckDtoSchema,
  nightlyTasks: AdminConfigNightlyTasksDtoSchema,
  notifications: AdminConfigNotificationsDtoSchema,
  oauth: AdminConfigOAuthDtoSchema,
  passkey: AdminConfigPasskeyDtoSchema,
  passwordLogin: AdminConfigPasswordLoginDtoSchema,
  reverseGeocoding: AdminConfigReverseGeocodingDtoSchema,
  server: AdminConfigServerDtoSchema,
  storageTemplate: AdminConfigStorageTemplateDtoSchema,
  templates: AdminConfigTemplatesDtoSchema,
  theme: AdminConfigThemeDtoSchema,
  trash: AdminConfigTrashDtoSchema,
  user: AdminConfigUserDtoSchema,
}).annotate({ description: 'Configuration properties that are visible to the admin' })

export type AdminConfigDtoSchema = Schema.Schema.Type<typeof AdminConfigDtoSchema>

export const AdminOnboardingUpdateDtoSchema = Schema.Struct({
  isOnboarded: Schema.Boolean.annotate({ description: 'Is admin onboarded' }),
})

export type AdminOnboardingUpdateDtoSchema = Schema.Schema.Type<
  typeof AdminOnboardingUpdateDtoSchema
>

export const AlbumUserResponseDtoSchema = Schema.Struct({
  role: AlbumUserRoleSchema,
  user: UserResponseDtoSchema,
})

export type AlbumUserResponseDtoSchema = Schema.Schema.Type<typeof AlbumUserResponseDtoSchema>

export const ContributorCountResponseDtoSchema = Schema.Struct({
  assetCount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets contributed' }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type ContributorCountResponseDtoSchema = Schema.Schema.Type<
  typeof ContributorCountResponseDtoSchema
>

export const AssetOrderSchema = Schema.Literals(['asc', 'desc']).annotate({
  description: 'Asset sort order',
})

export type AssetOrderSchema = Schema.Schema.Type<typeof AssetOrderSchema>

export const AlbumResponseDtoSchema = Schema.Struct({
  albumName: Schema.String.annotate({ description: 'Album name' }),
  albumThumbnailAssetId: Schema.NullOr(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Thumbnail asset ID' }),
  albumUsers: Schema.Array(AlbumUserResponseDtoSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'First entry is always the album owner. Second entry is the auth user, if it differs from the owner. The rest are ordered alphabetically.',
    }),
  assetCount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets' }),
  contributorCounts: Schema.optionalKey(Schema.Array(ContributorCountResponseDtoSchema)),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  description: Schema.NullOr(Schema.String).annotate({ description: 'Album description' }),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC representation of (local) end date (latest asset)' }),
  ),
  hasSharedLink: Schema.Boolean.annotate({ description: 'Has shared link' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  isActivityEnabled: Schema.Boolean.annotate({ description: 'Activity feed enabled' }),
  lastModifiedAssetTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last modified asset timestamp' }),
  ),
  order: Schema.optionalKey(AssetOrderSchema),
  shared: Schema.Boolean.annotate({ description: 'Is shared album' }),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC representation of (local) start date (earliest asset)' }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date' }),
})

export type AlbumResponseDtoSchema = Schema.Schema.Type<typeof AlbumResponseDtoSchema>

export const AlbumStatisticsResponseDtoSchema = Schema.Struct({
  notShared: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of non-shared albums' }),
  owned: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of owned albums' }),
  shared: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of shared albums' }),
})

export type AlbumStatisticsResponseDtoSchema = Schema.Schema.Type<
  typeof AlbumStatisticsResponseDtoSchema
>

export const AlbumUserCreateDtoSchema = Schema.Struct({
  role: AlbumUserRoleSchema,
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type AlbumUserCreateDtoSchema = Schema.Schema.Type<typeof AlbumUserCreateDtoSchema>

export const AlbumsAddAssetsDtoSchema = Schema.Struct({
  albumIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Album IDs' }),
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs' }),
})

export type AlbumsAddAssetsDtoSchema = Schema.Schema.Type<typeof AlbumsAddAssetsDtoSchema>

export const BulkIdErrorReasonSchema = Schema.Literals([
  'duplicate',
  'no_permission',
  'not_found',
  'unknown',
  'validation',
]).annotate({ description: 'Error reason' })

export type BulkIdErrorReasonSchema = Schema.Schema.Type<typeof BulkIdErrorReasonSchema>

export const AlbumsAddAssetsResponseDtoSchema = Schema.Struct({
  error: Schema.optionalKey(BulkIdErrorReasonSchema),
  success: Schema.Boolean.annotate({ description: 'Operation success' }),
})

export type AlbumsAddAssetsResponseDtoSchema = Schema.Schema.Type<
  typeof AlbumsAddAssetsResponseDtoSchema
>

export const AlbumsResponseSchema = Schema.Struct({ defaultAssetOrder: AssetOrderSchema })

export type AlbumsResponseSchema = Schema.Schema.Type<typeof AlbumsResponseSchema>

export const AlbumsUpdateSchema = Schema.Struct({
  defaultAssetOrder: Schema.optionalKey(AssetOrderSchema),
}).annotate({ description: 'Album preferences' })

export type AlbumsUpdateSchema = Schema.Schema.Type<typeof AlbumsUpdateSchema>

export const PermissionSchema = Schema.Literals([
  'all',
  'activity.create',
  'activity.read',
  'activity.update',
  'activity.delete',
  'activity.statistics',
  'apiKey.create',
  'apiKey.read',
  'apiKey.update',
  'apiKey.delete',
  'apiKey.rotate',
  'asset.read',
  'asset.update',
  'asset.delete',
  'asset.statistics',
  'asset.share',
  'asset.view',
  'asset.download',
  'asset.upload',
  'asset.copy',
  'asset.derive',
  'assetFile.read',
  'assetFile.delete',
  'assetFile.download',
  'asset.edit.get',
  'asset.edit.create',
  'asset.edit.delete',
  'album.create',
  'album.read',
  'album.update',
  'album.delete',
  'album.statistics',
  'album.share',
  'album.download',
  'albumAsset.create',
  'albumAsset.delete',
  'albumUser.create',
  'albumUser.update',
  'albumUser.delete',
  'auth.changePassword',
  'authDevice.delete',
  'archive.read',
  'backup.list',
  'backup.download',
  'backup.upload',
  'backup.delete',
  'clusterGroup.read',
  'clusterGroup.leave',
  'clusterGroup.admin',
  'clusterGroupRequest.create',
  'clusterGroupRequest.read',
  'clusterGroupRequest.delete',
  'adminConfig.read',
  'adminConfig.update',
  'userConfig.read',
  'duplicate.read',
  'duplicate.delete',
  'face.create',
  'face.read',
  'face.update',
  'face.delete',
  'folder.read',
  'job.create',
  'job.read',
  'library.create',
  'library.read',
  'library.update',
  'library.delete',
  'library.statistics',
  'timeline.read',
  'timeline.download',
  'maintenance',
  'map.read',
  'map.search',
  'memory.create',
  'memory.read',
  'memory.update',
  'memory.delete',
  'memory.statistics',
  'memoryAsset.create',
  'memoryAsset.delete',
  'notification.create',
  'notification.read',
  'notification.update',
  'notification.delete',
  'partner.create',
  'partner.read',
  'partner.update',
  'partner.delete',
  'passkey.read',
  'passkey.update',
  'passkey.delete',
  'person.create',
  'person.read',
  'person.update',
  'person.delete',
  'person.statistics',
  'person.merge',
  'person.reassign',
  'pinCode.create',
  'pinCode.update',
  'pinCode.delete',
  'plugin.create',
  'plugin.read',
  'plugin.update',
  'plugin.delete',
  'server.about',
  'server.apkLinks',
  'server.storage',
  'server.statistics',
  'server.versionCheck',
  'serverLicense.read',
  'serverLicense.update',
  'serverLicense.delete',
  'session.create',
  'session.read',
  'session.update',
  'session.delete',
  'session.lock',
  'sharedLink.create',
  'sharedLink.read',
  'sharedLink.update',
  'sharedLink.delete',
  'stack.create',
  'stack.read',
  'stack.update',
  'stack.delete',
  'sync.stream',
  'syncCheckpoint.read',
  'syncCheckpoint.update',
  'syncCheckpoint.delete',
  'systemConfig.read',
  'systemConfig.update',
  'systemMetadata.read',
  'systemMetadata.update',
  'tag.create',
  'tag.read',
  'tag.update',
  'tag.delete',
  'tag.asset',
  'user.read',
  'user.update',
  'userLicense.create',
  'userLicense.read',
  'userLicense.update',
  'userLicense.delete',
  'userOnboarding.read',
  'userOnboarding.update',
  'userOnboarding.delete',
  'userPreference.read',
  'userPreference.update',
  'userProfileImage.create',
  'userProfileImage.read',
  'userProfileImage.update',
  'userProfileImage.delete',
  'queue.read',
  'queue.update',
  'queueJob.create',
  'queueJob.read',
  'queueJob.update',
  'queueJob.delete',
  'workflow.create',
  'workflow.read',
  'workflow.update',
  'workflow.delete',
  'workflow.logs',
  'adminUser.create',
  'adminUser.read',
  'adminUser.update',
  'adminUser.delete',
  'adminSession.read',
  'adminAuth.unlinkAll',
]).annotate({ description: 'List of permissions' })

export type PermissionSchema = Schema.Schema.Type<typeof PermissionSchema>

export const ApiKeyCreateDtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'API key name' })),
  permissions: Schema.Array(PermissionSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of permissions' }),
})

export type ApiKeyCreateDtoSchema = Schema.Schema.Type<typeof ApiKeyCreateDtoSchema>

export const ApiKeyResponseDtoSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'API key ID' }),
  name: Schema.String.annotate({ description: 'API key name' }),
  permissions: Schema.Array(PermissionSchema).annotate({ description: 'List of permissions' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type ApiKeyResponseDtoSchema = Schema.Schema.Type<typeof ApiKeyResponseDtoSchema>

export const ApiKeyCreateResponseDtoSchema = Schema.Struct({
  apiKey: ApiKeyResponseDtoSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'API key ID' }),
  name: Schema.String.annotate({ description: 'API key name' }),
  permissions: Schema.Array(PermissionSchema).annotate({ description: 'List of permissions' }),
  secret: Schema.String.annotate({ description: 'API key secret (only shown once)' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type ApiKeyCreateResponseDtoSchema = Schema.Schema.Type<typeof ApiKeyCreateResponseDtoSchema>

export const ApiKeyUpdateDtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'API key name' })),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'List of permissions' }),
  ),
})

export type ApiKeyUpdateDtoSchema = Schema.Schema.Type<typeof ApiKeyUpdateDtoSchema>

export const AssetBulkDeleteDtoSchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Force delete even if in use' }),
  ),
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'IDs to process' }),
})

export type AssetBulkDeleteDtoSchema = Schema.Schema.Type<typeof AssetBulkDeleteDtoSchema>

export const AssetVisibilitySchema = Schema.Literals([
  'archive',
  'timeline',
  'hidden',
  'locked',
]).annotate({ description: 'Asset visibility' })

export type AssetVisibilitySchema = Schema.Schema.Type<typeof AssetVisibilitySchema>

export const AssetBulkUpdateDtoSchema = Schema.Struct({
  dateTimeOriginal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Original date and time' }),
  ),
  dateTimeRelative: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Relative time offset in minutes' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Asset description' }),
  ),
  duplicateId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Duplicate ID' }),
  ),
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs to update' }),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Mark as favorite' })),
  latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-90),
      Schema.isLessThanOrEqualTo(90),
    ).annotate({ description: 'Latitude coordinate' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-180),
      Schema.isLessThanOrEqualTo(180),
    ).annotate({ description: 'Longitude coordinate' }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(5),
      ),
    ).annotate({
      description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time zone (IANA timezone)' }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema),
})

export type AssetBulkUpdateDtoSchema = Schema.Schema.Type<typeof AssetBulkUpdateDtoSchema>

export const AssetBulkUploadCheckItemSchema = Schema.Struct({
  checksum: Schema.String.annotate({ description: 'Base64 or hex encoded SHA1 hash' }),
  id: Schema.String.annotate({
    description:
      'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
  }),
})

export type AssetBulkUploadCheckItemSchema = Schema.Schema.Type<
  typeof AssetBulkUploadCheckItemSchema
>

export const AssetBulkUploadCheckDtoSchema = Schema.Struct({
  assets: Schema.Array(AssetBulkUploadCheckItemSchema).annotate({ description: 'Assets to check' }),
})

export type AssetBulkUploadCheckDtoSchema = Schema.Schema.Type<typeof AssetBulkUploadCheckDtoSchema>

export const AssetUploadActionSchema = Schema.Literals(['accept', 'reject']).annotate({
  description: 'Upload action',
})

export type AssetUploadActionSchema = Schema.Schema.Type<typeof AssetUploadActionSchema>

export const AssetRejectReasonSchema = Schema.Literals([
  'duplicate',
  'unsupported-format',
]).annotate({ description: 'Rejection reason if rejected' })

export type AssetRejectReasonSchema = Schema.Schema.Type<typeof AssetRejectReasonSchema>

export const AssetBulkUploadCheckResultSchema = Schema.Struct({
  action: AssetUploadActionSchema,
  assetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Existing asset ID if duplicate' }),
  ),
  id: Schema.String.annotate({
    description: 'Client-side identifier echoed from the request to match results to inputs',
  }),
  isTrashed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether existing asset is trashed' }),
  ),
  reason: Schema.optionalKey(AssetRejectReasonSchema),
})

export type AssetBulkUploadCheckResultSchema = Schema.Schema.Type<
  typeof AssetBulkUploadCheckResultSchema
>

export const AssetBulkUploadCheckResponseDtoSchema = Schema.Struct({
  results: Schema.Array(AssetBulkUploadCheckResultSchema).annotate({
    description: 'Upload check results',
  }),
})

export type AssetBulkUploadCheckResponseDtoSchema = Schema.Schema.Type<
  typeof AssetBulkUploadCheckResponseDtoSchema
>

export const AssetCopyDtoSchema = Schema.Struct({
  albums: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Copy album associations',
  }),
  favorite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Copy favorite status',
  }),
  sharedLinks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Copy shared links',
  }),
  sidecar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Copy sidecar file',
  }),
  sourceId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Source asset ID' }),
  stack: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Copy stack association',
  }),
  targetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Target asset ID' }),
})

export type AssetCopyDtoSchema = Schema.Schema.Type<typeof AssetCopyDtoSchema>

export const AssetEditActionSchema = Schema.Literals(['crop', 'rotate', 'mirror']).annotate({
  description: 'Type of edit action to perform',
})

export type AssetEditActionSchema = Schema.Schema.Type<typeof AssetEditActionSchema>

export const CropParametersSchema = Schema.Struct({
  height: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Height of the crop' }),
  width: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Width of the crop' }),
  x: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Top-Left X coordinate of crop' }),
  y: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Top-Left Y coordinate of crop' }),
})

export type CropParametersSchema = Schema.Schema.Type<typeof CropParametersSchema>

export const RotateParametersSchema = Schema.Struct({
  angle: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(270),
  ).annotate({ description: 'Rotation angle in degrees' }),
})

export type RotateParametersSchema = Schema.Schema.Type<typeof RotateParametersSchema>

export const MirrorAxisSchema = Schema.Literals(['horizontal', 'vertical']).annotate({
  description: 'Axis to mirror along',
})

export type MirrorAxisSchema = Schema.Schema.Type<typeof MirrorAxisSchema>

export const MirrorParametersSchema = Schema.Struct({ axis: MirrorAxisSchema })

export type MirrorParametersSchema = Schema.Schema.Type<typeof MirrorParametersSchema>

export const AssetEditActionItemDtoSchema = Schema.Struct({
  action: AssetEditActionSchema,
  parameters: Schema.Union([
    CropParametersSchema,
    RotateParametersSchema,
    MirrorParametersSchema,
  ]).annotate({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
})

export type AssetEditActionItemDtoSchema = Schema.Schema.Type<typeof AssetEditActionItemDtoSchema>

export const AssetEditActionItemResponseDtoSchema = Schema.Struct({
  action: AssetEditActionSchema,
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset edit ID' }),
  parameters: Schema.Union([
    CropParametersSchema,
    RotateParametersSchema,
    MirrorParametersSchema,
  ]).annotate({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
})

export type AssetEditActionItemResponseDtoSchema = Schema.Schema.Type<
  typeof AssetEditActionItemResponseDtoSchema
>

export const AssetEditsCreateDtoSchema = Schema.Struct({
  edits: Schema.Array(AssetEditActionItemDtoSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
})

export type AssetEditsCreateDtoSchema = Schema.Schema.Type<typeof AssetEditsCreateDtoSchema>

export const AssetEditsResponseDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID these edits belong to' }),
  edits: Schema.Array(AssetEditActionItemResponseDtoSchema).annotate({
    description: 'List of edit actions applied to the asset',
  }),
})

export type AssetEditsResponseDtoSchema = Schema.Schema.Type<typeof AssetEditsResponseDtoSchema>

export const AssetFaceCreateDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  height: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Face bounding box height' }),
  imageHeight: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image height in pixels' }),
  imageWidth: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image width in pixels' }),
  personId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Person ID' }),
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'User ID' }),
  ),
  width: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Face bounding box width' }),
  x: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Face bounding box X coordinate' }),
  y: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Face bounding box Y coordinate' }),
})

export type AssetFaceCreateDtoSchema = Schema.Schema.Type<typeof AssetFaceCreateDtoSchema>

export const AssetFaceDeleteDtoSchema = Schema.Struct({
  force: Schema.Boolean.annotate({ description: 'Force delete even if person has other faces' }),
})

export type AssetFaceDeleteDtoSchema = Schema.Schema.Type<typeof AssetFaceDeleteDtoSchema>

export const PersonUserRoleSchema = Schema.Literals(['read', 'write', 'admin']).annotate({
  description: 'Levels of access for managing people resources on behalf of another user.',
})

export type PersonUserRoleSchema = Schema.Schema.Type<typeof PersonUserRoleSchema>

export const PersonOtherResponseDtoSchema = Schema.Struct({
  birthDate: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
  role: PersonUserRoleSchema,
  sharedById: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PersonOtherResponseDtoSchema = Schema.Schema.Type<typeof PersonOtherResponseDtoSchema>

export const PeopleUserResponseDtoSchema = Schema.Struct({
  avatarColor: UserAvatarColorSchema,
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Profile change date' }),
  profileImagePath: Schema.NullOr(Schema.String).annotate({ description: 'Profile image path' }),
  role: PersonUserRoleSchema.annotate({ description: 'Access role' }),
})

export type PeopleUserResponseDtoSchema = Schema.Schema.Type<typeof PeopleUserResponseDtoSchema>

export const PersonResponseDtoSchema = Schema.Struct({
  birthDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({ description: 'Person date of birth' }),
  color: Schema.optionalKey(Schema.String.annotate({ description: 'Person color (hex)' })),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Person ID' }),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is favorite' })),
  isHidden: Schema.Boolean.annotate({ description: 'Is hidden' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'Person name' }),
  otherPeople: Schema.Array(PersonOtherResponseDtoSchema),
  sharedBy: Schema.Array(PeopleUserResponseDtoSchema).annotate({
    description: 'Users that gave the current user access to this person',
  }),
  sharedWith: Schema.Array(PeopleUserResponseDtoSchema).annotate({
    description: 'Users the current user gave access to this person',
  }),
  thumbnailPath: Schema.NullOr(Schema.String).annotate({ description: 'Thumbnail path' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last update date' }),
  ),
})

export type PersonResponseDtoSchema = Schema.Schema.Type<typeof PersonResponseDtoSchema>

export const SourceTypeSchema = Schema.Literals(['machine-learning', 'exif', 'manual']).annotate({
  description: 'Face detection source type',
})

export type SourceTypeSchema = Schema.Schema.Type<typeof SourceTypeSchema>

export const AssetFaceResponseDtoSchema = Schema.Struct({
  boundingBoxX1: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box X1 coordinate' }),
  boundingBoxX2: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box X2 coordinate' }),
  boundingBoxY1: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box Y1 coordinate' }),
  boundingBoxY2: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box Y2 coordinate' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Face ID' }),
  imageHeight: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image height in pixels' }),
  imageWidth: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image width in pixels' }),
  person: Schema.Union([PersonResponseDtoSchema, Schema.Null]),
  sourceType: Schema.optionalKey(SourceTypeSchema),
}).annotate({ description: 'Asset face with person' })

export type AssetFaceResponseDtoSchema = Schema.Schema.Type<typeof AssetFaceResponseDtoSchema>

export const AssetFaceUpdateItemSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  personId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Person ID' }),
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'User ID' }),
  ),
})

export type AssetFaceUpdateItemSchema = Schema.Schema.Type<typeof AssetFaceUpdateItemSchema>

export const AssetFaceUpdateDtoSchema = Schema.Struct({
  data: Schema.Array(AssetFaceUpdateItemSchema).annotate({ description: 'Face update items' }),
})

export type AssetFaceUpdateDtoSchema = Schema.Schema.Type<typeof AssetFaceUpdateDtoSchema>

export const AssetFileTypeSchema = Schema.Literals([
  'fullsize',
  'preview',
  'thumbnail',
  'sidecar',
  'encoded_video',
]).annotate({ description: 'Type of file' })

export type AssetFileTypeSchema = Schema.Schema.Type<typeof AssetFileTypeSchema>

export const AssetFileResponseDtoSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset file ID' }),
  isEdited: Schema.Boolean.annotate({ description: 'The file was generated from an edit' }),
  isProgressive: Schema.Boolean.annotate({
    description: 'The file is a progressively encoded JPEG',
  }),
  isTransparent: Schema.Boolean.annotate({ description: 'The file is transparent' }),
  path: Schema.String.annotate({ description: 'File path' }),
  type: AssetFileTypeSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type AssetFileResponseDtoSchema = Schema.Schema.Type<typeof AssetFileResponseDtoSchema>

export const AssetIdErrorReasonSchema = Schema.Literals([
  'duplicate',
  'no_permission',
  'not_found',
]).annotate({ description: 'Error reason if failed' })

export type AssetIdErrorReasonSchema = Schema.Schema.Type<typeof AssetIdErrorReasonSchema>

export const AssetIdsDtoSchema = Schema.Struct({
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs' }),
})

export type AssetIdsDtoSchema = Schema.Schema.Type<typeof AssetIdsDtoSchema>

export const AssetIdsResponseDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  error: Schema.optionalKey(AssetIdErrorReasonSchema),
  success: Schema.Boolean.annotate({ description: 'Whether operation succeeded' }),
})

export type AssetIdsResponseDtoSchema = Schema.Schema.Type<typeof AssetIdsResponseDtoSchema>

export const AssetJobNameSchema = Schema.Literals([
  'refresh-faces',
  'refresh-metadata',
  'regenerate-thumbnail',
  'transcode-video',
]).annotate({ description: 'Job name' })

export type AssetJobNameSchema = Schema.Schema.Type<typeof AssetJobNameSchema>

export const AssetJobsDtoSchema = Schema.Struct({
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs' }),
  name: AssetJobNameSchema,
})

export type AssetJobsDtoSchema = Schema.Schema.Type<typeof AssetJobsDtoSchema>

export const AssetMetadataUpsertItemDtoSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Metadata key' }),
  value: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Metadata value (object)',
  }),
})

export type AssetMetadataUpsertItemDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataUpsertItemDtoSchema
>

export const AssetMediaCreateDtoSchema = Schema.Struct({
  assetData: Schema.instanceOf(File).annotate({ description: 'Asset file data' }),
  duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Duration in milliseconds (for videos)' }),
  ),
  fileCreatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'File creation date',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  fileModifiedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'File modification date',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'Filename' })),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Mark as favorite' })),
  livePhotoVideoId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Live photo video ID' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Array(AssetMetadataUpsertItemDtoSchema).annotate({
      description: 'Asset metadata items',
    }),
  ),
  sidecarData: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Sidecar file data' }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema),
})

export type AssetMediaCreateDtoSchema = Schema.Schema.Type<typeof AssetMediaCreateDtoSchema>

export const AssetMediaStatusSchema = Schema.Literals(['created', 'duplicate']).annotate({
  description: 'Upload status',
})

export type AssetMediaStatusSchema = Schema.Schema.Type<typeof AssetMediaStatusSchema>

export const AssetMediaResponseDtoSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset media ID' }),
  status: AssetMediaStatusSchema,
})

export type AssetMediaResponseDtoSchema = Schema.Schema.Type<typeof AssetMediaResponseDtoSchema>

export const AssetMediaSizeSchema = Schema.Literals(['fullsize', 'preview', 'thumbnail']).annotate({
  description: 'Asset media size',
})

export type AssetMediaSizeSchema = Schema.Schema.Type<typeof AssetMediaSizeSchema>

export const AssetMetadataBulkDeleteItemDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  key: Schema.String.annotate({ description: 'Metadata key' }),
})

export type AssetMetadataBulkDeleteItemDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataBulkDeleteItemDtoSchema
>

export const AssetMetadataBulkDeleteDtoSchema = Schema.Struct({
  items: Schema.Array(AssetMetadataBulkDeleteItemDtoSchema).annotate({
    description: 'Metadata items to delete',
  }),
})

export type AssetMetadataBulkDeleteDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataBulkDeleteDtoSchema
>

export const AssetMetadataBulkResponseDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  key: Schema.String.annotate({ description: 'Metadata key' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  value: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Metadata value (object)',
  }),
})

export type AssetMetadataBulkResponseDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataBulkResponseDtoSchema
>

export const AssetMetadataBulkUpsertItemDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  key: Schema.String.annotate({ description: 'Metadata key' }),
  value: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Metadata value (object)',
  }),
})

export type AssetMetadataBulkUpsertItemDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataBulkUpsertItemDtoSchema
>

export const AssetMetadataBulkUpsertDtoSchema = Schema.Struct({
  items: Schema.Array(AssetMetadataBulkUpsertItemDtoSchema).annotate({
    description: 'Metadata items to upsert',
  }),
})

export type AssetMetadataBulkUpsertDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataBulkUpsertDtoSchema
>

export const AssetMetadataResponseDtoSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Metadata key' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  value: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Metadata value (object)',
  }),
})

export type AssetMetadataResponseDtoSchema = Schema.Schema.Type<
  typeof AssetMetadataResponseDtoSchema
>

export const AssetMetadataUpsertDtoSchema = Schema.Struct({
  items: Schema.Array(AssetMetadataUpsertItemDtoSchema).annotate({
    description: 'Metadata items to upsert',
  }),
})

export type AssetMetadataUpsertDtoSchema = Schema.Schema.Type<typeof AssetMetadataUpsertDtoSchema>

export const AssetOcrResponseDtoSchema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ),
  boxScore: Schema.Number.annotate({ description: 'Confidence score for text detection box' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ),
  text: Schema.String.annotate({ description: 'Recognized text' }),
  textScore: Schema.Number.annotate({ description: 'Confidence score for text recognition' }),
  x1: Schema.Number.annotate({ description: 'Normalized x coordinate of box corner 1 (0-1)' }),
  x2: Schema.Number.annotate({ description: 'Normalized x coordinate of box corner 2 (0-1)' }),
  x3: Schema.Number.annotate({ description: 'Normalized x coordinate of box corner 3 (0-1)' }),
  x4: Schema.Number.annotate({ description: 'Normalized x coordinate of box corner 4 (0-1)' }),
  y1: Schema.Number.annotate({ description: 'Normalized y coordinate of box corner 1 (0-1)' }),
  y2: Schema.Number.annotate({ description: 'Normalized y coordinate of box corner 2 (0-1)' }),
  y3: Schema.Number.annotate({ description: 'Normalized y coordinate of box corner 3 (0-1)' }),
  y4: Schema.Number.annotate({ description: 'Normalized y coordinate of box corner 4 (0-1)' }),
})

export type AssetOcrResponseDtoSchema = Schema.Schema.Type<typeof AssetOcrResponseDtoSchema>

export const AssetOrderBySchema = Schema.Literals(['takenAt', 'createdAt']).annotate({
  description: 'Asset sorting property',
})

export type AssetOrderBySchema = Schema.Schema.Type<typeof AssetOrderBySchema>

export const ExifResponseDtoSchema = Schema.Struct({
  city: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'City name' }),
  country: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Country name' }),
  dateTimeOriginal: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Original date/time' }),
  description: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Image description' }),
  exifImageHeight: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Image height in pixels' }),
  exifImageWidth: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Image width in pixels' }),
  exposureTime: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Exposure time' }),
  fNumber: Schema.NullOr(Schema.Number)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'F-number (aperture)' }),
  fileSizeInByte: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'File size in bytes' }),
  focalLength: Schema.NullOr(Schema.Number)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Focal length in mm' }),
  iso: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'ISO sensitivity' }),
  latitude: Schema.NullOr(Schema.Number)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'GPS latitude' }),
  lensModel: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Lens model' }),
  longitude: Schema.NullOr(Schema.Number)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'GPS longitude' }),
  make: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Camera make' }),
  model: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Camera model' }),
  modifyDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Modification date/time' }),
  orientation: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Image orientation' }),
  projectionType: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Projection type' }),
  rating: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Rating' }),
  state: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'State/province name' }),
  timeZone: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({ description: 'Time zone' }),
}).annotate({ description: 'EXIF response' })

export type ExifResponseDtoSchema = Schema.Schema.Type<typeof ExifResponseDtoSchema>

export const AssetStackResponseDtoSchema = Schema.Struct({
  assetCount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets in stack' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Stack ID' }),
  primaryAssetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Primary asset ID' }),
})

export type AssetStackResponseDtoSchema = Schema.Schema.Type<typeof AssetStackResponseDtoSchema>

export const TagResponseDtoSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ description: 'Tag color (hex)' })),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Tag ID' }),
  name: Schema.String.annotate({ description: 'Tag name' }),
  parentId: Schema.optionalKey(Schema.String.annotate({ description: 'Parent tag ID' })),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date' }),
  value: Schema.String.annotate({ description: 'Tag value (full path)' }),
})

export type TagResponseDtoSchema = Schema.Schema.Type<typeof TagResponseDtoSchema>

export const AssetTypeEnumSchema = Schema.Literals(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER']).annotate({
  description: 'Asset type',
})

export type AssetTypeEnumSchema = Schema.Schema.Type<typeof AssetTypeEnumSchema>

export const AssetResponseDtoSchema = Schema.Struct({
  checksum: Schema.String.annotate({ description: 'Base64 encoded SHA1 hash' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC timestamp when the asset was originally uploaded to Immich.',
  }),
  duplicateId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Duplicate group ID' }),
  ),
  duration: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ).annotate({ description: 'Video/gif duration in milliseconds (null for static images)' }),
  exifInfo: Schema.optionalKey(ExifResponseDtoSchema),
  fileCreatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The actual UTC timestamp when the file was created/captured, preserving timezone information. This is the authoritative timestamp for chronological sorting within timeline groups. Combined with timezone data, this can be used to determine the exact moment the photo was taken.',
  }),
  fileModifiedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC timestamp when the file was last modified on the filesystem. This reflects the last time the physical file was changed, which may be different from when the photo was originally taken.',
  }),
  hasMetadata: Schema.Boolean.annotate({ description: 'Whether asset has metadata' }),
  height: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Asset height' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  isArchived: Schema.Boolean.annotate({ description: 'Is archived' }),
  isEdited: Schema.Boolean.annotate({ description: 'Is edited' }),
  isFavorite: Schema.Boolean.annotate({ description: 'Is favorite' }),
  isOffline: Schema.Boolean.annotate({ description: 'Is offline' }),
  isTrashed: Schema.Boolean.annotate({ description: 'Is trashed' }),
  libraryId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Library ID' }),
  ),
  livePhotoVideoId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Live photo video ID' }),
  ),
  localDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The local date and time when the photo/video was taken, derived from EXIF metadata. This represents the photographer\'s local time regardless of timezone, stored as a timezone-agnostic timestamp. Used for timeline grouping by "local" days and months.',
  }),
  originalFileName: Schema.String.annotate({ description: 'Original file name' }),
  originalMimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Original MIME type' }),
  ),
  originalPath: Schema.String.annotate({ description: 'Original file path' }),
  owner: Schema.optionalKey(UserResponseDtoSchema),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner user ID' }),
  people: Schema.optionalKey(Schema.Array(PersonResponseDtoSchema)),
  stack: Schema.optionalKey(Schema.Union([AssetStackResponseDtoSchema, Schema.Null])),
  tags: Schema.optionalKey(Schema.Array(TagResponseDtoSchema)),
  thumbhash: Schema.NullOr(Schema.String).annotate({
    description:
      'Thumbhash for thumbnail generation (base64) also used as the c query param for thumbnail cache busting.',
  }),
  type: AssetTypeEnumSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC timestamp when the asset record was last updated in the database. This is automatically maintained by the database and reflects when any field in the asset was last modified.',
  }),
  visibility: AssetVisibilitySchema,
  width: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Asset width' }),
})

export type AssetResponseDtoSchema = Schema.Schema.Type<typeof AssetResponseDtoSchema>

export const AssetStatsResponseDtoSchema = Schema.Struct({
  images: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of images' }),
  total: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of assets' }),
  videos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of videos' }),
})

export type AssetStatsResponseDtoSchema = Schema.Schema.Type<typeof AssetStatsResponseDtoSchema>

export const AuthCodeCreateDtoSchema = Schema.Struct({
  codeChallenge: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{43}$/)).annotate({
    description: 'PKCE code challenge (S256, base64url)',
  }),
})

export type AuthCodeCreateDtoSchema = Schema.Schema.Type<typeof AuthCodeCreateDtoSchema>

export const AuthCodeExchangeDtoSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'One-time code' }),
  codeVerifier: Schema.String.check(
    Schema.isBase64Url(),
    Schema.isPattern(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/),
    Schema.makeFilter((input) => [...input].length >= 43, {
      expected: 'a string of at least 43 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'PKCE code verifier (base64url)' }),
})

export type AuthCodeExchangeDtoSchema = Schema.Schema.Type<typeof AuthCodeExchangeDtoSchema>

export const AuthCodeResponseDtoSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'One-time code' }),
})

export type AuthCodeResponseDtoSchema = Schema.Schema.Type<typeof AuthCodeResponseDtoSchema>

export const AuthStatusResponseDtoSchema = Schema.Struct({
  expiresAt: Schema.optionalKey(Schema.String.annotate({ description: 'Session expiration date' })),
  isElevated: Schema.Boolean.annotate({ description: 'Is elevated session' }),
  password: Schema.Boolean.annotate({ description: 'Has password set' }),
  pinCode: Schema.Boolean.annotate({ description: 'Has PIN code set' }),
  pinExpiresAt: Schema.optionalKey(Schema.String.annotate({ description: 'PIN expiration date' })),
})

export type AuthStatusResponseDtoSchema = Schema.Schema.Type<typeof AuthStatusResponseDtoSchema>

export const AvatarUpdateSchema = Schema.Struct({
  color: Schema.optionalKey(UserAvatarColorSchema),
})

export type AvatarUpdateSchema = Schema.Schema.Type<typeof AvatarUpdateSchema>

export const BoolFilterSchema = Schema.Struct({ eq: Schema.Boolean })

export type BoolFilterSchema = Schema.Schema.Type<typeof BoolFilterSchema>

export const BulkIdResponseDtoSchema = Schema.Struct({
  error: Schema.optionalKey(BulkIdErrorReasonSchema),
  errorMessage: Schema.optionalKey(Schema.String),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'ID' }),
  success: Schema.Boolean.annotate({ description: 'Whether operation succeeded' }),
})

export type BulkIdResponseDtoSchema = Schema.Schema.Type<typeof BulkIdResponseDtoSchema>

export const BulkIdsDtoSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'IDs to process' }),
})

export type BulkIdsDtoSchema = Schema.Schema.Type<typeof BulkIdsDtoSchema>

export const CalendarHeatmapResponseDtoSchema = Schema.Struct({
  from: Schema.String.annotate({
    description: 'Start date in UTC',
    jsonSchemaExamples: ['2024-01-01'],
  }),
  series: Schema.Array(
    Schema.Struct({
      count: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9007199254740991),
      ).annotate({ description: 'Activity count' }),
      date: Schema.String.annotate({
        description: 'Date in UTC',
        jsonSchemaExamples: ['2024-01-01'],
      }),
    }),
  ),
  to: Schema.String.annotate({
    description: 'End date in UTC',
    jsonSchemaExamples: ['2024-12-31'],
  }),
  totalCount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total activity count over the period' }),
})

export type CalendarHeatmapResponseDtoSchema = Schema.Schema.Type<
  typeof CalendarHeatmapResponseDtoSchema
>

export const CalendarHeatmapTypeSchema = Schema.Literals(['Upload', 'Taken']).annotate({
  description: 'Type of calendar heatmap',
})

export type CalendarHeatmapTypeSchema = Schema.Schema.Type<typeof CalendarHeatmapTypeSchema>

export const CastResponseSchema = Schema.Struct({
  gCastEnabled: Schema.Boolean.annotate({ description: 'Whether Google Cast is enabled' }),
})

export type CastResponseSchema = Schema.Schema.Type<typeof CastResponseSchema>

export const CastUpdateSchema = Schema.Struct({
  gCastEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Google Cast is enabled' }),
  ),
})

export type CastUpdateSchema = Schema.Schema.Type<typeof CastUpdateSchema>

export const ChangePasswordDtoSchema = Schema.Struct({
  invalidateSessions: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Invalidate all other sessions' }),
  newPassword: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
  ).annotate({ description: 'New password (min 8 characters)', jsonSchemaExamples: ['password'] }),
  password: Schema.String.annotate({
    description: 'Current password',
    jsonSchemaExamples: ['password'],
  }),
})

export type ChangePasswordDtoSchema = Schema.Schema.Type<typeof ChangePasswordDtoSchema>

export const ClusterGroupRequestCreateDtoSchema = Schema.Struct({
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User to invite into the cluster group' }),
})

export type ClusterGroupRequestCreateDtoSchema = Schema.Schema.Type<
  typeof ClusterGroupRequestCreateDtoSchema
>

export const ClusterGroupRequestResponseDtoSchema = Schema.Struct({
  clusterGroupId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Cluster group the user is invited to join' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Request ID' }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User the request was created for' }),
})

export type ClusterGroupRequestResponseDtoSchema = Schema.Schema.Type<
  typeof ClusterGroupRequestResponseDtoSchema
>

export const CreateAlbumDtoSchema = Schema.Struct({
  albumName: Schema.String.annotate({ description: 'Album name' }),
  albumUsers: Schema.optionalKey(
    Schema.Array(AlbumUserCreateDtoSchema).annotate({ description: 'Album users' }),
  ),
  assetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Initial asset IDs' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Album description' }),
  ),
})

export type CreateAlbumDtoSchema = Schema.Schema.Type<typeof CreateAlbumDtoSchema>

export const CreateLibraryDtoSchema = Schema.Struct({
  exclusionPatterns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Exclusion patterns (max 128)' }),
  ),
  importPaths: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Import paths (max 128)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Library name' }),
  ),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner user ID' }),
})

export type CreateLibraryDtoSchema = Schema.Schema.Type<typeof CreateLibraryDtoSchema>

export const CreateProfileImageDtoSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'Profile image file' }),
})

export type CreateProfileImageDtoSchema = Schema.Schema.Type<typeof CreateProfileImageDtoSchema>

export const CreateProfileImageResponseDtoSchema = Schema.Struct({
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Profile image change date',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  profileImagePath: Schema.String.annotate({ description: 'Profile image file path' }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type CreateProfileImageResponseDtoSchema = Schema.Schema.Type<
  typeof CreateProfileImageResponseDtoSchema
>

export const DatabaseBackupDeleteDtoSchema = Schema.Struct({
  backups: Schema.Array(Schema.String).annotate({ description: 'Backup filenames to delete' }),
})

export type DatabaseBackupDeleteDtoSchema = Schema.Schema.Type<typeof DatabaseBackupDeleteDtoSchema>

export const DatabaseBackupDtoSchema = Schema.Struct({
  filename: Schema.String.annotate({ description: 'Backup filename' }),
  filesize: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Backup file size' }),
  timezone: Schema.String.annotate({ description: 'Backup timezone' }),
})

export type DatabaseBackupDtoSchema = Schema.Schema.Type<typeof DatabaseBackupDtoSchema>

export const DatabaseBackupListResponseDtoSchema = Schema.Struct({
  backups: Schema.Array(DatabaseBackupDtoSchema).annotate({ description: 'List of backups' }),
})

export type DatabaseBackupListResponseDtoSchema = Schema.Schema.Type<
  typeof DatabaseBackupListResponseDtoSchema
>

export const DatabaseBackupUploadDtoSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Database backup file' }),
  ),
})

export type DatabaseBackupUploadDtoSchema = Schema.Schema.Type<typeof DatabaseBackupUploadDtoSchema>

export const DateFilterSchema = Schema.Struct({
  eq: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  gt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  lt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  ne: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type DateFilterSchema = Schema.Schema.Type<typeof DateFilterSchema>

export const DateFilterNullableSchema = Schema.Struct({
  eq: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  gt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  gte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  lt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  lte: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  ne: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
})

export type DateFilterNullableSchema = Schema.Schema.Type<typeof DateFilterNullableSchema>

export const DownloadArchiveDtoSchema = Schema.Struct({
  archiveName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the archive to download, without extension',
    }),
  ),
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs' }),
  edited: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Download edited asset if available' }),
  ),
})

export type DownloadArchiveDtoSchema = Schema.Schema.Type<typeof DownloadArchiveDtoSchema>

export const DownloadArchiveInfoSchema = Schema.Struct({
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs in this archive' }),
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Archive size in bytes' }),
})

export type DownloadArchiveInfoSchema = Schema.Schema.Type<typeof DownloadArchiveInfoSchema>

export const DownloadInfoDtoSchema = Schema.Struct({
  albumId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Album ID to download' }),
  ),
  archiveSize: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Archive size limit in bytes' }),
  ),
  assetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Asset IDs to download' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'User ID to download assets from' }),
  ),
})

export type DownloadInfoDtoSchema = Schema.Schema.Type<typeof DownloadInfoDtoSchema>

export const DownloadResponseSchema = Schema.Struct({
  archiveSize: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Maximum archive size in bytes' }),
  includeEmbeddedVideos: Schema.Boolean.annotate({
    description: 'Whether to include embedded videos in downloads',
  }),
})

export type DownloadResponseSchema = Schema.Schema.Type<typeof DownloadResponseSchema>

export const DownloadResponseDtoSchema = Schema.Struct({
  archives: Schema.Array(DownloadArchiveInfoSchema).annotate({
    description: 'Archive information',
  }),
  totalSize: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total size in bytes' }),
})

export type DownloadResponseDtoSchema = Schema.Schema.Type<typeof DownloadResponseDtoSchema>

export const DownloadUpdateSchema = Schema.Struct({
  archiveSize: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Maximum archive size in bytes' }),
  ),
  includeEmbeddedVideos: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to include embedded videos in downloads' }),
  ),
})

export type DownloadUpdateSchema = Schema.Schema.Type<typeof DownloadUpdateSchema>

export const DuplicateResolveGroupDtoSchema = Schema.Struct({
  duplicateId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ),
  keepAssetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs to keep' }),
  trashAssetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs to trash or delete' }),
})

export type DuplicateResolveGroupDtoSchema = Schema.Schema.Type<
  typeof DuplicateResolveGroupDtoSchema
>

export const DuplicateResolveDtoSchema = Schema.Struct({
  groups: Schema.Array(DuplicateResolveGroupDtoSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of duplicate groups to resolve' }),
})

export type DuplicateResolveDtoSchema = Schema.Schema.Type<typeof DuplicateResolveDtoSchema>

export const DuplicateResponseDtoSchema = Schema.Struct({
  assets: Schema.Array(AssetResponseDtoSchema).annotate({ description: 'Duplicate assets' }),
  duplicateId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Duplicate group ID' }),
  suggestedKeepAssetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Suggested asset IDs to keep based on file size and EXIF data' }),
})

export type DuplicateResponseDtoSchema = Schema.Schema.Type<typeof DuplicateResponseDtoSchema>

export const EmailNotificationsResponseSchema = Schema.Struct({
  albumInvite: Schema.Boolean.annotate({
    description: 'Whether to receive email notifications for album invites',
  }),
  albumUpdate: Schema.Boolean.annotate({
    description: 'Whether to receive email notifications for album updates',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Whether email notifications are enabled' }),
})

export type EmailNotificationsResponseSchema = Schema.Schema.Type<
  typeof EmailNotificationsResponseSchema
>

export const EmailNotificationsUpdateSchema = Schema.Struct({
  albumInvite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to receive email notifications for album invites',
    }),
  ),
  albumUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to receive email notifications for album updates',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether email notifications are enabled' }),
  ),
})

export type EmailNotificationsUpdateSchema = Schema.Schema.Type<
  typeof EmailNotificationsUpdateSchema
>

export const EmailTemplateSchema = Schema.Literals([
  'test',
  'welcome',
  'reset-password',
  'album-invite',
  'album-update',
]).annotate({ description: 'Email template name' })

export type EmailTemplateSchema = Schema.Schema.Type<typeof EmailTemplateSchema>

export const EnumFilterAssetTypeSchema = Schema.Struct({
  eq: Schema.optionalKey(AssetTypeEnumSchema),
  in: Schema.optionalKey(Schema.Array(AssetTypeEnumSchema).check(Schema.isMinLength(1))),
  ne: Schema.optionalKey(AssetTypeEnumSchema),
  notIn: Schema.optionalKey(Schema.Array(AssetTypeEnumSchema).check(Schema.isMinLength(1))),
})

export type EnumFilterAssetTypeSchema = Schema.Schema.Type<typeof EnumFilterAssetTypeSchema>

export const EnumFilterAssetVisibilitySchema = Schema.Struct({
  eq: Schema.optionalKey(AssetVisibilitySchema),
  in: Schema.optionalKey(Schema.Array(AssetVisibilitySchema).check(Schema.isMinLength(1))),
  ne: Schema.optionalKey(AssetVisibilitySchema),
  notIn: Schema.optionalKey(Schema.Array(AssetVisibilitySchema).check(Schema.isMinLength(1))),
})

export type EnumFilterAssetVisibilitySchema = Schema.Schema.Type<
  typeof EnumFilterAssetVisibilitySchema
>

export const FaceDtoSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Face ID' }),
})

export type FaceDtoSchema = Schema.Schema.Type<typeof FaceDtoSchema>

export const FoldersResponseSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether folders are enabled' }),
  sidebarWeb: Schema.Boolean.annotate({ description: 'Whether folders appear in web sidebar' }),
})

export type FoldersResponseSchema = Schema.Schema.Type<typeof FoldersResponseSchema>

export const FoldersUpdateSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether folders are enabled' }),
  ),
  sidebarWeb: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether folders appear in web sidebar' }),
  ),
})

export type FoldersUpdateSchema = Schema.Schema.Type<typeof FoldersUpdateSchema>

export const IdFilterSchema = Schema.Struct({
  eq: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ),
  ne: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ),
})

export type IdFilterSchema = Schema.Schema.Type<typeof IdFilterSchema>

export const IdFilterNullableSchema = Schema.Struct({
  eq: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  ),
  ne: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ),
  ),
})

export type IdFilterNullableSchema = Schema.Schema.Type<typeof IdFilterNullableSchema>

export const IdsFilterSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).check(Schema.isMinLength(1)),
  ),
  any: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).check(Schema.isMinLength(1)),
  ),
  none: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).check(Schema.isMinLength(1)),
  ),
})

export type IdsFilterSchema = Schema.Schema.Type<typeof IdsFilterSchema>

export const IntegrityReportSchema = Schema.Literals([
  'untracked_file',
  'missing_file',
  'checksum_mismatch',
]).annotate({ description: 'Integrity report type' })

export type IntegrityReportSchema = Schema.Schema.Type<typeof IntegrityReportSchema>

export const IntegrityReportResponseDtoSchema = Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ).annotate({ description: 'Integrity report item id' }),
      path: Schema.String.annotate({ description: 'Integrity report item path' }),
      type: IntegrityReportSchema,
    }),
  ),
  nextCursor: Schema.optionalKey(Schema.String),
})

export type IntegrityReportResponseDtoSchema = Schema.Schema.Type<
  typeof IntegrityReportResponseDtoSchema
>

export const IntegrityReportSummaryResponseDtoSchema = Schema.Struct({
  checksum_mismatch: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ),
  missing_file: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ),
  untracked_file: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ),
})

export type IntegrityReportSummaryResponseDtoSchema = Schema.Schema.Type<
  typeof IntegrityReportSummaryResponseDtoSchema
>

export const ManualJobNameSchema = Schema.Literals([
  'person-cleanup',
  'tag-cleanup',
  'user-cleanup',
  'memory-cleanup',
  'memory-create',
  'backup-database',
  'integrity-missing-files',
  'integrity-untracked-files',
  'integrity-checksum-mismatch',
  'integrity-missing-files-refresh',
  'integrity-untracked-files-refresh',
  'integrity-checksum-mismatch-refresh',
  'integrity-missing-files-delete-all',
  'integrity-untracked-files-delete-all',
  'integrity-checksum-mismatch-delete-all',
]).annotate({ description: 'Manual job name' })

export type ManualJobNameSchema = Schema.Schema.Type<typeof ManualJobNameSchema>

export const JobCreateDtoSchema = Schema.Struct({ name: ManualJobNameSchema })

export type JobCreateDtoSchema = Schema.Schema.Type<typeof JobCreateDtoSchema>

export const JobNameSchema = Schema.Literals([
  'AssetDelete',
  'AssetDeleteCheck',
  'AssetDetectFacesQueueAll',
  'AssetDetectFaces',
  'AssetDetectDuplicatesQueueAll',
  'AssetDetectDuplicates',
  'AssetEditThumbnailGeneration',
  'AssetEncodeVideoQueueAll',
  'AssetEncodeVideo',
  'AssetEmptyTrash',
  'AssetExtractMetadataQueueAll',
  'AssetExtractMetadata',
  'AssetFileMigration',
  'AssetGenerateThumbnailsQueueAll',
  'AssetGenerateThumbnails',
  'AuditTableCleanup',
  'AuthChallengeCleanup',
  'DatabaseBackup',
  'FacialRecognitionQueueAll',
  'FacialRecognition',
  'FileDelete',
  'FileMigrationQueueAll',
  'LibraryDeleteCheck',
  'LibraryDelete',
  'LibraryRemoveAsset',
  'LibrarySyncFilesQueueAll',
  'LibrarySyncFiles',
  'LibraryScanQueueAll',
  'HlsSessionCleanup',
  'MemoryCleanup',
  'MemoryGenerate',
  'NotificationsCleanup',
  'NotifyUserSignup',
  'NotifyAlbumInvite',
  'NotifyAlbumUpdate',
  'UserDelete',
  'UserDeleteCheck',
  'UserSyncUsage',
  'PersonCleanup',
  'PersonFileMigration',
  'PersonGenerateThumbnail',
  'SessionCleanup',
  'SendMail',
  'SidecarQueueAll',
  'SidecarCheck',
  'SidecarWrite',
  'SmartSearchQueueAll',
  'SmartSearch',
  'StorageTemplateMigration',
  'StorageTemplateMigrationSingle',
  'TagCleanup',
  'VersionCheck',
  'OcrQueueAll',
  'Ocr',
  'WorkflowAssetTrigger',
  'IntegrityUntrackedFilesQueueAll',
  'IntegrityUntrackedFiles',
  'IntegrityUntrackedRefresh',
  'IntegrityMissingFilesQueueAll',
  'IntegrityMissingFiles',
  'IntegrityMissingFilesRefresh',
  'IntegrityChecksumFiles',
  'IntegrityChecksumFilesRefresh',
  'IntegrityDeleteReportType',
  'IntegrityDeleteReports',
]).annotate({ description: 'Job name' })

export type JobNameSchema = Schema.Schema.Type<typeof JobNameSchema>

export const LibraryResponseDtoSchema = Schema.Struct({
  assetCount: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  exclusionPatterns: Schema.Array(Schema.String).annotate({ description: 'Exclusion patterns' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Library ID' }),
  importPaths: Schema.Array(Schema.String).annotate({ description: 'Import paths' }),
  name: Schema.String.annotate({ description: 'Library name' }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner user ID' }),
  refreshedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Last refresh date',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type LibraryResponseDtoSchema = Schema.Schema.Type<typeof LibraryResponseDtoSchema>

export const LibraryStatsResponseDtoSchema = Schema.Struct({
  photos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of photos' }),
  total: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of assets' }),
  usage: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Storage usage in bytes' }),
  videos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of videos' }),
})

export type LibraryStatsResponseDtoSchema = Schema.Schema.Type<typeof LibraryStatsResponseDtoSchema>

export const LicenseKeyDtoSchema = Schema.Struct({
  activationKey: Schema.String.annotate({ description: 'Activation key' }),
  licenseKey: Schema.String.check(Schema.isPattern(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)).annotate({
    description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)',
  }),
})

export type LicenseKeyDtoSchema = Schema.Schema.Type<typeof LicenseKeyDtoSchema>

export const UserLicenseSchema = Schema.Struct({
  activatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Activation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  activationKey: Schema.String.annotate({ description: 'Activation key' }),
  licenseKey: Schema.String.check(Schema.isPattern(/^IM(SV|CL)(-[\dA-Za-z]{4}){8}$/)).annotate({
    description: 'License key (format: /^IM(SV|CL)(-[\\dA-Za-z]{4}){8}$/)',
  }),
})

export type UserLicenseSchema = Schema.Schema.Type<typeof UserLicenseSchema>

export const LicenseResponseDtoSchema = UserLicenseSchema

export type LicenseResponseDtoSchema = Schema.Schema.Type<typeof LicenseResponseDtoSchema>

export const LoginCredentialDtoSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email', jsonSchemaExamples: ['testuser@email.com'] }),
  password: Schema.String.annotate({
    description: 'User password',
    jsonSchemaExamples: ['password'],
  }),
})

export type LoginCredentialDtoSchema = Schema.Schema.Type<typeof LoginCredentialDtoSchema>

export const LoginResponseDtoSchema = Schema.Struct({
  accessToken: Schema.String.annotate({ description: 'Access token' }),
  isAdmin: Schema.Boolean.annotate({ description: 'Is admin user' }),
  isOnboarded: Schema.Boolean.annotate({ description: 'Is onboarded' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
  profileImagePath: Schema.NullOr(Schema.String).annotate({ description: 'Profile image path' }),
  shouldChangePassword: Schema.Boolean.annotate({ description: 'Should change password' }),
  userEmail: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email' }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type LoginResponseDtoSchema = Schema.Schema.Type<typeof LoginResponseDtoSchema>

export const LogoutResponseDtoSchema = Schema.Struct({
  redirectUri: Schema.String.annotate({ description: 'Redirect URI' }),
  successful: Schema.Boolean.annotate({ description: 'Logout successful' }),
})

export type LogoutResponseDtoSchema = Schema.Schema.Type<typeof LogoutResponseDtoSchema>

export const MaintenanceActionSchema = Schema.Literals([
  'start',
  'end',
  'select_database_restore',
  'restore_database',
  'rollback',
]).annotate({ description: 'Maintenance action' })

export type MaintenanceActionSchema = Schema.Schema.Type<typeof MaintenanceActionSchema>

export const MaintenanceAuthDtoSchema = Schema.Struct({
  username: Schema.String.annotate({ description: 'Maintenance username' }),
})

export type MaintenanceAuthDtoSchema = Schema.Schema.Type<typeof MaintenanceAuthDtoSchema>

export const StorageFolderSchema = Schema.Literals([
  'encoded-video',
  'library',
  'upload',
  'profile',
  'thumbs',
  'backups',
]).annotate({ description: 'Storage folder' })

export type StorageFolderSchema = Schema.Schema.Type<typeof StorageFolderSchema>

export const MaintenanceDetectInstallStorageFolderDtoSchema = Schema.Struct({
  files: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of files in the folder' }),
  folder: StorageFolderSchema,
  readable: Schema.Boolean.annotate({ description: 'Whether the folder is readable' }),
  writable: Schema.Boolean.annotate({ description: 'Whether the folder is writable' }),
})

export type MaintenanceDetectInstallStorageFolderDtoSchema = Schema.Schema.Type<
  typeof MaintenanceDetectInstallStorageFolderDtoSchema
>

export const MaintenanceDetectInstallResponseDtoSchema = Schema.Struct({
  storage: Schema.Array(MaintenanceDetectInstallStorageFolderDtoSchema),
})

export type MaintenanceDetectInstallResponseDtoSchema = Schema.Schema.Type<
  typeof MaintenanceDetectInstallResponseDtoSchema
>

export const MaintenanceLoginDtoSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String.annotate({ description: 'Maintenance token' })),
})

export type MaintenanceLoginDtoSchema = Schema.Schema.Type<typeof MaintenanceLoginDtoSchema>

export const MaintenanceStatusResponseDtoSchema = Schema.Struct({
  action: MaintenanceActionSchema,
  active: Schema.Boolean,
  error: Schema.optionalKey(Schema.String),
  futoBackupsJobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'FUTO Backups job ID' }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ),
  task: Schema.optionalKey(Schema.String),
})

export type MaintenanceStatusResponseDtoSchema = Schema.Schema.Type<
  typeof MaintenanceStatusResponseDtoSchema
>

export const MapMarkerResponseDtoSchema = Schema.Struct({
  city: Schema.NullOr(Schema.String).annotate({ description: 'City name' }),
  country: Schema.NullOr(Schema.String).annotate({ description: 'Country name' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  lat: Schema.Number.annotate({ description: 'Latitude' }),
  lon: Schema.Number.annotate({ description: 'Longitude' }),
  state: Schema.NullOr(Schema.String).annotate({ description: 'State/Province name' }),
})

export type MapMarkerResponseDtoSchema = Schema.Schema.Type<typeof MapMarkerResponseDtoSchema>

export const MapReverseGeocodeResponseDtoSchema = Schema.Struct({
  city: Schema.NullOr(Schema.String).annotate({ description: 'City name' }),
  country: Schema.NullOr(Schema.String).annotate({ description: 'Country name' }),
  state: Schema.NullOr(Schema.String).annotate({ description: 'State/Province name' }),
})

export type MapReverseGeocodeResponseDtoSchema = Schema.Schema.Type<
  typeof MapReverseGeocodeResponseDtoSchema
>

export const MemoriesResponseSchema = Schema.Struct({
  duration: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Memory duration in seconds' }),
  enabled: Schema.Boolean.annotate({ description: 'Whether memories are enabled' }),
  sidebarWeb: Schema.Boolean.annotate({ description: 'Whether memories appear in web sidebar' }),
})

export type MemoriesResponseSchema = Schema.Schema.Type<typeof MemoriesResponseSchema>

export const MemoriesUpdateSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Memory duration in seconds' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether memories are enabled' }),
  ),
  sidebarWeb: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether memories appear in web sidebar' }),
  ),
})

export type MemoriesUpdateSchema = Schema.Schema.Type<typeof MemoriesUpdateSchema>

export const MemoryDataDtoSchema = Schema.Struct({
  personId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Person ID (birthday memories)' }),
  ),
  personName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the person when the memory was created (birthday memories)',
    }),
  ),
  year: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1000),
    Schema.isLessThanOrEqualTo(9999),
  ).annotate({ description: 'Year of the memory' }),
})

export type MemoryDataDtoSchema = Schema.Schema.Type<typeof MemoryDataDtoSchema>

export const MemoryTypeSchema = Schema.Literals(['on_this_day', 'birthday']).annotate({
  description: 'Memory type',
})

export type MemoryTypeSchema = Schema.Schema.Type<typeof MemoryTypeSchema>

export const MemoryCreateDtoSchema = Schema.Struct({
  assetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Asset IDs to associate with memory' }),
  ),
  data: MemoryDataDtoSchema,
  hideAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory should be hidden',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  isSaved: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is memory saved' })),
  memoryAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Memory date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  seenAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory was seen',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  showAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory should be shown',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  type: MemoryTypeSchema,
})

export type MemoryCreateDtoSchema = Schema.Schema.Type<typeof MemoryCreateDtoSchema>

export const MemoryResponseDtoSchema = Schema.Struct({
  assets: Schema.Array(AssetResponseDtoSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  data: MemoryDataDtoSchema,
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deletion date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  hideAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory should be hidden',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Memory ID' }),
  isSaved: Schema.Boolean.annotate({ description: 'Is memory saved' }),
  memoryAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Memory date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner user ID' }),
  seenAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory was seen',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  showAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory should be shown',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  type: MemoryTypeSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type MemoryResponseDtoSchema = Schema.Schema.Type<typeof MemoryResponseDtoSchema>

export const MemorySearchOrderSchema = Schema.Literals(['asc', 'desc', 'random']).annotate({
  description: 'Sort order',
})

export type MemorySearchOrderSchema = Schema.Schema.Type<typeof MemorySearchOrderSchema>

export const MemoryStatisticsResponseDtoSchema = Schema.Struct({
  total: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of memories' }),
})

export type MemoryStatisticsResponseDtoSchema = Schema.Schema.Type<
  typeof MemoryStatisticsResponseDtoSchema
>

export const MemoryTypeV1Schema = Schema.Literal('on_this_day')

export type MemoryTypeV1Schema = Schema.Schema.Type<typeof MemoryTypeV1Schema>

export const MemoryUpdateDtoSchema = Schema.Struct({
  isSaved: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is memory saved' })),
  memoryAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Memory date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ),
  seenAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when memory was seen',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
})

export type MemoryUpdateDtoSchema = Schema.Schema.Type<typeof MemoryUpdateDtoSchema>

export const MergePersonDtoSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Person IDs to merge' }),
})

export type MergePersonDtoSchema = Schema.Schema.Type<typeof MergePersonDtoSchema>

export const StringFilterSchema = Schema.Struct({
  eq: Schema.optionalKey(Schema.String),
  in: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  ne: Schema.optionalKey(Schema.String),
  notIn: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
})

export type StringFilterSchema = Schema.Schema.Type<typeof StringFilterSchema>

export const StringFilterNullableSchema = Schema.Struct({
  eq: Schema.optionalKey(Schema.NullOr(Schema.String)),
  in: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  ne: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notIn: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
})

export type StringFilterNullableSchema = Schema.Schema.Type<typeof StringFilterNullableSchema>

export const StringPatternFilterSchema = Schema.Struct({
  endsWith: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  eq: Schema.optionalKey(Schema.NullOr(Schema.String)),
  in: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  like: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  ne: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notIn: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  notLike: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  startsWith: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type StringPatternFilterSchema = Schema.Schema.Type<typeof StringPatternFilterSchema>

export const NumberFilterSchema = Schema.Struct({
  eq: Schema.optionalKey(Schema.Number),
  gt: Schema.optionalKey(Schema.Number),
  gte: Schema.optionalKey(Schema.Number),
  in: Schema.optionalKey(Schema.Array(Schema.Number).check(Schema.isMinLength(1))),
  lt: Schema.optionalKey(Schema.Number),
  lte: Schema.optionalKey(Schema.Number),
  ne: Schema.optionalKey(Schema.Number),
  notIn: Schema.optionalKey(Schema.Array(Schema.Number).check(Schema.isMinLength(1))),
})

export type NumberFilterSchema = Schema.Schema.Type<typeof NumberFilterSchema>

export const StringSimilarityFilterSchema = Schema.Struct({
  matches: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type StringSimilarityFilterSchema = Schema.Schema.Type<typeof StringSimilarityFilterSchema>

export const NumberFilterNullableSchema = Schema.Struct({
  eq: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  gt: Schema.optionalKey(Schema.Number),
  gte: Schema.optionalKey(Schema.Number),
  in: Schema.optionalKey(Schema.Array(Schema.Number).check(Schema.isMinLength(1))),
  lt: Schema.optionalKey(Schema.Number),
  lte: Schema.optionalKey(Schema.Number),
  ne: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  notIn: Schema.optionalKey(Schema.Array(Schema.Number).check(Schema.isMinLength(1))),
})

export type NumberFilterNullableSchema = Schema.Schema.Type<typeof NumberFilterNullableSchema>

export const SearchFilterBranchSchema = Schema.StructWithRest(
  Schema.Struct({
    albumIds: Schema.optionalKey(IdsFilterSchema),
    checksum: Schema.optionalKey(StringFilterSchema),
    city: Schema.optionalKey(StringFilterNullableSchema),
    country: Schema.optionalKey(StringFilterNullableSchema),
    createdAt: Schema.optionalKey(DateFilterSchema),
    description: Schema.optionalKey(StringPatternFilterSchema),
    encodedVideoPath: Schema.optionalKey(StringFilterSchema),
    fileSizeInBytes: Schema.optionalKey(NumberFilterSchema),
    hasAlbums: Schema.optionalKey(BoolFilterSchema),
    hasPeople: Schema.optionalKey(BoolFilterSchema),
    hasTags: Schema.optionalKey(BoolFilterSchema),
    id: Schema.optionalKey(IdFilterSchema),
    isEncoded: Schema.optionalKey(BoolFilterSchema),
    isFavorite: Schema.optionalKey(BoolFilterSchema),
    isMotion: Schema.optionalKey(BoolFilterSchema),
    isOffline: Schema.optionalKey(BoolFilterSchema),
    lensModel: Schema.optionalKey(StringFilterNullableSchema),
    libraryId: Schema.optionalKey(IdFilterNullableSchema),
    make: Schema.optionalKey(StringFilterNullableSchema),
    model: Schema.optionalKey(StringFilterNullableSchema),
    ocr: Schema.optionalKey(StringSimilarityFilterSchema),
    originalFileName: Schema.optionalKey(StringPatternFilterSchema),
    originalPath: Schema.optionalKey(StringPatternFilterSchema),
    personIds: Schema.optionalKey(IdsFilterSchema),
    rating: Schema.optionalKey(NumberFilterNullableSchema),
    state: Schema.optionalKey(StringFilterNullableSchema),
    tagIds: Schema.optionalKey(IdsFilterSchema),
    takenAt: Schema.optionalKey(DateFilterSchema),
    trashedAt: Schema.optionalKey(DateFilterNullableSchema),
    type: Schema.optionalKey(EnumFilterAssetTypeSchema),
    updatedAt: Schema.optionalKey(DateFilterSchema),
    visibility: Schema.optionalKey(EnumFilterAssetVisibilitySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'albumIds',
        'checksum',
        'city',
        'country',
        'createdAt',
        'description',
        'encodedVideoPath',
        'fileSizeInBytes',
        'hasAlbums',
        'hasPeople',
        'hasTags',
        'id',
        'isEncoded',
        'isFavorite',
        'isMotion',
        'isOffline',
        'lensModel',
        'libraryId',
        'make',
        'model',
        'ocr',
        'originalFileName',
        'originalPath',
        'personIds',
        'rating',
        'state',
        'tagIds',
        'takenAt',
        'trashedAt',
        'type',
        'updatedAt',
        'visibility',
      ].includes(key),
    ),
  ),
)

export type SearchFilterBranchSchema = Schema.Schema.Type<typeof SearchFilterBranchSchema>

export const SearchFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    albumIds: Schema.optionalKey(IdsFilterSchema),
    checksum: Schema.optionalKey(StringFilterSchema),
    city: Schema.optionalKey(StringFilterNullableSchema),
    country: Schema.optionalKey(StringFilterNullableSchema),
    createdAt: Schema.optionalKey(DateFilterSchema),
    description: Schema.optionalKey(StringPatternFilterSchema),
    encodedVideoPath: Schema.optionalKey(StringFilterSchema),
    fileSizeInBytes: Schema.optionalKey(NumberFilterSchema),
    hasAlbums: Schema.optionalKey(BoolFilterSchema),
    hasPeople: Schema.optionalKey(BoolFilterSchema),
    hasTags: Schema.optionalKey(BoolFilterSchema),
    id: Schema.optionalKey(IdFilterSchema),
    isEncoded: Schema.optionalKey(BoolFilterSchema),
    isFavorite: Schema.optionalKey(BoolFilterSchema),
    isMotion: Schema.optionalKey(BoolFilterSchema),
    isOffline: Schema.optionalKey(BoolFilterSchema),
    lensModel: Schema.optionalKey(StringFilterNullableSchema),
    libraryId: Schema.optionalKey(IdFilterNullableSchema),
    make: Schema.optionalKey(StringFilterNullableSchema),
    model: Schema.optionalKey(StringFilterNullableSchema),
    ocr: Schema.optionalKey(StringSimilarityFilterSchema),
    or: Schema.optionalKey(Schema.Array(SearchFilterBranchSchema).check(Schema.isMinLength(1))),
    originalFileName: Schema.optionalKey(StringPatternFilterSchema),
    originalPath: Schema.optionalKey(StringPatternFilterSchema),
    personIds: Schema.optionalKey(IdsFilterSchema),
    rating: Schema.optionalKey(NumberFilterNullableSchema),
    state: Schema.optionalKey(StringFilterNullableSchema),
    tagIds: Schema.optionalKey(IdsFilterSchema),
    takenAt: Schema.optionalKey(DateFilterSchema),
    trashedAt: Schema.optionalKey(DateFilterNullableSchema),
    type: Schema.optionalKey(EnumFilterAssetTypeSchema),
    updatedAt: Schema.optionalKey(DateFilterSchema),
    visibility: Schema.optionalKey(EnumFilterAssetVisibilitySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'albumIds',
        'checksum',
        'city',
        'country',
        'createdAt',
        'description',
        'encodedVideoPath',
        'fileSizeInBytes',
        'hasAlbums',
        'hasPeople',
        'hasTags',
        'id',
        'isEncoded',
        'isFavorite',
        'isMotion',
        'isOffline',
        'lensModel',
        'libraryId',
        'make',
        'model',
        'ocr',
        'or',
        'originalFileName',
        'originalPath',
        'personIds',
        'rating',
        'state',
        'tagIds',
        'takenAt',
        'trashedAt',
        'type',
        'updatedAt',
        'visibility',
      ].includes(key),
    ),
  ),
)

export type SearchFilterSchema = Schema.Schema.Type<typeof SearchFilterSchema>

export const SearchOrderFieldSchema = Schema.Literals([
  'fileCreatedAt',
  'localDateTime',
  'fileSizeInBytes',
  'rating',
])

export type SearchOrderFieldSchema = Schema.Schema.Type<typeof SearchOrderFieldSchema>

export const SearchOrderSchema = Schema.Struct({
  direction: AssetOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))),
  field: SearchOrderFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('fileCreatedAt'))),
})

export type SearchOrderSchema = Schema.Schema.Type<typeof SearchOrderSchema>

export const MetadataSearchDtoSchema = Schema.Struct({
  albumIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by album IDs', jsonSchemaDeprecated: true }),
  ),
  checksum: Schema.optionalKey(
    Schema.String.annotate({ description: 'Filter by file checksum', jsonSchemaDeprecated: true }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by city name',
      jsonSchemaDeprecated: true,
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by country name',
      jsonSchemaDeprecated: true,
    }),
  ),
  createdAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  createdBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  cursor: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Cursor for the next page of results' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by description text',
      jsonSchemaDeprecated: true,
    }),
  ),
  encodedVideoPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by encoded video file path',
      jsonSchemaDeprecated: true,
    }),
  ),
  filter: Schema.optionalKey(SearchFilterSchema),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Filter by asset ID', jsonSchemaDeprecated: true }),
  ),
  isEncoded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by encoded status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isFavorite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by favorite status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isMotion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by motion photo status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isNotInAlbum: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter assets not in any album',
      jsonSchemaDeprecated: true,
    }),
  ),
  isOffline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by offline status',
      jsonSchemaDeprecated: true,
    }),
  ),
  lensModel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by lens model',
      jsonSchemaDeprecated: true,
    }),
  ),
  libraryId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Library ID to filter by', jsonSchemaDeprecated: true }),
  ),
  make: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera make',
      jsonSchemaDeprecated: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera model',
      jsonSchemaDeprecated: true,
    }),
  ),
  ocr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by OCR text content',
      jsonSchemaDeprecated: true,
    }),
  ),
  order: Schema.optionalKey(
    AssetOrderSchema.annotate({ description: 'Sort order', jsonSchemaDeprecated: true }),
  ),
  orderBy: Schema.optionalKey(SearchOrderSchema),
  originalFileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by original file name',
      jsonSchemaDeprecated: true,
    }),
  ),
  originalPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by original file path',
      jsonSchemaDeprecated: true,
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Page number', jsonSchemaDeprecated: true }),
  ),
  personIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by person IDs', jsonSchemaDeprecated: true }),
  ),
  previewPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by preview file path',
      jsonSchemaDeprecated: true,
    }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(5),
      ),
    ).annotate({
      description: 'Filter by rating [1-5], or null for unrated',
      jsonSchemaDeprecated: true,
    }),
  ),
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
    .annotate({ description: 'Number of results to return' }),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by state/province name',
      jsonSchemaDeprecated: true,
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ).annotate({ description: 'Filter by tag IDs', jsonSchemaDeprecated: true }),
  ),
  takenAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  takenBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  thumbnailPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by thumbnail file path',
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(AssetTypeEnumSchema.annotate({ jsonSchemaDeprecated: true })),
  updatedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  updatedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema.annotate({ jsonSchemaDeprecated: true })),
  withDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include deleted assets', jsonSchemaDeprecated: true }),
  ),
  withExif: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include EXIF data in response' }),
  ),
  withPeople: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include people data in response' }),
  ),
  withStacked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include stacked assets' }),
  ),
})

export type MetadataSearchDtoSchema = Schema.Schema.Type<typeof MetadataSearchDtoSchema>

export const NotificationLevelSchema = Schema.Literals([
  'success',
  'error',
  'warning',
  'info',
]).annotate({ description: 'Notification level' })

export type NotificationLevelSchema = Schema.Schema.Type<typeof NotificationLevelSchema>

export const NotificationTypeSchema = Schema.Literals([
  'JobFailed',
  'BackupFailed',
  'SystemMessage',
  'AlbumInvite',
  'AlbumUpdate',
  'ClusterGroupRequest',
  'Custom',
]).annotate({ description: 'Notification type' })

export type NotificationTypeSchema = Schema.Schema.Type<typeof NotificationTypeSchema>

export const NotificationCreateDtoSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Additional notification data',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Notification description' }),
  ),
  level: Schema.optionalKey(NotificationLevelSchema),
  readAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Date when notification was read',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  title: Schema.String.annotate({ description: 'Notification title' }),
  type: Schema.optionalKey(NotificationTypeSchema),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID to send notification to' }),
})

export type NotificationCreateDtoSchema = Schema.Schema.Type<typeof NotificationCreateDtoSchema>

export const NotificationDeleteAllDtoSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Notification IDs to delete' }),
})

export type NotificationDeleteAllDtoSchema = Schema.Schema.Type<
  typeof NotificationDeleteAllDtoSchema
>

export const NotificationDtoSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Additional notification data',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notification description' }),
  ),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Notification ID' }),
  level: NotificationLevelSchema,
  readAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date when notification was read',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  title: Schema.String.annotate({ description: 'Notification title' }),
  type: NotificationTypeSchema,
})

export type NotificationDtoSchema = Schema.Schema.Type<typeof NotificationDtoSchema>

export const NotificationUpdateAllDtoSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  )
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Notification IDs to update' }),
  readAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Date when notifications were read',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
})

export type NotificationUpdateAllDtoSchema = Schema.Schema.Type<
  typeof NotificationUpdateAllDtoSchema
>

export const NotificationUpdateDtoSchema = Schema.Struct({
  readAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Date when notification was read',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
})

export type NotificationUpdateDtoSchema = Schema.Schema.Type<typeof NotificationUpdateDtoSchema>

export const OAuthAuthorizeResponseDtoSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'OAuth authorization URL' }),
})

export type OAuthAuthorizeResponseDtoSchema = Schema.Schema.Type<
  typeof OAuthAuthorizeResponseDtoSchema
>

export const OAuthBackchannelLogoutDtoSchema = Schema.Struct({
  logout_token: Schema.String.annotate({ description: 'OAuth logout token' }),
})

export type OAuthBackchannelLogoutDtoSchema = Schema.Schema.Type<
  typeof OAuthBackchannelLogoutDtoSchema
>

export const OAuthCallbackDtoSchema = Schema.Struct({
  codeVerifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'OAuth code verifier (PKCE)' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth state parameter' })),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'OAuth callback URL' }),
})

export type OAuthCallbackDtoSchema = Schema.Schema.Type<typeof OAuthCallbackDtoSchema>

export const OAuthConfigDtoSchema = Schema.Struct({
  codeChallenge: Schema.optionalKey(
    Schema.String.annotate({ description: 'OAuth code challenge (PKCE)' }),
  ),
  redirectUri: Schema.String.annotate({ description: 'OAuth redirect URI' }),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth state parameter' })),
})

export type OAuthConfigDtoSchema = Schema.Schema.Type<typeof OAuthConfigDtoSchema>

export const OnboardingDtoSchema = Schema.Struct({
  isOnboarded: Schema.Boolean.annotate({ description: 'Is user onboarded' }),
})

export type OnboardingDtoSchema = Schema.Schema.Type<typeof OnboardingDtoSchema>

export const OnboardingResponseDtoSchema = Schema.Struct({
  isOnboarded: Schema.Boolean.annotate({ description: 'Is user onboarded' }),
})

export type OnboardingResponseDtoSchema = Schema.Schema.Type<typeof OnboardingResponseDtoSchema>

export const PartnerCreateDtoSchema = Schema.Struct({
  sharedWithId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID to share with' }),
})

export type PartnerCreateDtoSchema = Schema.Schema.Type<typeof PartnerCreateDtoSchema>

export const PartnerDirectionSchema = Schema.Literals(['shared-by', 'shared-with']).annotate({
  description: 'Partner direction',
})

export type PartnerDirectionSchema = Schema.Schema.Type<typeof PartnerDirectionSchema>

export const PartnerResponseDtoSchema = Schema.Struct({
  avatarColor: UserAvatarColorSchema,
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  inTimeline: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Show in timeline' })),
  name: Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Profile change date' }),
  profileImagePath: Schema.NullOr(Schema.String).annotate({ description: 'Profile image path' }),
}).annotate({ description: 'Partner response' })

export type PartnerResponseDtoSchema = Schema.Schema.Type<typeof PartnerResponseDtoSchema>

export const PartnerUpdateDtoSchema = Schema.Struct({
  inTimeline: Schema.Boolean.annotate({ description: 'Show partner assets in timeline' }),
})

export type PartnerUpdateDtoSchema = Schema.Schema.Type<typeof PartnerUpdateDtoSchema>

export const PasskeyAuthenticationFinishDtoSchema = Schema.Struct({
  response: Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isBase64Url(),
        Schema.isPattern(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/),
      ).annotate({ description: 'Credential ID' }),
      response: Schema.StructWithRest(
        Schema.Struct({
          userHandle: Schema.optionalKey(
            Schema.String.check(
              Schema.isBase64Url(),
              Schema.isPattern(/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/),
            ).annotate({ description: 'User handle' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['userHandle'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
          ),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['id', 'response'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
        ),
      ),
    )
    .annotate({
      description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
    }),
})

export type PasskeyAuthenticationFinishDtoSchema = Schema.Schema.Type<
  typeof PasskeyAuthenticationFinishDtoSchema
>

export const PasskeyAuthenticationOptionsDtoSchema = Schema.Record(
  Schema.String,
  Schema.Unknown,
).annotate({
  description: "Response returned by @simplewebauthn/server's `generateAuthenticationOptions`",
})

export type PasskeyAuthenticationOptionsDtoSchema = Schema.Schema.Type<
  typeof PasskeyAuthenticationOptionsDtoSchema
>

export const PasskeyRegistrationFinishDtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Passkey name' })),
  response: Schema.Unknown.annotate({
    description: "Response returned by @simplewebauthn/browser's `startAuthentication()`",
  }),
})

export type PasskeyRegistrationFinishDtoSchema = Schema.Schema.Type<
  typeof PasskeyRegistrationFinishDtoSchema
>

export const PasskeyRegistrationOptionsDtoSchema = Schema.Record(
  Schema.String,
  Schema.Unknown,
).annotate({
  description: "Response returned by @simplewebauthn/server's `generateRegistrationOptions`",
})

export type PasskeyRegistrationOptionsDtoSchema = Schema.Schema.Type<
  typeof PasskeyRegistrationOptionsDtoSchema
>

export const PasskeyResponseDtoSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Passkey ID' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'Passkey name' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  usedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last used date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type PasskeyResponseDtoSchema = Schema.Schema.Type<typeof PasskeyResponseDtoSchema>

export const PasskeyUpdateDtoSchema = Schema.Struct({
  name: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({ description: 'Passkey name' }),
})

export type PasskeyUpdateDtoSchema = Schema.Schema.Type<typeof PasskeyUpdateDtoSchema>

export const PeopleDeleteDtoSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'IDs to process' }),
  userId: Schema.optionalKey(Schema.String),
})

export type PeopleDeleteDtoSchema = Schema.Schema.Type<typeof PeopleDeleteDtoSchema>

export const PersonUpdateStrategySchema = Schema.Literals(['self', 'everyone']).annotate({
  description: 'Which person records to update when editing a person',
})

export type PersonUpdateStrategySchema = Schema.Schema.Type<typeof PersonUpdateStrategySchema>

export const PeopleResponseSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether people are enabled' }),
  minimumFaces: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'People face threshold' }),
  ),
  sidebarWeb: Schema.Boolean.annotate({ description: 'Whether people appear in web sidebar' }),
  updateStrategy: PersonUpdateStrategySchema,
})

export type PeopleResponseSchema = Schema.Schema.Type<typeof PeopleResponseSchema>

export const PeopleResponseDtoSchema = Schema.Struct({
  hasNextPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether there are more pages' }),
  ),
  hidden: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of hidden people' }),
  people: Schema.Array(PersonResponseDtoSchema),
  total: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of people' }),
}).annotate({ description: 'People response' })

export type PeopleResponseDtoSchema = Schema.Schema.Type<typeof PeopleResponseDtoSchema>

export const PeopleUpdateSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether people are enabled' }),
  ),
  minimumFaces: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'People face threshold' }),
  ),
  sidebarWeb: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether people appear in web sidebar' }),
  ),
  updateStrategy: Schema.optionalKey(PersonUpdateStrategySchema),
})

export type PeopleUpdateSchema = Schema.Schema.Type<typeof PeopleUpdateSchema>

export const PeopleUpdateItemSchema = Schema.Struct({
  birthDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Person date of birth' }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
      ),
    ).annotate({ description: 'Person color (hex)' }),
  ),
  featureFaceAssetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Asset ID used for feature face thumbnail' }),
  ),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Person ID' }),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Mark as favorite' })),
  isHidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Person visibility (hidden)' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Person name' })),
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'Restrict the update to the person record of this User ID' }),
  ),
})

export type PeopleUpdateItemSchema = Schema.Schema.Type<typeof PeopleUpdateItemSchema>

export const PeopleUpdateDtoSchema = Schema.Struct({
  people: Schema.Array(PeopleUpdateItemSchema).annotate({ description: 'People to update' }),
})

export type PeopleUpdateDtoSchema = Schema.Schema.Type<typeof PeopleUpdateDtoSchema>

export const PeopleUsersUpsertTypeSchema = Schema.Literal('everyone').annotate({
  description: 'Which people to update when personIds is omitted',
})

export type PeopleUsersUpsertTypeSchema = Schema.Schema.Type<typeof PeopleUsersUpsertTypeSchema>

export const PeopleUsersUpsertDtoSchema = Schema.Struct({
  personIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ).annotate({ description: 'Person IDs, required when type is omitted' }),
  ),
  role: PersonUserRoleSchema.annotate({ description: 'Role that should be applied' }),
  sharedWithIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ).annotate({ description: 'User IDs that should be given access to the person' }),
  type: Schema.optionalKey(PeopleUsersUpsertTypeSchema),
})

export type PeopleUsersUpsertDtoSchema = Schema.Schema.Type<typeof PeopleUsersUpsertDtoSchema>

export const PersonCreateDtoSchema = Schema.Struct({
  birthDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Person date of birth' }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
      ),
    ).annotate({ description: 'Person color (hex)' }),
  ),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Mark as favorite' })),
  isHidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Person visibility (hidden)' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Person name' })),
})

export type PersonCreateDtoSchema = Schema.Schema.Type<typeof PersonCreateDtoSchema>

export const PersonDeleteDtoSchema = Schema.Struct({
  userId: Schema.optionalKey(Schema.String),
}).pipe(Schema.withDecodingDefault(Effect.succeed({})))

export type PersonDeleteDtoSchema = Schema.Schema.Type<typeof PersonDeleteDtoSchema>

export const PersonStatisticsResponseDtoSchema = Schema.Struct({
  assets: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets' }),
})

export type PersonStatisticsResponseDtoSchema = Schema.Schema.Type<
  typeof PersonStatisticsResponseDtoSchema
>

export const PersonUpdateDtoSchema = Schema.Struct({
  birthDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Person date of birth' }),
  ),
  color: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
      ),
    ).annotate({ description: 'Person color (hex)' }),
  ),
  featureFaceAssetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Asset ID used for feature face thumbnail' }),
  ),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Mark as favorite' })),
  isHidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Person visibility (hidden)' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Person name' })),
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'Restrict the update to the person record of this User ID' }),
  ),
})

export type PersonUpdateDtoSchema = Schema.Schema.Type<typeof PersonUpdateDtoSchema>

export const PersonUsersDeleteDtoSchema = Schema.Array(
  Schema.Struct({
    personId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'Person ID' }),
    sharedById: Schema.optionalKey(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ).annotate({ description: 'User ID of the user that gave access to the person' }),
    ),
    sharedWithId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'User ID of the user that was given access to the person' }),
  }),
)

export type PersonUsersDeleteDtoSchema = Schema.Schema.Type<typeof PersonUsersDeleteDtoSchema>

export const PersonUsersResponseDtoSchema = Schema.Array(
  Schema.Struct({
    personId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'Person ID' }),
    role: PersonUserRoleSchema.annotate({ description: 'Access role' }),
    sharedBy: UserResponseDtoSchema.annotate({
      description: 'The user that gave access to this person',
    }),
    sharedById: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'User ID of the user that gave access to this person' }),
    sharedWith: UserResponseDtoSchema.annotate({
      description: 'The user that was given access to this person',
    }),
    sharedWithId: Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'User ID of the user that was given access to this person' }),
  }),
)

export type PersonUsersResponseDtoSchema = Schema.Schema.Type<typeof PersonUsersResponseDtoSchema>

export const PinCodeChangeDtoSchema = Schema.Struct({
  newPinCode: Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
    description: 'New PIN code (4-6 digits)',
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User password (required if PIN code is not provided)',
      jsonSchemaExamples: ['password'],
    }),
  ),
  pinCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
      description: 'New PIN code (4-6 digits)',
      jsonSchemaExamples: ['123456'],
    }),
  ),
})

export type PinCodeChangeDtoSchema = Schema.Schema.Type<typeof PinCodeChangeDtoSchema>

export const PinCodeResetDtoSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User password (required if PIN code is not provided)',
      jsonSchemaExamples: ['password'],
    }),
  ),
  pinCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
      description: 'New PIN code (4-6 digits)',
      jsonSchemaExamples: ['123456'],
    }),
  ),
})

export type PinCodeResetDtoSchema = Schema.Schema.Type<typeof PinCodeResetDtoSchema>

export const PinCodeSetupDtoSchema = Schema.Struct({
  pinCode: Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
    description: 'PIN code (4-6 digits)',
    jsonSchemaExamples: ['123456'],
  }),
})

export type PinCodeSetupDtoSchema = Schema.Schema.Type<typeof PinCodeSetupDtoSchema>

export const PlacesResponseDtoSchema = Schema.Struct({
  admin1name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Administrative level 1 name (state/province)' }),
  ),
  admin2name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Administrative level 2 name (county/district)' }),
  ),
  latitude: Schema.Number.annotate({ description: 'Latitude coordinate' }),
  longitude: Schema.Number.annotate({ description: 'Longitude coordinate' }),
  name: Schema.String.annotate({ description: 'Place name' }),
})

export type PlacesResponseDtoSchema = Schema.Schema.Type<typeof PlacesResponseDtoSchema>

export const WorkflowTypeSchema = Schema.Literal('AssetV1').annotate({
  description: 'Workflow type',
})

export type WorkflowTypeSchema = Schema.Schema.Type<typeof WorkflowTypeSchema>

export const PluginMethodResponseDtoSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Description' }),
  hostFunctions: Schema.Boolean,
  key: Schema.String.annotate({ description: 'Key' }),
  name: Schema.String.annotate({ description: 'Name' }),
  schema: Schema.optionalKey(Schema.Struct({})),
  title: Schema.String.annotate({ description: 'Title' }),
  types: Schema.Array(WorkflowTypeSchema).annotate({ description: 'Workflow types' }),
  uiHints: Schema.Array(Schema.String).annotate({ description: 'Ui hints' }),
})

export type PluginMethodResponseDtoSchema = Schema.Schema.Type<typeof PluginMethodResponseDtoSchema>

export const PluginResponseDtoSchema = Schema.Struct({
  author: Schema.String.annotate({ description: 'Plugin author' }),
  createdAt: Schema.String.annotate({ description: 'Creation date' }),
  description: Schema.String.annotate({ description: 'Plugin description' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Plugin ID' }),
  methods: Schema.Array(PluginMethodResponseDtoSchema).annotate({ description: 'Plugin methods' }),
  name: Schema.String.annotate({ description: 'Plugin name' }),
  title: Schema.String.annotate({ description: 'Plugin title' }),
  updatedAt: Schema.String.annotate({ description: 'Last update date' }),
  version: Schema.String.annotate({ description: 'Plugin version' }),
})

export type PluginResponseDtoSchema = Schema.Schema.Type<typeof PluginResponseDtoSchema>

export const PluginTemplateStepResponseDtoSchema = Schema.Struct({
  config: Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]).annotate({
    description: 'Step configuration',
  }),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the step is enabled' }),
  ),
  method: Schema.String.annotate({ description: 'Step plugin method' }),
})

export type PluginTemplateStepResponseDtoSchema = Schema.Schema.Type<
  typeof PluginTemplateStepResponseDtoSchema
>

export const WorkflowTriggerSchema = Schema.Literals([
  'AssetCreate',
  'AssetMetadataExtraction',
  'AssetOcrExtraction',
  'AssetTagged',
]).annotate({ description: 'Plugin trigger type' })

export type WorkflowTriggerSchema = Schema.Schema.Type<typeof WorkflowTriggerSchema>

export const PluginTemplateResponseDtoSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Template description' }),
  key: Schema.String.annotate({ description: 'Template key (unique across all templates)' }),
  steps: Schema.Array(PluginTemplateStepResponseDtoSchema).annotate({
    description: 'Workflow steps',
  }),
  title: Schema.String.annotate({ description: 'Template title' }),
  trigger: WorkflowTriggerSchema.annotate({ description: 'Workflow trigger' }),
  uiHints: Schema.Array(Schema.String).annotate({
    description: 'Ui hints, for example "smart-album"',
  }),
})

export type PluginTemplateResponseDtoSchema = Schema.Schema.Type<
  typeof PluginTemplateResponseDtoSchema
>

export const PublicConfigFFmpegRealtimeDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enable real-time HLS transcoding (alpha)' }),
})

export type PublicConfigFFmpegRealtimeDtoSchema = Schema.Schema.Type<
  typeof PublicConfigFFmpegRealtimeDtoSchema
>

export const PublicConfigFFmpegDtoSchema = Schema.Struct({
  realtime: PublicConfigFFmpegRealtimeDtoSchema,
})

export type PublicConfigFFmpegDtoSchema = Schema.Schema.Type<typeof PublicConfigFFmpegDtoSchema>

export const PublicConfigMapDtoSchema = Schema.Struct({
  darkStyle: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Dark map style URL',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  lightStyle: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Light map style URL',
  }),
})

export type PublicConfigMapDtoSchema = Schema.Schema.Type<typeof PublicConfigMapDtoSchema>

export const PublicConfigOAuthDtoSchema = Schema.Struct({
  autoLaunch: Schema.Boolean.annotate({ description: 'Auto launch' }),
  buttonText: Schema.String.annotate({ description: 'Button text' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type PublicConfigOAuthDtoSchema = Schema.Schema.Type<typeof PublicConfigOAuthDtoSchema>

export const PublicConfigPasskeyDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type PublicConfigPasskeyDtoSchema = Schema.Schema.Type<typeof PublicConfigPasskeyDtoSchema>

export const PublicConfigPasswordLoginDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type PublicConfigPasswordLoginDtoSchema = Schema.Schema.Type<
  typeof PublicConfigPasswordLoginDtoSchema
>

export const PublicConfigServerDtoSchema = Schema.Struct({
  loginPageMessage: Schema.String.annotate({ description: 'Login page message' }),
})

export type PublicConfigServerDtoSchema = Schema.Schema.Type<typeof PublicConfigServerDtoSchema>

export const PublicConfigDtoSchema = Schema.Struct({
  ffmpeg: PublicConfigFFmpegDtoSchema,
  map: PublicConfigMapDtoSchema,
  oauth: PublicConfigOAuthDtoSchema,
  passkey: PublicConfigPasskeyDtoSchema,
  passwordLogin: PublicConfigPasswordLoginDtoSchema,
  server: PublicConfigServerDtoSchema,
}).annotate({ description: 'Configuration properties that are visible to everyone' })

export type PublicConfigDtoSchema = Schema.Schema.Type<typeof PublicConfigDtoSchema>

export const PurchaseResponseSchema = Schema.Struct({
  hideBuyButtonUntil: Schema.String.annotate({
    description: 'Date until which to hide buy button',
  }),
  showSupportBadge: Schema.Boolean.annotate({ description: 'Whether to show support badge' }),
})

export type PurchaseResponseSchema = Schema.Schema.Type<typeof PurchaseResponseSchema>

export const PurchaseUpdateSchema = Schema.Struct({
  hideBuyButtonUntil: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date until which to hide buy button' }),
  ),
  showSupportBadge: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to show support badge' }),
  ),
})

export type PurchaseUpdateSchema = Schema.Schema.Type<typeof PurchaseUpdateSchema>

export const QueueCommandSchema = Schema.Literals([
  'start',
  'pause',
  'resume',
  'empty',
  'clear-failed',
]).annotate({ description: 'Queue command to execute' })

export type QueueCommandSchema = Schema.Schema.Type<typeof QueueCommandSchema>

export const QueueCommandDtoSchema = Schema.Struct({
  command: QueueCommandSchema,
  force: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Force the command execution (if applicable)' }),
  ),
})

export type QueueCommandDtoSchema = Schema.Schema.Type<typeof QueueCommandDtoSchema>

export const QueueDeleteDtoSchema = Schema.Struct({
  failed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, will also remove failed jobs from the queue.',
    }),
  ),
})

export type QueueDeleteDtoSchema = Schema.Schema.Type<typeof QueueDeleteDtoSchema>

export const QueueJobResponseDtoSchema = Schema.Struct({
  data: Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Job data payload' }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Job ID' })),
  name: JobNameSchema,
  timestamp: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Job creation timestamp' }),
})

export type QueueJobResponseDtoSchema = Schema.Schema.Type<typeof QueueJobResponseDtoSchema>

export const QueueJobStatusSchema = Schema.Literals([
  'active',
  'failed',
  'completed',
  'delayed',
  'waiting',
]).annotate({ description: 'Queue job status' })

export type QueueJobStatusSchema = Schema.Schema.Type<typeof QueueJobStatusSchema>

export const QueueNameSchema = Schema.Literals([
  'thumbnailGeneration',
  'metadataExtraction',
  'videoConversion',
  'faceDetection',
  'facialRecognition',
  'smartSearch',
  'duplicateDetection',
  'backgroundTask',
  'storageTemplateMigration',
  'migration',
  'search',
  'sidecar',
  'library',
  'notifications',
  'backupDatabase',
  'ocr',
  'workflow',
  'integrityCheck',
  'editor',
]).annotate({ description: 'Queue name' })

export type QueueNameSchema = Schema.Schema.Type<typeof QueueNameSchema>

export const QueueStatisticsDtoSchema = Schema.Struct({
  active: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of active jobs' }),
  completed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of completed jobs' }),
  delayed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of delayed jobs' }),
  failed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of failed jobs' }),
  paused: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of paused jobs' }),
  waiting: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of waiting jobs' }),
})

export type QueueStatisticsDtoSchema = Schema.Schema.Type<typeof QueueStatisticsDtoSchema>

export const QueueResponseDtoSchema = Schema.Struct({
  isPaused: Schema.Boolean.annotate({ description: 'Whether the queue is paused' }),
  name: QueueNameSchema,
  statistics: QueueStatisticsDtoSchema,
})

export type QueueResponseDtoSchema = Schema.Schema.Type<typeof QueueResponseDtoSchema>

export const QueueStatusLegacyDtoSchema = Schema.Struct({
  isActive: Schema.Boolean.annotate({
    description: 'Whether the queue is currently active (has running jobs)',
  }),
  isPaused: Schema.Boolean.annotate({ description: 'Whether the queue is paused' }),
})

export type QueueStatusLegacyDtoSchema = Schema.Schema.Type<typeof QueueStatusLegacyDtoSchema>

export const QueueResponseLegacyDtoSchema = Schema.Struct({
  jobCounts: QueueStatisticsDtoSchema,
  queueStatus: QueueStatusLegacyDtoSchema,
})

export type QueueResponseLegacyDtoSchema = Schema.Schema.Type<typeof QueueResponseLegacyDtoSchema>

export const QueueUpdateDtoSchema = Schema.Struct({
  isPaused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to pause the queue' }),
  ),
})

export type QueueUpdateDtoSchema = Schema.Schema.Type<typeof QueueUpdateDtoSchema>

export const QueuesResponseLegacyDtoSchema = Schema.Struct({
  backgroundTask: QueueResponseLegacyDtoSchema,
  backupDatabase: QueueResponseLegacyDtoSchema,
  duplicateDetection: QueueResponseLegacyDtoSchema,
  editor: QueueResponseLegacyDtoSchema,
  faceDetection: QueueResponseLegacyDtoSchema,
  facialRecognition: QueueResponseLegacyDtoSchema,
  integrityCheck: QueueResponseLegacyDtoSchema,
  library: QueueResponseLegacyDtoSchema,
  metadataExtraction: QueueResponseLegacyDtoSchema,
  migration: QueueResponseLegacyDtoSchema,
  notifications: QueueResponseLegacyDtoSchema,
  ocr: QueueResponseLegacyDtoSchema,
  search: QueueResponseLegacyDtoSchema,
  sidecar: QueueResponseLegacyDtoSchema,
  smartSearch: QueueResponseLegacyDtoSchema,
  storageTemplateMigration: QueueResponseLegacyDtoSchema,
  thumbnailGeneration: QueueResponseLegacyDtoSchema,
  videoConversion: QueueResponseLegacyDtoSchema,
  workflow: QueueResponseLegacyDtoSchema,
})

export type QueuesResponseLegacyDtoSchema = Schema.Schema.Type<typeof QueuesResponseLegacyDtoSchema>

export const RandomSearchDtoSchema = Schema.Struct({
  albumIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by album IDs', jsonSchemaDeprecated: true }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by city name',
      jsonSchemaDeprecated: true,
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by country name',
      jsonSchemaDeprecated: true,
    }),
  ),
  createdAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  createdBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  filter: Schema.optionalKey(SearchFilterSchema),
  isEncoded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by encoded status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isFavorite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by favorite status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isMotion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by motion photo status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isNotInAlbum: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter assets not in any album',
      jsonSchemaDeprecated: true,
    }),
  ),
  isOffline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by offline status',
      jsonSchemaDeprecated: true,
    }),
  ),
  lensModel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by lens model',
      jsonSchemaDeprecated: true,
    }),
  ),
  libraryId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Library ID to filter by', jsonSchemaDeprecated: true }),
  ),
  make: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera make',
      jsonSchemaDeprecated: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera model',
      jsonSchemaDeprecated: true,
    }),
  ),
  ocr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by OCR text content',
      jsonSchemaDeprecated: true,
    }),
  ),
  personIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by person IDs', jsonSchemaDeprecated: true }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(5),
      ),
    ).annotate({
      description: 'Filter by rating [1-5], or null for unrated',
      jsonSchemaDeprecated: true,
    }),
  ),
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
    .annotate({ description: 'Number of results to return' }),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by state/province name',
      jsonSchemaDeprecated: true,
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ).annotate({ description: 'Filter by tag IDs', jsonSchemaDeprecated: true }),
  ),
  takenAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  takenBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(AssetTypeEnumSchema.annotate({ jsonSchemaDeprecated: true })),
  updatedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  updatedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema.annotate({ jsonSchemaDeprecated: true })),
  withDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include deleted assets', jsonSchemaDeprecated: true }),
  ),
  withExif: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include EXIF data in response' }),
  ),
  withPeople: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include people data in response' }),
  ),
  withStacked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include stacked assets' }),
  ),
})

export type RandomSearchDtoSchema = Schema.Schema.Type<typeof RandomSearchDtoSchema>

export const RatingsResponseSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether ratings are enabled' }),
})

export type RatingsResponseSchema = Schema.Schema.Type<typeof RatingsResponseSchema>

export const RatingsUpdateSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether ratings are enabled' }),
  ),
})

export type RatingsUpdateSchema = Schema.Schema.Type<typeof RatingsUpdateSchema>

export const ReactionLevelSchema = Schema.Literals(['album', 'asset']).annotate({
  description: 'Reaction level',
})

export type ReactionLevelSchema = Schema.Schema.Type<typeof ReactionLevelSchema>

export const RecentlyAddedResponseSchema = Schema.Struct({
  sidebarWeb: Schema.Boolean.annotate({
    description: 'Whether the recently added page appears in the web sidebar',
  }),
})

export type RecentlyAddedResponseSchema = Schema.Schema.Type<typeof RecentlyAddedResponseSchema>

export const RecentlyAddedUpdateSchema = Schema.Struct({
  sidebarWeb: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the recently added page appears in the web sidebar',
    }),
  ),
})

export type RecentlyAddedUpdateSchema = Schema.Schema.Type<typeof RecentlyAddedUpdateSchema>

export const ServerVersionResponseDtoSchema = Schema.Struct({
  featureLevel: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({
    description:
      'Highest feature level supported by the server, which increments independently of the release version',
  }),
  major: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Major version number' }),
  minor: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Minor version number' }),
  patch: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Patch version number' }),
  prerelease: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Pre-release version number' }),
})

export type ServerVersionResponseDtoSchema = Schema.Schema.Type<
  typeof ServerVersionResponseDtoSchema
>

export const ReleaseTypeSchema = Schema.Literals([
  'major',
  'premajor',
  'minor',
  'preminor',
  'patch',
  'prepatch',
  'prerelease',
])

export type ReleaseTypeSchema = Schema.Schema.Type<typeof ReleaseTypeSchema>

export const ReleaseEventV1Schema = Schema.Struct({
  checkedAt: Schema.String.annotate({
    description: 'When the server last checked for a latest version. As an ISO timestamp',
  }),
  isAvailable: Schema.Boolean.annotate({ description: 'Whether a new version is available' }),
  releaseVersion: ServerVersionResponseDtoSchema,
  serverVersion: ServerVersionResponseDtoSchema,
  type: Schema.Union([ReleaseTypeSchema, Schema.Null]).annotate({ description: 'Release type' }),
})

export type ReleaseEventV1Schema = Schema.Schema.Type<typeof ReleaseEventV1Schema>

export const ReverseGeocodingStateResponseDtoSchema = Schema.Struct({
  lastImportFileName: Schema.NullOr(Schema.String).annotate({
    description: 'Last import file name',
  }),
  lastUpdate: Schema.NullOr(Schema.String).annotate({ description: 'Last update timestamp' }),
})

export type ReverseGeocodingStateResponseDtoSchema = Schema.Schema.Type<
  typeof ReverseGeocodingStateResponseDtoSchema
>

export const SearchFacetCountResponseDtoSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets with this facet value' }),
  value: Schema.String.annotate({ description: 'Facet value' }),
})

export type SearchFacetCountResponseDtoSchema = Schema.Schema.Type<
  typeof SearchFacetCountResponseDtoSchema
>

export const SearchFacetResponseDtoSchema = Schema.Struct({
  counts: Schema.Array(SearchFacetCountResponseDtoSchema),
  fieldName: Schema.String.annotate({ description: 'Facet field name' }),
})

export type SearchFacetResponseDtoSchema = Schema.Schema.Type<typeof SearchFacetResponseDtoSchema>

export const SearchAlbumResponseDtoSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of albums in this page' }),
  facets: Schema.Array(SearchFacetResponseDtoSchema),
  items: Schema.Array(AlbumResponseDtoSchema),
  total: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of matching albums' }),
})

export type SearchAlbumResponseDtoSchema = Schema.Schema.Type<typeof SearchAlbumResponseDtoSchema>

export const SearchAssetResponseDtoSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets in this page' }),
  facets: Schema.Array(SearchFacetResponseDtoSchema),
  items: Schema.Array(AssetResponseDtoSchema),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next page of results',
  }),
  nextPage: Schema.NullOr(Schema.String).annotate({
    description: 'Next page token',
    jsonSchemaDeprecated: true,
  }),
})

export type SearchAssetResponseDtoSchema = Schema.Schema.Type<typeof SearchAssetResponseDtoSchema>

export const SearchExploreItemSchema = Schema.Struct({
  data: AssetResponseDtoSchema,
  value: Schema.String.annotate({ description: 'Explore value' }),
})

export type SearchExploreItemSchema = Schema.Schema.Type<typeof SearchExploreItemSchema>

export const SearchExploreResponseDtoSchema = Schema.Struct({
  fieldName: Schema.String.annotate({ description: 'Explore field name' }),
  items: Schema.Array(SearchExploreItemSchema),
})

export type SearchExploreResponseDtoSchema = Schema.Schema.Type<
  typeof SearchExploreResponseDtoSchema
>

export const SearchResponseDtoSchema = Schema.Struct({
  albums: SearchAlbumResponseDtoSchema,
  assets: SearchAssetResponseDtoSchema,
})

export type SearchResponseDtoSchema = Schema.Schema.Type<typeof SearchResponseDtoSchema>

export const SearchStatisticsResponseDtoSchema = Schema.Struct({
  total: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of matching assets' }),
})

export type SearchStatisticsResponseDtoSchema = Schema.Schema.Type<
  typeof SearchStatisticsResponseDtoSchema
>

export const SearchSuggestionTypeSchema = Schema.Literals([
  'country',
  'state',
  'city',
  'camera-make',
  'camera-model',
  'camera-lens-model',
]).annotate({ description: 'Suggestion type' })

export type SearchSuggestionTypeSchema = Schema.Schema.Type<typeof SearchSuggestionTypeSchema>

export const ServerAboutResponseDtoSchema = Schema.Struct({
  build: Schema.optionalKey(Schema.String.annotate({ description: 'Build identifier' })),
  buildImage: Schema.optionalKey(Schema.String.annotate({ description: 'Build image name' })),
  buildImageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Build image URL' })),
  buildUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Build URL' })),
  exiftool: Schema.optionalKey(Schema.String.annotate({ description: 'ExifTool version' })),
  ffmpeg: Schema.optionalKey(Schema.String.annotate({ description: 'FFmpeg version' })),
  imagemagick: Schema.optionalKey(Schema.String.annotate({ description: 'ImageMagick version' })),
  libvips: Schema.optionalKey(Schema.String.annotate({ description: 'libvips version' })),
  licensed: Schema.Boolean.annotate({ description: 'Whether the server is licensed' }),
  nodejs: Schema.optionalKey(Schema.String.annotate({ description: 'Node.js version' })),
  repository: Schema.optionalKey(Schema.String.annotate({ description: 'Repository name' })),
  repositoryUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Repository URL' })),
  sourceCommit: Schema.optionalKey(Schema.String.annotate({ description: 'Source commit hash' })),
  sourceRef: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source reference (branch/tag)' }),
  ),
  sourceUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Source URL' })),
  thirdPartyBugFeatureUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third-party bug/feature URL' }),
  ),
  thirdPartyDocumentationUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third-party documentation URL' }),
  ),
  thirdPartySourceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third-party source URL' }),
  ),
  thirdPartySupportUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third-party support URL' }),
  ),
  version: Schema.String.annotate({ description: 'Server version' }),
  versionUrl: Schema.String.annotate({ description: 'URL to version information' }),
})

export type ServerAboutResponseDtoSchema = Schema.Schema.Type<typeof ServerAboutResponseDtoSchema>

export const ServerApkLinksDtoSchema = Schema.Struct({
  arm64v8a: Schema.String.annotate({ description: 'APK download link for ARM64 v8a architecture' }),
  armeabiv7a: Schema.String.annotate({
    description: 'APK download link for ARM EABI v7a architecture',
  }),
  universal: Schema.String.annotate({
    description: 'APK download link for universal architecture',
  }),
  x86_64: Schema.String.annotate({ description: 'APK download link for x86_64 architecture' }),
})

export type ServerApkLinksDtoSchema = Schema.Schema.Type<typeof ServerApkLinksDtoSchema>

export const ServerConfigDtoSchema = Schema.Struct({
  externalDomain: Schema.String.annotate({ description: 'External domain URL' }),
  isInitialized: Schema.Boolean.annotate({
    description: 'Whether the server has been initialized',
  }),
  isOnboarded: Schema.Boolean.annotate({
    description: 'Whether the admin has completed onboarding',
  }),
  loginPageMessage: Schema.String.annotate({ description: 'Login page message' }),
  maintenanceMode: Schema.Boolean.annotate({ description: 'Whether maintenance mode is active' }),
  mapDarkStyleUrl: Schema.String.annotate({ description: 'Map dark style URL' }),
  mapLightStyleUrl: Schema.String.annotate({ description: 'Map light style URL' }),
  minFaces: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'People min faces server default' }),
  oauthAccountManagementUrl: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ).annotate({ description: 'OAuth account management URL' }),
  oauthButtonText: Schema.String.annotate({ description: 'OAuth button text' }),
  publicUsers: Schema.Boolean.annotate({
    description: 'Whether public user registration is enabled',
  }),
  trashDays: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of days before trashed assets are permanently deleted' }),
  userDeleteDelay: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Delay in days before deleted users are permanently removed' }),
})

export type ServerConfigDtoSchema = Schema.Schema.Type<typeof ServerConfigDtoSchema>

export const ServerFeatureLevelSchema = Schema.Literals([1, 2, 3]).annotate({
  description: 'Server feature level',
})

export type ServerFeatureLevelSchema = Schema.Schema.Type<typeof ServerFeatureLevelSchema>

export const ServerFeaturesDtoSchema = Schema.Struct({
  backups: Schema.Boolean.annotate({ description: 'Whether the backups feature is enabled' }),
  configFile: Schema.Boolean.annotate({ description: 'Whether config file is available' }),
  duplicateDetection: Schema.Boolean.annotate({
    description: 'Whether duplicate detection is enabled',
  }),
  email: Schema.Boolean.annotate({ description: 'Whether email notifications are enabled' }),
  facialRecognition: Schema.Boolean.annotate({
    description: 'Whether facial recognition is enabled',
  }),
  importFaces: Schema.Boolean.annotate({ description: 'Whether face import is enabled' }),
  map: Schema.Boolean.annotate({ description: 'Whether map feature is enabled' }),
  oauth: Schema.Boolean.annotate({ description: 'Whether OAuth is enabled' }),
  oauthAutoLaunch: Schema.Boolean.annotate({ description: 'Whether OAuth auto-launch is enabled' }),
  ocr: Schema.Boolean.annotate({ description: 'Whether OCR is enabled' }),
  passwordLogin: Schema.Boolean.annotate({ description: 'Whether password login is enabled' }),
  realtimeTranscoding: Schema.Boolean.annotate({
    description: 'Whether real-time transcoding is enabled',
  }),
  reverseGeocoding: Schema.Boolean.annotate({
    description: 'Whether reverse geocoding is enabled',
  }),
  search: Schema.Boolean.annotate({ description: 'Whether search is enabled' }),
  sidecar: Schema.Boolean.annotate({ description: 'Whether sidecar files are supported' }),
  smartSearch: Schema.Boolean.annotate({ description: 'Whether smart search is enabled' }),
  trash: Schema.Boolean.annotate({ description: 'Whether trash feature is enabled' }),
})

export type ServerFeaturesDtoSchema = Schema.Schema.Type<typeof ServerFeaturesDtoSchema>

export const ServerMediaTypesResponseDtoSchema = Schema.Struct({
  image: Schema.Array(Schema.String).annotate({ description: 'Supported image MIME types' }),
  sidecar: Schema.Array(Schema.String).annotate({ description: 'Supported sidecar MIME types' }),
  video: Schema.Array(Schema.String).annotate({ description: 'Supported video MIME types' }),
})

export type ServerMediaTypesResponseDtoSchema = Schema.Schema.Type<
  typeof ServerMediaTypesResponseDtoSchema
>

export const ServerPingResponseSchema = Schema.Struct({
  res: Schema.String.annotate({ jsonSchemaExamples: ['pong'] }),
})

export type ServerPingResponseSchema = Schema.Schema.Type<typeof ServerPingResponseSchema>

export const UsageByUserDtoSchema = Schema.Struct({
  photos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of photos' }),
  quotaSizeInBytes: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'User quota size in bytes (null if unlimited)' }),
  usage: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total storage usage in bytes' }),
  usagePhotos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Storage usage for photos in bytes' }),
  usageVideos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Storage usage for videos in bytes' }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  userName: Schema.String.annotate({ description: 'User name' }),
  videos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of videos' }),
})

export type UsageByUserDtoSchema = Schema.Schema.Type<typeof UsageByUserDtoSchema>

export const ServerStatsResponseDtoSchema = Schema.Struct({
  photos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of photos' }),
  usage: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total storage usage in bytes' }),
  usageByUser: Schema.Array(UsageByUserDtoSchema).annotate({
    description: 'Array of usage for each user',
  }),
  usagePhotos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Storage usage for photos in bytes' }),
  usageVideos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Storage usage for videos in bytes' }),
  videos: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total number of videos' }),
})

export type ServerStatsResponseDtoSchema = Schema.Schema.Type<typeof ServerStatsResponseDtoSchema>

export const ServerStorageResponseDtoSchema = Schema.Struct({
  diskAvailable: Schema.String.annotate({
    description: 'Available disk space (human-readable format)',
  }),
  diskAvailableRaw: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Available disk space in bytes' }),
  diskSize: Schema.String.annotate({ description: 'Total disk size (human-readable format)' }),
  diskSizeRaw: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Total disk size in bytes' }),
  diskUsagePercentage: Schema.Number.annotate({ description: 'Disk usage percentage (0-100)' }),
  diskUse: Schema.String.annotate({ description: 'Used disk space (human-readable format)' }),
  diskUseRaw: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Used disk space in bytes' }),
})

export type ServerStorageResponseDtoSchema = Schema.Schema.Type<
  typeof ServerStorageResponseDtoSchema
>

export const ServerVersionHistoryResponseDtoSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When this version was first seen',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Version history entry ID' }),
  version: Schema.String.annotate({ description: 'Version string' }),
})

export type ServerVersionHistoryResponseDtoSchema = Schema.Schema.Type<
  typeof ServerVersionHistoryResponseDtoSchema
>

export const SessionCreateDtoSchema = Schema.Struct({
  deviceOS: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Device OS' })),
  deviceType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Device type' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Session duration in seconds' }),
  ),
})

export type SessionCreateDtoSchema = Schema.Schema.Type<typeof SessionCreateDtoSchema>

export const SessionCreateResponseDtoSchema = Schema.Struct({
  appVersion: Schema.NullOr(Schema.String).annotate({ description: 'App version' }),
  createdAt: Schema.String.annotate({ description: 'Creation date' }),
  current: Schema.Boolean.annotate({ description: 'Is current session' }),
  deviceOS: Schema.NullOr(Schema.String).annotate({ description: 'Device OS' }),
  deviceType: Schema.NullOr(Schema.String).annotate({ description: 'Device type' }),
  expiresAt: Schema.optionalKey(Schema.String.annotate({ description: 'Expiration date' })),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Session ID' }),
  isPendingSyncReset: Schema.Boolean.annotate({ description: 'Is pending sync reset' }),
  token: Schema.String.annotate({ description: 'Session token' }),
  updatedAt: Schema.String.annotate({ description: 'Last update date' }),
})

export type SessionCreateResponseDtoSchema = Schema.Schema.Type<
  typeof SessionCreateResponseDtoSchema
>

export const SessionResponseDtoSchema = Schema.Struct({
  appVersion: Schema.NullOr(Schema.String).annotate({ description: 'App version' }),
  createdAt: Schema.String.annotate({ description: 'Creation date' }),
  current: Schema.Boolean.annotate({ description: 'Is current session' }),
  deviceOS: Schema.NullOr(Schema.String).annotate({ description: 'Device OS' }),
  deviceType: Schema.NullOr(Schema.String).annotate({ description: 'Device type' }),
  expiresAt: Schema.optionalKey(Schema.String.annotate({ description: 'Expiration date' })),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Session ID' }),
  isPendingSyncReset: Schema.Boolean.annotate({ description: 'Is pending sync reset' }),
  updatedAt: Schema.String.annotate({ description: 'Last update date' }),
})

export type SessionResponseDtoSchema = Schema.Schema.Type<typeof SessionResponseDtoSchema>

export const SessionUnlockDtoSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User password (required if PIN code is not provided)',
      jsonSchemaExamples: ['password'],
    }),
  ),
  pinCode: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
      description: 'New PIN code (4-6 digits)',
      jsonSchemaExamples: ['123456'],
    }),
  ),
})

export type SessionUnlockDtoSchema = Schema.Schema.Type<typeof SessionUnlockDtoSchema>

export const SessionUpdateDtoSchema = Schema.Struct({
  isPendingSyncReset: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Reset pending sync state' }),
  ),
})

export type SessionUpdateDtoSchema = Schema.Schema.Type<typeof SessionUpdateDtoSchema>

export const SetMaintenanceModeDtoSchema = Schema.Struct({
  action: MaintenanceActionSchema,
  restoreBackupFilename: Schema.optionalKey(
    Schema.String.annotate({ description: 'Restore backup filename' }),
  ),
  rollbackRepositoryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rollback repository ID' }),
  ),
  rollbackSnapshotId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rollback snapshot ID' }),
  ),
})

export type SetMaintenanceModeDtoSchema = Schema.Schema.Type<typeof SetMaintenanceModeDtoSchema>

export const SharedLinkTypeSchema = Schema.Literals(['ALBUM', 'INDIVIDUAL']).annotate({
  description: 'Shared link type',
})

export type SharedLinkTypeSchema = Schema.Schema.Type<typeof SharedLinkTypeSchema>

export const SharedLinkCreateDtoSchema = Schema.Struct({
  albumId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Album ID (for album sharing)' }),
  ),
  allowDownload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Allow downloads',
  }),
  allowUpload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow uploads',
  }),
  assetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Asset IDs (for individual assets)' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link description' }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Expiration date',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link password' }),
  ),
  showMetadata: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Show metadata',
  }),
  slug: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom URL slug' }),
  ),
  type: SharedLinkTypeSchema,
})

export type SharedLinkCreateDtoSchema = Schema.Schema.Type<typeof SharedLinkCreateDtoSchema>

export const SharedLinkEditDtoSchema = Schema.Struct({
  allowDownload: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Allow downloads' })),
  allowUpload: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Allow uploads' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link description' }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Expiration date',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Link password' }),
  ),
  showMetadata: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Show metadata' })),
  slug: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom URL slug' }),
  ),
})

export type SharedLinkEditDtoSchema = Schema.Schema.Type<typeof SharedLinkEditDtoSchema>

export const SharedLinkLoginDtoSchema = Schema.Struct({
  password: Schema.String.annotate({
    description: 'Shared link password',
    jsonSchemaExamples: ['password'],
  }),
})

export type SharedLinkLoginDtoSchema = Schema.Schema.Type<typeof SharedLinkLoginDtoSchema>

export const SharedLinkResponseDtoSchema = Schema.Struct({
  album: Schema.optionalKey(AlbumResponseDtoSchema),
  allowDownload: Schema.Boolean.annotate({ description: 'Allow downloads' }),
  allowUpload: Schema.Boolean.annotate({ description: 'Allow uploads' }),
  assets: Schema.Array(AssetResponseDtoSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  description: Schema.NullOr(Schema.String).annotate({ description: 'Link description' }),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Expiration date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Shared link ID' }),
  key: Schema.String.annotate({ description: 'Encryption key (base64url)' }),
  password: Schema.NullOr(Schema.String).annotate({ description: 'Has password' }),
  showMetadata: Schema.Boolean.annotate({ description: 'Show metadata' }),
  slug: Schema.NullOr(Schema.String).annotate({ description: 'Custom URL slug' }),
  type: SharedLinkTypeSchema,
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner user ID' }),
}).annotate({ description: 'Shared link response' })

export type SharedLinkResponseDtoSchema = Schema.Schema.Type<typeof SharedLinkResponseDtoSchema>

export const SharedLinksResponseSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether shared links are enabled' }),
  sidebarWeb: Schema.Boolean.annotate({
    description: 'Whether shared links appear in web sidebar',
  }),
})

export type SharedLinksResponseSchema = Schema.Schema.Type<typeof SharedLinksResponseSchema>

export const SharedLinksUpdateSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether shared links are enabled' }),
  ),
  sidebarWeb: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether shared links appear in web sidebar' }),
  ),
})

export type SharedLinksUpdateSchema = Schema.Schema.Type<typeof SharedLinksUpdateSchema>

export const SharingDirectionSchema = Schema.Literals(['shared-by', 'shared-with']).annotate({
  description: 'Sharing direction',
})

export type SharingDirectionSchema = Schema.Schema.Type<typeof SharingDirectionSchema>

export const SignUpDtoSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email', jsonSchemaExamples: ['testuser@email.com'] }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'User name',
    jsonSchemaExamples: ['Admin'],
  }),
  password: Schema.String.annotate({
    description: 'User password',
    jsonSchemaExamples: ['password'],
  }),
})

export type SignUpDtoSchema = Schema.Schema.Type<typeof SignUpDtoSchema>

export const SmartSearchDtoSchema = Schema.Struct({
  albumIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by album IDs', jsonSchemaDeprecated: true }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by city name',
      jsonSchemaDeprecated: true,
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by country name',
      jsonSchemaDeprecated: true,
    }),
  ),
  createdAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  createdBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  filter: Schema.optionalKey(SearchFilterSchema),
  isEncoded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by encoded status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isFavorite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by favorite status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isMotion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by motion photo status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isNotInAlbum: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter assets not in any album',
      jsonSchemaDeprecated: true,
    }),
  ),
  isOffline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by offline status',
      jsonSchemaDeprecated: true,
    }),
  ),
  language: Schema.optionalKey(Schema.String.annotate({ description: 'Search language code' })),
  lensModel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by lens model',
      jsonSchemaDeprecated: true,
    }),
  ),
  libraryId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Library ID to filter by', jsonSchemaDeprecated: true }),
  ),
  make: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera make',
      jsonSchemaDeprecated: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera model',
      jsonSchemaDeprecated: true,
    }),
  ),
  ocr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by OCR text content',
      jsonSchemaDeprecated: true,
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ).annotate({ description: 'Page number', jsonSchemaDeprecated: true }),
  ),
  personIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by person IDs', jsonSchemaDeprecated: true }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'Natural language search query' }),
  ),
  queryAssetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Asset ID to use as search reference' }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(5),
      ),
    ).annotate({
      description: 'Filter by rating [1-5], or null for unrated',
      jsonSchemaDeprecated: true,
    }),
  ),
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({ description: 'Number of results to return' }),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by state/province name',
      jsonSchemaDeprecated: true,
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ).annotate({ description: 'Filter by tag IDs', jsonSchemaDeprecated: true }),
  ),
  takenAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  takenBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(AssetTypeEnumSchema.annotate({ jsonSchemaDeprecated: true })),
  updatedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  updatedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema.annotate({ jsonSchemaDeprecated: true })),
  withDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include deleted assets', jsonSchemaDeprecated: true }),
  ),
  withExif: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include EXIF data in response' }),
  ),
})

export type SmartSearchDtoSchema = Schema.Schema.Type<typeof SmartSearchDtoSchema>

export const StackCreateDtoSchema = Schema.Struct({
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  )
    .check(Schema.isMinLength(2))
    .annotate({ description: 'Asset IDs (first becomes primary, min 2)' }),
})

export type StackCreateDtoSchema = Schema.Schema.Type<typeof StackCreateDtoSchema>

export const StackResponseDtoSchema = Schema.Struct({
  assets: Schema.Array(AssetResponseDtoSchema),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Stack ID' }),
  primaryAssetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Primary asset ID' }),
}).annotate({ description: 'Stack response' })

export type StackResponseDtoSchema = Schema.Schema.Type<typeof StackResponseDtoSchema>

export const StackUpdateDtoSchema = Schema.Struct({
  primaryAssetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Primary asset ID' }),
  ),
})

export type StackUpdateDtoSchema = Schema.Schema.Type<typeof StackUpdateDtoSchema>

export const StatisticsSearchDtoSchema = Schema.Struct({
  albumIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by album IDs', jsonSchemaDeprecated: true }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by city name',
      jsonSchemaDeprecated: true,
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by country name',
      jsonSchemaDeprecated: true,
    }),
  ),
  createdAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  createdBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by creation date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by description text',
      jsonSchemaDeprecated: true,
    }),
  ),
  filter: Schema.optionalKey(SearchFilterSchema),
  isEncoded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by encoded status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isFavorite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by favorite status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isMotion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by motion photo status',
      jsonSchemaDeprecated: true,
    }),
  ),
  isNotInAlbum: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter assets not in any album',
      jsonSchemaDeprecated: true,
    }),
  ),
  isOffline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Filter by offline status',
      jsonSchemaDeprecated: true,
    }),
  ),
  lensModel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by lens model',
      jsonSchemaDeprecated: true,
    }),
  ),
  libraryId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Library ID to filter by', jsonSchemaDeprecated: true }),
  ),
  make: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera make',
      jsonSchemaDeprecated: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by camera model',
      jsonSchemaDeprecated: true,
    }),
  ),
  ocr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by OCR text content',
      jsonSchemaDeprecated: true,
    }),
  ),
  personIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Filter by person IDs', jsonSchemaDeprecated: true }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(5),
      ),
    ).annotate({
      description: 'Filter by rating [1-5], or null for unrated',
      jsonSchemaDeprecated: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Filter by state/province name',
      jsonSchemaDeprecated: true,
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isUUID(),
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ).annotate({ description: 'Filter by tag IDs', jsonSchemaDeprecated: true }),
  ),
  takenAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  takenBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by taken date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  trashedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by trash date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(AssetTypeEnumSchema.annotate({ jsonSchemaDeprecated: true })),
  updatedAfter: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (after)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  updatedBefore: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter by update date (before)',
      jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      jsonSchemaDeprecated: true,
    }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema.annotate({ jsonSchemaDeprecated: true })),
})

export type StatisticsSearchDtoSchema = Schema.Schema.Type<typeof StatisticsSearchDtoSchema>

export const StorageTemplatePresetDtoSchema = Schema.Struct({
  preview: Schema.String.annotate({ description: 'Example path rendered from the preset' }),
  template: Schema.String.annotate({ description: 'Preset storage template' }),
})

export type StorageTemplatePresetDtoSchema = Schema.Schema.Type<
  typeof StorageTemplatePresetDtoSchema
>

export const StorageTemplateOptionsResponseDtoSchema = Schema.Struct({
  dayOptions: Schema.Array(Schema.String).annotate({
    description: 'Available day format options for storage template',
  }),
  hourOptions: Schema.Array(Schema.String).annotate({
    description: 'Available hour format options for storage template',
  }),
  minuteOptions: Schema.Array(Schema.String).annotate({
    description: 'Available minute format options for storage template',
  }),
  monthOptions: Schema.Array(Schema.String).annotate({
    description: 'Available month format options for storage template',
  }),
  presets: Schema.Array(StorageTemplatePresetDtoSchema).annotate({
    description: 'Preset storage templates with an example path',
  }),
  secondOptions: Schema.Array(Schema.String).annotate({
    description: 'Available second format options for storage template',
  }),
  weekOptions: Schema.Array(Schema.String).annotate({
    description: 'Available week format options for storage template',
  }),
  yearOptions: Schema.Array(Schema.String).annotate({
    description: 'Available year format options for storage template',
  }),
})

export type StorageTemplateOptionsResponseDtoSchema = Schema.Schema.Type<
  typeof StorageTemplateOptionsResponseDtoSchema
>

export const StorageTemplatePreviewDtoSchema = Schema.Struct({
  template: Schema.String.annotate({ description: 'Storage template' }),
})

export type StorageTemplatePreviewDtoSchema = Schema.Schema.Type<
  typeof StorageTemplatePreviewDtoSchema
>

export const StorageTemplatePreviewResponseDtoSchema = Schema.Struct({
  preview: Schema.String.annotate({ description: 'Example path rendered from the template' }),
})

export type StorageTemplatePreviewResponseDtoSchema = Schema.Schema.Type<
  typeof StorageTemplatePreviewResponseDtoSchema
>

export const SyncEntityTypeSchema = Schema.Literals([
  'AuthUserV1',
  'AuthUserV2',
  'UserV1',
  'UserDeleteV1',
  'AssetV1',
  'AssetV2',
  'AssetDeleteV1',
  'AssetExifV1',
  'AssetEditV1',
  'AssetEditDeleteV1',
  'AssetMetadataV1',
  'AssetMetadataDeleteV1',
  'AssetOcrV1',
  'AssetOcrDeleteV1',
  'PartnerV1',
  'PartnerDeleteV1',
  'PartnerAssetV1',
  'PartnerAssetV2',
  'PartnerAssetBackfillV1',
  'PartnerAssetBackfillV2',
  'PartnerAssetDeleteV1',
  'PartnerAssetExifV1',
  'PartnerAssetExifBackfillV1',
  'PartnerStackBackfillV1',
  'PartnerStackDeleteV1',
  'PartnerStackV1',
  'AlbumV1',
  'AlbumV2',
  'AlbumDeleteV1',
  'AlbumUserV1',
  'AlbumUserBackfillV1',
  'AlbumUserDeleteV1',
  'AlbumAssetCreateV1',
  'AlbumAssetCreateV2',
  'AlbumAssetUpdateV1',
  'AlbumAssetUpdateV2',
  'AlbumAssetBackfillV1',
  'AlbumAssetBackfillV2',
  'AlbumAssetExifCreateV1',
  'AlbumAssetExifUpdateV1',
  'AlbumAssetExifBackfillV1',
  'AlbumToAssetV1',
  'AlbumToAssetDeleteV1',
  'AlbumToAssetBackfillV1',
  'MemoryV1',
  'MemoryV2',
  'MemoryDeleteV1',
  'MemoryToAssetV1',
  'MemoryToAssetV2',
  'MemoryToAssetDeleteV1',
  'StackV1',
  'StackDeleteV1',
  'PersonV1',
  'PersonDeleteV1',
  'AssetFaceV1',
  'AssetFaceV2',
  'AssetFaceV3',
  'AssetFaceDeleteV1',
  'UserMetadataV1',
  'UserMetadataDeleteV1',
  'SyncAckV1',
  'SyncResetV1',
  'SyncCompleteV1',
  'SyncPendingResetV1',
]).annotate({ description: 'Sync entity type' })

export type SyncEntityTypeSchema = Schema.Schema.Type<typeof SyncEntityTypeSchema>

export const SyncAckDeleteDtoSchema = Schema.Struct({
  types: Schema.optionalKey(
    Schema.Array(SyncEntityTypeSchema).annotate({
      description: 'Sync entity types to delete acks for',
    }),
  ),
})

export type SyncAckDeleteDtoSchema = Schema.Schema.Type<typeof SyncAckDeleteDtoSchema>

export const SyncAckDtoSchema = Schema.Struct({
  ack: Schema.String.annotate({ description: 'Acknowledgment ID' }),
  type: SyncEntityTypeSchema,
})

export type SyncAckDtoSchema = Schema.Schema.Type<typeof SyncAckDtoSchema>

export const SyncAckSetDtoSchema = Schema.Struct({
  acks: Schema.Array(Schema.String)
    .check(Schema.isMaxLength(1000))
    .annotate({ description: 'Acknowledgment IDs (max 1000)' }),
})

export type SyncAckSetDtoSchema = Schema.Schema.Type<typeof SyncAckSetDtoSchema>

export const SyncAckV1Schema = Schema.Struct({})

export type SyncAckV1Schema = Schema.Schema.Type<typeof SyncAckV1Schema>

export const SyncAlbumDeleteV1Schema = Schema.Struct({
  albumId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
})

export type SyncAlbumDeleteV1Schema = Schema.Schema.Type<typeof SyncAlbumDeleteV1Schema>

export const SyncAlbumToAssetDeleteV1Schema = Schema.Struct({
  albumId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
})

export type SyncAlbumToAssetDeleteV1Schema = Schema.Schema.Type<
  typeof SyncAlbumToAssetDeleteV1Schema
>

export const SyncAlbumToAssetV1Schema = Schema.Struct({
  albumId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
})

export type SyncAlbumToAssetV1Schema = Schema.Schema.Type<typeof SyncAlbumToAssetV1Schema>

export const SyncAlbumUserDeleteV1Schema = Schema.Struct({
  albumId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type SyncAlbumUserDeleteV1Schema = Schema.Schema.Type<typeof SyncAlbumUserDeleteV1Schema>

export const SyncAlbumUserV1Schema = Schema.Struct({
  albumId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  role: AlbumUserRoleSchema,
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type SyncAlbumUserV1Schema = Schema.Schema.Type<typeof SyncAlbumUserV1Schema>

export const SyncAlbumV1Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  description: Schema.String.annotate({ description: 'Album description' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  isActivityEnabled: Schema.Boolean.annotate({ description: 'Is activity enabled' }),
  name: Schema.String.annotate({ description: 'Album name' }),
  order: AssetOrderSchema,
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  thumbnailAssetId: Schema.NullOr(Schema.String).annotate({ description: 'Thumbnail asset ID' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Updated at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncAlbumV1Schema = Schema.Schema.Type<typeof SyncAlbumV1Schema>

export const SyncAlbumV2Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  description: Schema.String.annotate({ description: 'Album description' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Album ID' }),
  isActivityEnabled: Schema.Boolean.annotate({ description: 'Is activity enabled' }),
  name: Schema.String.annotate({ description: 'Album name' }),
  order: AssetOrderSchema,
  thumbnailAssetId: Schema.NullOr(Schema.String).annotate({ description: 'Thumbnail asset ID' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Updated at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncAlbumV2Schema = Schema.Schema.Type<typeof SyncAlbumV2Schema>

export const SyncAssetDeleteV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
})

export type SyncAssetDeleteV1Schema = Schema.Schema.Type<typeof SyncAssetDeleteV1Schema>

export const SyncAssetEditDeleteV1Schema = Schema.Struct({
  editId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Edit ID' }),
})

export type SyncAssetEditDeleteV1Schema = Schema.Schema.Type<typeof SyncAssetEditDeleteV1Schema>

export const SyncAssetEditV1Schema = Schema.Struct({
  action: AssetEditActionSchema,
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Edit ID' }),
  parameters: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Edit parameters',
  }),
  sequence: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Edit sequence' }),
})

export type SyncAssetEditV1Schema = Schema.Schema.Type<typeof SyncAssetEditV1Schema>

export const SyncAssetExifV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  city: Schema.NullOr(Schema.String).annotate({ description: 'City' }),
  country: Schema.NullOr(Schema.String).annotate({ description: 'Country' }),
  dateTimeOriginal: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Date time original',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  description: Schema.NullOr(Schema.String).annotate({ description: 'Description' }),
  exifImageHeight: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Exif image height' }),
  exifImageWidth: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Exif image width' }),
  exposureTime: Schema.NullOr(Schema.String).annotate({ description: 'Exposure time' }),
  fNumber: Schema.NullOr(Schema.Number).annotate({ description: 'F number' }),
  fileSizeInByte: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'File size in byte' }),
  focalLength: Schema.NullOr(Schema.Number).annotate({ description: 'Focal length' }),
  fps: Schema.NullOr(Schema.Number).annotate({ description: 'FPS' }),
  iso: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'ISO' }),
  latitude: Schema.NullOr(Schema.Number).annotate({ description: 'Latitude' }),
  lensModel: Schema.NullOr(Schema.String).annotate({ description: 'Lens model' }),
  longitude: Schema.NullOr(Schema.Number).annotate({ description: 'Longitude' }),
  make: Schema.NullOr(Schema.String).annotate({ description: 'Make' }),
  model: Schema.NullOr(Schema.String).annotate({ description: 'Model' }),
  modifyDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Modify date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  orientation: Schema.NullOr(Schema.String).annotate({ description: 'Orientation' }),
  profileDescription: Schema.NullOr(Schema.String).annotate({ description: 'Profile description' }),
  projectionType: Schema.NullOr(Schema.String).annotate({ description: 'Projection type' }),
  rating: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Rating' }),
  state: Schema.NullOr(Schema.String).annotate({ description: 'State' }),
  timeZone: Schema.NullOr(Schema.String).annotate({ description: 'Time zone' }),
})

export type SyncAssetExifV1Schema = Schema.Schema.Type<typeof SyncAssetExifV1Schema>

export const SyncAssetFaceDeleteV1Schema = Schema.Struct({
  assetFaceId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset face ID' }),
})

export type SyncAssetFaceDeleteV1Schema = Schema.Schema.Type<typeof SyncAssetFaceDeleteV1Schema>

export const SyncAssetFaceV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  boundingBoxX1: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box X1' }),
  boundingBoxX2: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box X2' }),
  boundingBoxY1: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box Y1' }),
  boundingBoxY2: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box Y2' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset face ID' }),
  imageHeight: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image height' }),
  imageWidth: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image width' }),
  personId: Schema.NullOr(Schema.String).annotate({ description: 'Person ID' }),
  sourceType: Schema.String.annotate({ description: 'Source type' }),
})

export type SyncAssetFaceV1Schema = Schema.Schema.Type<typeof SyncAssetFaceV1Schema>

export const SyncAssetFaceV3Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  boundingBoxX1: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box X1' }),
  boundingBoxX2: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box X2' }),
  boundingBoxY1: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box Y1' }),
  boundingBoxY2: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Bounding box Y2' }),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Face deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset face ID' }),
  imageHeight: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image height' }),
  imageWidth: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Image width' }),
  isVisible: Schema.Boolean.annotate({ description: 'Is the face visible in the asset' }),
  personId: Schema.NullOr(Schema.String).annotate({ description: 'Person ID' }),
  sourceType: Schema.String.annotate({ description: 'Source type' }),
})

export type SyncAssetFaceV3Schema = Schema.Schema.Type<typeof SyncAssetFaceV3Schema>

export const SyncAssetMetadataDeleteV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  key: Schema.String.annotate({ description: 'Key' }),
})

export type SyncAssetMetadataDeleteV1Schema = Schema.Schema.Type<
  typeof SyncAssetMetadataDeleteV1Schema
>

export const SyncAssetMetadataV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  key: Schema.String.annotate({ description: 'Key' }),
  value: Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Value' }),
})

export type SyncAssetMetadataV1Schema = Schema.Schema.Type<typeof SyncAssetMetadataV1Schema>

export const SyncAssetOcrDeleteV1Schema = Schema.Struct({
  assetId: Schema.String.annotate({ description: 'Original asset ID of the deleted OCR entry' }),
  deletedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the OCR entry was deleted',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  id: Schema.String.annotate({ description: 'Audit row ID of the deleted OCR entry' }),
})

export type SyncAssetOcrDeleteV1Schema = Schema.Schema.Type<typeof SyncAssetOcrDeleteV1Schema>

export const SyncAssetOcrV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  boxScore: Schema.Number.annotate({ description: 'Confidence score of the bounding box' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'OCR entry ID' }),
  isVisible: Schema.Boolean.annotate({ description: 'Whether the OCR entry is visible' }),
  text: Schema.String.annotate({ description: 'Recognized text content' }),
  textScore: Schema.Number.annotate({ description: 'Confidence score of the recognized text' }),
  x1: Schema.Number.annotate({ description: 'Top-left X coordinate (normalized 0–1)' }),
  x2: Schema.Number.annotate({ description: 'Top-right X coordinate (normalized 0–1)' }),
  x3: Schema.Number.annotate({ description: 'Bottom-right X coordinate (normalized 0–1)' }),
  x4: Schema.Number.annotate({ description: 'Bottom-left X coordinate (normalized 0–1)' }),
  y1: Schema.Number.annotate({ description: 'Top-left Y coordinate (normalized 0–1)' }),
  y2: Schema.Number.annotate({ description: 'Top-right Y coordinate (normalized 0–1)' }),
  y3: Schema.Number.annotate({ description: 'Bottom-right Y coordinate (normalized 0–1)' }),
  y4: Schema.Number.annotate({ description: 'Bottom-left Y coordinate (normalized 0–1)' }),
})

export type SyncAssetOcrV1Schema = Schema.Schema.Type<typeof SyncAssetOcrV1Schema>

export const SyncAssetV1Schema = Schema.Struct({
  checksum: Schema.String.annotate({ description: 'Checksum' }),
  createdAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Uploaded to Immich at',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  duration: Schema.NullOr(Schema.String).annotate({ description: 'Duration' }),
  fileCreatedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'File created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  fileModifiedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'File modified at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  height: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Asset height' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  isEdited: Schema.Boolean.annotate({ description: 'Is edited' }),
  isFavorite: Schema.Boolean.annotate({ description: 'Is favorite' }),
  libraryId: Schema.NullOr(Schema.String).annotate({ description: 'Library ID' }),
  livePhotoVideoId: Schema.NullOr(Schema.String).annotate({ description: 'Live photo video ID' }),
  localDateTime: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Local date time', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  originalFileName: Schema.String.annotate({ description: 'Original file name' }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  stackId: Schema.NullOr(Schema.String).annotate({ description: 'Stack ID' }),
  thumbhash: Schema.NullOr(Schema.String).annotate({ description: 'Thumbhash' }),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Asset width' }),
})

export type SyncAssetV1Schema = Schema.Schema.Type<typeof SyncAssetV1Schema>

export const SyncAssetV2Schema = Schema.Struct({
  checksum: Schema.String.annotate({ description: 'Checksum' }),
  createdAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Uploaded to Immich at',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  duration: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ).annotate({ description: 'Duration' }),
  fileCreatedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'File created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  fileModifiedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'File modified at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  height: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Asset height' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  isEdited: Schema.Boolean.annotate({ description: 'Is edited' }),
  isFavorite: Schema.Boolean.annotate({ description: 'Is favorite' }),
  libraryId: Schema.NullOr(Schema.String).annotate({ description: 'Library ID' }),
  livePhotoVideoId: Schema.NullOr(Schema.String).annotate({ description: 'Live photo video ID' }),
  localDateTime: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Local date time', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  originalFileName: Schema.String.annotate({ description: 'Original file name' }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  stackId: Schema.NullOr(Schema.String).annotate({ description: 'Stack ID' }),
  thumbhash: Schema.NullOr(Schema.String).annotate({ description: 'Thumbhash' }),
  type: AssetTypeEnumSchema,
  visibility: AssetVisibilitySchema,
  width: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Asset width' }),
})

export type SyncAssetV2Schema = Schema.Schema.Type<typeof SyncAssetV2Schema>

export const SyncAuthUserV1Schema = Schema.Struct({
  avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'User deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  email: Schema.String.annotate({ description: 'User email' }),
  hasProfileImage: Schema.Boolean.annotate({ description: 'User has profile image' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  isAdmin: Schema.Boolean.annotate({ description: 'User is admin' }),
  name: Schema.String.annotate({ description: 'User name' }),
  oauthId: Schema.String.annotate({ description: 'User OAuth ID' }),
  pinCode: Schema.NullOr(Schema.String).annotate({ description: 'User pin code' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'User profile changed at',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  quotaSizeInBytes: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Quota size in bytes' }),
  quotaUsageInBytes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Quota usage in bytes' }),
  storageLabel: Schema.NullOr(Schema.String).annotate({ description: 'User storage label' }),
})

export type SyncAuthUserV1Schema = Schema.Schema.Type<typeof SyncAuthUserV1Schema>

export const SyncAuthUserV2Schema = Schema.Struct({
  avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'User deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  email: Schema.String.annotate({ description: 'User email' }),
  hasProfileImage: Schema.Boolean.annotate({ description: 'User has profile image' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  isAdmin: Schema.Boolean.annotate({ description: 'User is admin' }),
  name: Schema.String.annotate({ description: 'User name' }),
  oauthId: Schema.NullOr(Schema.String).annotate({ description: 'User OAuth ID' }),
  pinCode: Schema.NullOr(Schema.String).annotate({ description: 'User pin code' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'User profile changed at',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  quotaSizeInBytes: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-9007199254740991),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Quota size in bytes' }),
  quotaUsageInBytes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Quota usage in bytes' }),
  storageLabel: Schema.NullOr(Schema.String).annotate({ description: 'User storage label' }),
})

export type SyncAuthUserV2Schema = Schema.Schema.Type<typeof SyncAuthUserV2Schema>

export const SyncCompleteV1Schema = Schema.Struct({})

export type SyncCompleteV1Schema = Schema.Schema.Type<typeof SyncCompleteV1Schema>

export const SyncMemoryAssetDeleteV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  memoryId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Memory ID' }),
})

export type SyncMemoryAssetDeleteV1Schema = Schema.Schema.Type<typeof SyncMemoryAssetDeleteV1Schema>

export const SyncMemoryAssetV1Schema = Schema.Struct({
  assetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Asset ID' }),
  memoryId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Memory ID' }),
})

export type SyncMemoryAssetV1Schema = Schema.Schema.Type<typeof SyncMemoryAssetV1Schema>

export const SyncMemoryDeleteV1Schema = Schema.Struct({
  memoryId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Memory ID' }),
})

export type SyncMemoryDeleteV1Schema = Schema.Schema.Type<typeof SyncMemoryDeleteV1Schema>

export const SyncMemoryV1Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  data: Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Data' }),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  hideAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Hide at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Memory ID' }),
  isSaved: Schema.Boolean.annotate({ description: 'Is saved' }),
  memoryAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Memory at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  seenAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Seen at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  showAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Show at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  type: MemoryTypeV1Schema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Updated at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncMemoryV1Schema = Schema.Schema.Type<typeof SyncMemoryV1Schema>

export const SyncMemoryV2Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  data: Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Data' }),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  hideAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Hide at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Memory ID' }),
  isSaved: Schema.Boolean.annotate({ description: 'Is saved' }),
  memoryAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Memory at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  seenAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Seen at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  showAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Show at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  type: MemoryTypeSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Updated at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncMemoryV2Schema = Schema.Schema.Type<typeof SyncMemoryV2Schema>

export const SyncPartnerDeleteV1Schema = Schema.Struct({
  sharedById: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Shared by ID' }),
  sharedWithId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Shared with ID' }),
})

export type SyncPartnerDeleteV1Schema = Schema.Schema.Type<typeof SyncPartnerDeleteV1Schema>

export const SyncPartnerV1Schema = Schema.Struct({
  inTimeline: Schema.Boolean.annotate({ description: 'In timeline' }),
  sharedById: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Shared by ID' }),
  sharedWithId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Shared with ID' }),
})

export type SyncPartnerV1Schema = Schema.Schema.Type<typeof SyncPartnerV1Schema>

export const SyncRequestTypeSchema = Schema.Literals([
  'AlbumsV2',
  'AlbumUsersV1',
  'AlbumToAssetsV1',
  'AlbumAssetsV2',
  'AlbumAssetExifsV1',
  'AssetsV2',
  'AssetExifsV1',
  'AssetEditsV1',
  'AssetMetadataV1',
  'AssetOcrV1',
  'AuthUsersV1',
  'AuthUsersV2',
  'MemoriesV1',
  'MemoriesV2',
  'MemoryToAssetsV1',
  'MemoryToAssetsV2',
  'PartnersV1',
  'PartnerAssetsV2',
  'PartnerAssetExifsV1',
  'PartnerStacksV1',
  'StacksV1',
  'UsersV1',
  'PeopleV1',
  'AssetFacesV2',
  'AssetFacesV3',
  'UserMetadataV1',
  'PendingResetV1',
]).annotate({ description: 'Sync request type' })

export type SyncRequestTypeSchema = Schema.Schema.Type<typeof SyncRequestTypeSchema>

export const SyncPendingResetV1Schema = Schema.Struct({
  type: SyncRequestTypeSchema.annotate({ description: 'Sync request type to reset' }),
})

export type SyncPendingResetV1Schema = Schema.Schema.Type<typeof SyncPendingResetV1Schema>

export const SyncPersonDeleteV1Schema = Schema.Struct({
  personId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Person ID' }),
})

export type SyncPersonDeleteV1Schema = Schema.Schema.Type<typeof SyncPersonDeleteV1Schema>

export const SyncPersonV1Schema = Schema.Struct({
  birthDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Birth date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  color: Schema.NullOr(Schema.String).annotate({ description: 'Color' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  faceAssetId: Schema.NullOr(Schema.String).annotate({ description: 'Face asset ID' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Person ID' }),
  isFavorite: Schema.Boolean.annotate({ description: 'Is favorite' }),
  isHidden: Schema.Boolean.annotate({ description: 'Is hidden' }),
  name: Schema.String.annotate({ description: 'Person name' }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Updated at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncPersonV1Schema = Schema.Schema.Type<typeof SyncPersonV1Schema>

export const SyncResetV1Schema = Schema.Struct({})

export type SyncResetV1Schema = Schema.Schema.Type<typeof SyncResetV1Schema>

export const SyncStackDeleteV1Schema = Schema.Struct({
  stackId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Stack ID' }),
})

export type SyncStackDeleteV1Schema = Schema.Schema.Type<typeof SyncStackDeleteV1Schema>

export const SyncStackV1Schema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Created at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Stack ID' }),
  ownerId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Owner ID' }),
  primaryAssetId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Primary asset ID' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Updated at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type SyncStackV1Schema = Schema.Schema.Type<typeof SyncStackV1Schema>

export const SyncStreamDtoSchema = Schema.Struct({
  reset: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Reset sync state' })),
  types: Schema.Array(SyncRequestTypeSchema).annotate({ description: 'Sync request types' }),
})

export type SyncStreamDtoSchema = Schema.Schema.Type<typeof SyncStreamDtoSchema>

export const SyncUserDeleteV1Schema = Schema.Struct({
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type SyncUserDeleteV1Schema = Schema.Schema.Type<typeof SyncUserDeleteV1Schema>

export const UserMetadataKeySchema = Schema.Literals([
  'preferences',
  'license',
  'onboarding',
]).annotate({ description: 'User metadata key' })

export type UserMetadataKeySchema = Schema.Schema.Type<typeof UserMetadataKeySchema>

export const SyncUserMetadataDeleteV1Schema = Schema.Struct({
  key: UserMetadataKeySchema,
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
})

export type SyncUserMetadataDeleteV1Schema = Schema.Schema.Type<
  typeof SyncUserMetadataDeleteV1Schema
>

export const SyncUserMetadataV1Schema = Schema.Struct({
  key: UserMetadataKeySchema,
  userId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  value: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'User metadata value',
  }),
})

export type SyncUserMetadataV1Schema = Schema.Schema.Type<typeof SyncUserMetadataV1Schema>

export const SyncUserV1Schema = Schema.Struct({
  avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'User deleted at', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  email: Schema.String.annotate({ description: 'User email' }),
  hasProfileImage: Schema.Boolean.annotate({ description: 'User has profile image' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  name: Schema.String.annotate({ description: 'User name' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'User profile changed at',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
})

export type SyncUserV1Schema = Schema.Schema.Type<typeof SyncUserV1Schema>

export const SystemConfigTemplateStorageOptionDtoSchema = Schema.Struct({
  dayOptions: Schema.Array(Schema.String).annotate({
    description: 'Available day format options for storage template',
  }),
  hourOptions: Schema.Array(Schema.String).annotate({
    description: 'Available hour format options for storage template',
  }),
  minuteOptions: Schema.Array(Schema.String).annotate({
    description: 'Available minute format options for storage template',
  }),
  monthOptions: Schema.Array(Schema.String).annotate({
    description: 'Available month format options for storage template',
  }),
  presetOptions: Schema.Array(Schema.String).annotate({
    description: 'Available preset template options',
  }),
  secondOptions: Schema.Array(Schema.String).annotate({
    description: 'Available second format options for storage template',
  }),
  weekOptions: Schema.Array(Schema.String).annotate({
    description: 'Available week format options for storage template',
  }),
  yearOptions: Schema.Array(Schema.String).annotate({
    description: 'Available year format options for storage template',
  }),
})

export type SystemConfigTemplateStorageOptionDtoSchema = Schema.Schema.Type<
  typeof SystemConfigTemplateStorageOptionDtoSchema
>

export const TagBulkAssetsDtoSchema = Schema.Struct({
  assetIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Asset IDs' }),
  tagIds: Schema.Array(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ),
  ).annotate({ description: 'Tag IDs' }),
})

export type TagBulkAssetsDtoSchema = Schema.Schema.Type<typeof TagBulkAssetsDtoSchema>

export const TagBulkAssetsResponseDtoSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets tagged' }),
})

export type TagBulkAssetsResponseDtoSchema = Schema.Schema.Type<
  typeof TagBulkAssetsResponseDtoSchema
>

export const TagCreateDtoSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
      ),
    ).annotate({ description: 'Tag color (hex)' }),
  ),
  name: Schema.String.check(Schema.isPattern(/^[^\/]*$/)).annotate({ description: 'Tag name' }),
  parentId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Parent tag ID' }),
  ),
})

export type TagCreateDtoSchema = Schema.Schema.Type<typeof TagCreateDtoSchema>

export const TagUpdateDtoSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
      ),
    ).annotate({ description: 'Tag color (hex)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[^\/]*$/)).annotate({ description: 'Tag name' }),
  ),
})

export type TagUpdateDtoSchema = Schema.Schema.Type<typeof TagUpdateDtoSchema>

export const TagUpsertDtoSchema = Schema.Struct({
  tags: Schema.Array(Schema.String).annotate({ description: 'Tag names to upsert' }),
})

export type TagUpsertDtoSchema = Schema.Schema.Type<typeof TagUpsertDtoSchema>

export const TagsResponseSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether tags are enabled' }),
  sidebarWeb: Schema.Boolean.annotate({ description: 'Whether tags appear in web sidebar' }),
})

export type TagsResponseSchema = Schema.Schema.Type<typeof TagsResponseSchema>

export const TagsUpdateSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Whether tags are enabled' })),
  sidebarWeb: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether tags appear in web sidebar' }),
  ),
})

export type TagsUpdateSchema = Schema.Schema.Type<typeof TagsUpdateSchema>

export const TemplateDtoSchema = Schema.Struct({
  template: Schema.String.annotate({ description: 'Template name' }),
})

export type TemplateDtoSchema = Schema.Schema.Type<typeof TemplateDtoSchema>

export const TemplateResponseDtoSchema = Schema.Struct({
  html: Schema.String.annotate({ description: 'Template HTML content' }),
  name: Schema.String.annotate({ description: 'Template name' }),
})

export type TemplateResponseDtoSchema = Schema.Schema.Type<typeof TemplateResponseDtoSchema>

export const TestEmailResponseDtoSchema = Schema.Struct({
  messageId: Schema.String.annotate({ description: 'Email message ID' }),
})

export type TestEmailResponseDtoSchema = Schema.Schema.Type<typeof TestEmailResponseDtoSchema>

export const TimeBucketAssetResponseDtoSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: 'Array of city names extracted from EXIF GPS data',
    }),
  ),
  country: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: 'Array of country names extracted from EXIF GPS data',
    }),
  ),
  createdAt: Schema.Array(Schema.String).annotate({
    description: 'Array of UTC timestamps when each asset was originally uploaded to Immich',
  }),
  duration: Schema.Array(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ).annotate({
    description: 'Array of video/gif durations in milliseconds (null for static images)',
  }),
  fileCreatedAt: Schema.Array(Schema.String).annotate({
    description: 'Array of file creation timestamps in UTC',
  }),
  id: Schema.Array(Schema.String).annotate({
    description: 'Array of asset IDs in the time bucket',
  }),
  isFavorite: Schema.Array(Schema.Boolean).annotate({
    description: 'Array indicating whether each asset is favorited',
  }),
  isImage: Schema.Array(Schema.Boolean).annotate({
    description: 'Array indicating whether each asset is an image (false for videos)',
  }),
  isTrashed: Schema.Array(Schema.Boolean).annotate({
    description: 'Array indicating whether each asset is in the trash',
  }),
  latitude: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Number)).annotate({
      description: 'Array of latitude coordinates extracted from EXIF GPS data',
    }),
  ),
  livePhotoVideoId: Schema.Array(Schema.NullOr(Schema.String)).annotate({
    description: 'Array of live photo video asset IDs (null for non-live photos)',
  }),
  localOffsetHours: Schema.Array(Schema.Number).annotate({
    description:
      "Array of UTC offset hours at the time each photo was taken. Positive values are east of UTC, negative values are west of UTC. Values may be fractional (e.g., 5.5 for +05:30, -9.75 for -09:45). Applying this offset to 'fileCreatedAt' will give you the time the photo was taken from the photographer's perspective.",
  }),
  longitude: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Number)).annotate({
      description: 'Array of longitude coordinates extracted from EXIF GPS data',
    }),
  ),
  ownerId: Schema.Array(Schema.String).annotate({
    description: 'Array of owner IDs for each asset',
  }),
  projectionType: Schema.Array(Schema.NullOr(Schema.String)).annotate({
    description:
      'Array of projection types for 360° content (e.g., "EQUIRECTANGULAR", "CUBEFACE", "CYLINDRICAL")',
  }),
  ratio: Schema.Array(Schema.Number).annotate({
    description: 'Array of aspect ratios (width/height) for each asset',
  }),
  stack: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(Schema.Array(Schema.String).check(Schema.isBetweenLength(2, 2))),
    ).annotate({
      description:
        'Array of stack information as [stackId, assetCount] tuples (null for non-stacked assets)',
    }),
  ),
  thumbhash: Schema.Array(Schema.NullOr(Schema.String)).annotate({
    description: 'Array of BlurHash strings for generating asset previews (base64 encoded)',
  }),
  visibility: Schema.Array(AssetVisibilitySchema).annotate({
    description:
      'Array of visibility statuses for each asset (e.g., ARCHIVE, TIMELINE, HIDDEN, LOCKED)',
  }),
})

export type TimeBucketAssetResponseDtoSchema = Schema.Schema.Type<
  typeof TimeBucketAssetResponseDtoSchema
>

export const TimeBucketsResponseDtoSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of assets in this time bucket', jsonSchemaExamples: [42] }),
  timeBucket: Schema.String.annotate({
    description:
      'Time bucket identifier in YYYY-MM-DD format representing the start of the time period',
    jsonSchemaExamples: ['2024-01-01'],
  }),
})

export type TimeBucketsResponseDtoSchema = Schema.Schema.Type<typeof TimeBucketsResponseDtoSchema>

export const TrashResponseDtoSchema = Schema.Struct({
  count: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-9007199254740991),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Number of items in trash' }),
})

export type TrashResponseDtoSchema = Schema.Schema.Type<typeof TrashResponseDtoSchema>

export const UpdateAlbumDtoSchema = Schema.Struct({
  albumName: Schema.optionalKey(Schema.String.annotate({ description: 'Album name' })),
  albumThumbnailAssetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    ).annotate({ description: 'Album thumbnail asset ID' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Album description' }),
  ),
  isActivityEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable activity feed' }),
  ),
  order: Schema.optionalKey(AssetOrderSchema),
})

export type UpdateAlbumDtoSchema = Schema.Schema.Type<typeof UpdateAlbumDtoSchema>

export const UpdateAlbumUserDtoSchema = Schema.Struct({ role: AlbumUserRoleSchema })

export type UpdateAlbumUserDtoSchema = Schema.Schema.Type<typeof UpdateAlbumUserDtoSchema>

export const UpdateAssetDtoSchema = Schema.Struct({
  dateTimeOriginal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Original date and time' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Asset description' }),
  ),
  isFavorite: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Mark as favorite' })),
  latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-90),
      Schema.isLessThanOrEqualTo(90),
    ).annotate({ description: 'Latitude coordinate' }),
  ),
  livePhotoVideoId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isUUID(),
        Schema.isPattern(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    ).annotate({ description: 'Live photo video ID' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-180),
      Schema.isLessThanOrEqualTo(180),
    ).annotate({ description: 'Longitude coordinate' }),
  ),
  rating: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(5),
      ),
    ).annotate({
      description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
    }),
  ),
  visibility: Schema.optionalKey(AssetVisibilitySchema),
})

export type UpdateAssetDtoSchema = Schema.Schema.Type<typeof UpdateAssetDtoSchema>

export const UpdateLibraryDtoSchema = Schema.Struct({
  exclusionPatterns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Exclusion patterns (max 128)' }),
  ),
  importPaths: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Import paths (max 128)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Library name' }),
  ),
})

export type UpdateLibraryDtoSchema = Schema.Schema.Type<typeof UpdateLibraryDtoSchema>

export const UserAdminCreateDtoSchema = Schema.Struct({
  avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email' }),
  isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Grant admin privileges' })),
  name: Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
  notify: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Send notification email' })),
  password: Schema.String.annotate({ description: 'User password' }),
  pinCode: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d{6}$/))).annotate({
      description: 'PIN code',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  quotaSizeInBytes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9007199254740991),
      ),
    ).annotate({ description: 'Storage quota in bytes' }),
  ),
  shouldChangePassword: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Require password change on next login' }),
  ),
  storageLabel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Storage label' }),
  ),
})

export type UserAdminCreateDtoSchema = Schema.Schema.Type<typeof UserAdminCreateDtoSchema>

export const UserAdminDeleteDtoSchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Force delete even if user has assets' }),
  ),
})

export type UserAdminDeleteDtoSchema = Schema.Schema.Type<typeof UserAdminDeleteDtoSchema>

export const UserStatusSchema = Schema.Literals(['active', 'removing', 'deleted']).annotate({
  description: 'User status',
})

export type UserStatusSchema = Schema.Schema.Type<typeof UserStatusSchema>

export const UserAdminResponseDtoSchema = Schema.Struct({
  avatarColor: UserAvatarColorSchema,
  clusterGroupId: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Cluster group the user is a member of' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  deletedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Deletion date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.isPattern(
      /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
    ),
  ).annotate({ description: 'User email' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'User ID' }),
  isAdmin: Schema.Boolean.annotate({ description: 'Is admin user' }),
  license: Schema.Union([UserLicenseSchema, Schema.Null]),
  name: Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
  oauthId: Schema.NullOr(Schema.String).annotate({ description: 'OAuth ID' }),
  profileChangedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Profile change date' }),
  profileImagePath: Schema.NullOr(Schema.String).annotate({ description: 'Profile image path' }),
  quotaSizeInBytes: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Storage quota in bytes' }),
  quotaUsageInBytes: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9007199254740991),
    ),
  ).annotate({ description: 'Storage usage in bytes' }),
  shouldChangePassword: Schema.Boolean.annotate({
    description: 'Require password change on next login',
  }),
  status: UserStatusSchema,
  storageLabel: Schema.NullOr(Schema.String).annotate({ description: 'Storage label' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update date', jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
})

export type UserAdminResponseDtoSchema = Schema.Schema.Type<typeof UserAdminResponseDtoSchema>

export const UserAdminUpdateDtoSchema = Schema.Struct({
  avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.isPattern(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ).annotate({ description: 'User email' }),
  ),
  isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Grant admin privileges' })),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'User name' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'User password' })),
  pinCode: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d{6}$/))).annotate({
      description: 'PIN code',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  quotaSizeInBytes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9007199254740991),
      ),
    ).annotate({ description: 'Storage quota in bytes' }),
  ),
  shouldChangePassword: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Require password change on next login' }),
  ),
  storageLabel: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Storage label' }),
  ),
})

export type UserAdminUpdateDtoSchema = Schema.Schema.Type<typeof UserAdminUpdateDtoSchema>

export const UserConfigClipDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
})

export type UserConfigClipDtoSchema = Schema.Schema.Type<typeof UserConfigClipDtoSchema>

export const UserConfigFFmpegRealtimeDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enable real-time HLS transcoding (alpha)' }),
  resolutions: Schema.Array(HlsVideoResolutionSchema).annotate({
    description: 'Resolutions to use for real-time HLS transcoding',
  }),
  videoCodecs: Schema.Array(VideoCodecSchema).annotate({
    description: 'Video codecs to use for real-time HLS transcoding',
  }),
})

export type UserConfigFFmpegRealtimeDtoSchema = Schema.Schema.Type<
  typeof UserConfigFFmpegRealtimeDtoSchema
>

export const UserConfigFFmpegDtoSchema = Schema.Struct({
  realtime: UserConfigFFmpegRealtimeDtoSchema,
})

export type UserConfigFFmpegDtoSchema = Schema.Schema.Type<typeof UserConfigFFmpegDtoSchema>

export const UserConfigGeneratedFullsizeImageDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type UserConfigGeneratedFullsizeImageDtoSchema = Schema.Schema.Type<
  typeof UserConfigGeneratedFullsizeImageDtoSchema
>

export const UserConfigGeneratedImageDtoSchema = Schema.Struct({
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Size' }),
})

export type UserConfigGeneratedImageDtoSchema = Schema.Schema.Type<
  typeof UserConfigGeneratedImageDtoSchema
>

export const UserConfigImageDtoSchema = Schema.Struct({
  fullsize: UserConfigGeneratedFullsizeImageDtoSchema,
  preview: UserConfigGeneratedImageDtoSchema,
  thumbnail: UserConfigGeneratedImageDtoSchema,
})

export type UserConfigImageDtoSchema = Schema.Schema.Type<typeof UserConfigImageDtoSchema>

export const UserConfigDuplicateDetectionDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
})

export type UserConfigDuplicateDetectionDtoSchema = Schema.Schema.Type<
  typeof UserConfigDuplicateDetectionDtoSchema
>

export const UserConfigFacialRecognitionDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
  minFaces: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Minimum number of faces required for recognition' }),
})

export type UserConfigFacialRecognitionDtoSchema = Schema.Schema.Type<
  typeof UserConfigFacialRecognitionDtoSchema
>

export const UserConfigOcrDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether the task is enabled' }),
})

export type UserConfigOcrDtoSchema = Schema.Schema.Type<typeof UserConfigOcrDtoSchema>

export const UserConfigMachineLearningDtoSchema = Schema.Struct({
  clip: UserConfigClipDtoSchema,
  duplicateDetection: UserConfigDuplicateDetectionDtoSchema,
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  facialRecognition: UserConfigFacialRecognitionDtoSchema,
  ocr: UserConfigOcrDtoSchema,
})

export type UserConfigMachineLearningDtoSchema = Schema.Schema.Type<
  typeof UserConfigMachineLearningDtoSchema
>

export const UserConfigMapDtoSchema = Schema.Struct({
  darkStyle: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Dark map style URL',
  }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
  lightStyle: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Light map style URL',
  }),
})

export type UserConfigMapDtoSchema = Schema.Schema.Type<typeof UserConfigMapDtoSchema>

export const UserConfigSmtpDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether SMTP email notifications are enabled' }),
})

export type UserConfigSmtpDtoSchema = Schema.Schema.Type<typeof UserConfigSmtpDtoSchema>

export const UserConfigNotificationsDtoSchema = Schema.Struct({ smtp: UserConfigSmtpDtoSchema })

export type UserConfigNotificationsDtoSchema = Schema.Schema.Type<
  typeof UserConfigNotificationsDtoSchema
>

export const UserConfigOAuthDtoSchema = Schema.Struct({
  accountManagementUrl: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
    { description: 'Account management URL' },
  ),
  autoLaunch: Schema.Boolean.annotate({ description: 'Auto launch' }),
  buttonText: Schema.String.annotate({ description: 'Button text' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type UserConfigOAuthDtoSchema = Schema.Schema.Type<typeof UserConfigOAuthDtoSchema>

export const UserConfigPasskeyDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type UserConfigPasskeyDtoSchema = Schema.Schema.Type<typeof UserConfigPasskeyDtoSchema>

export const UserConfigPasswordLoginDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type UserConfigPasswordLoginDtoSchema = Schema.Schema.Type<
  typeof UserConfigPasswordLoginDtoSchema
>

export const UserConfigReverseGeocodingDtoSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type UserConfigReverseGeocodingDtoSchema = Schema.Schema.Type<
  typeof UserConfigReverseGeocodingDtoSchema
>

export const UserConfigServerDtoSchema = Schema.Struct({
  externalDomain: Schema.String.annotate({ description: 'External domain' }),
  loginPageMessage: Schema.String.annotate({ description: 'Login page message' }),
  publicUsers: Schema.Boolean.annotate({ description: 'Public users' }),
})

export type UserConfigServerDtoSchema = Schema.Schema.Type<typeof UserConfigServerDtoSchema>

export const UserConfigTrashDtoSchema = Schema.Struct({
  days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Days' }),
  enabled: Schema.Boolean.annotate({ description: 'Enabled' }),
})

export type UserConfigTrashDtoSchema = Schema.Schema.Type<typeof UserConfigTrashDtoSchema>

export const UserConfigUserDtoSchema = Schema.Struct({
  deleteDelay: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(9007199254740991),
  ).annotate({ description: 'Delete delay' }),
})

export type UserConfigUserDtoSchema = Schema.Schema.Type<typeof UserConfigUserDtoSchema>

export const UserConfigDtoSchema = Schema.Struct({
  ffmpeg: UserConfigFFmpegDtoSchema,
  image: UserConfigImageDtoSchema,
  machineLearning: UserConfigMachineLearningDtoSchema,
  map: UserConfigMapDtoSchema,
  notifications: UserConfigNotificationsDtoSchema,
  oauth: UserConfigOAuthDtoSchema,
  passkey: UserConfigPasskeyDtoSchema,
  passwordLogin: UserConfigPasswordLoginDtoSchema,
  reverseGeocoding: UserConfigReverseGeocodingDtoSchema,
  server: UserConfigServerDtoSchema,
  trash: UserConfigTrashDtoSchema,
  user: UserConfigUserDtoSchema,
}).annotate({ description: 'Configuration properties that are visible to a logged user' })

export type UserConfigDtoSchema = Schema.Schema.Type<typeof UserConfigDtoSchema>

export const UserPreferencesResponseDtoSchema = Schema.Struct({
  albums: AlbumsResponseSchema,
  cast: CastResponseSchema,
  download: DownloadResponseSchema,
  emailNotifications: EmailNotificationsResponseSchema,
  folders: FoldersResponseSchema,
  memories: MemoriesResponseSchema,
  people: PeopleResponseSchema,
  purchase: PurchaseResponseSchema,
  ratings: RatingsResponseSchema,
  recentlyAdded: RecentlyAddedResponseSchema,
  sharedLinks: SharedLinksResponseSchema,
  tags: TagsResponseSchema,
})

export type UserPreferencesResponseDtoSchema = Schema.Schema.Type<
  typeof UserPreferencesResponseDtoSchema
>

export const UserPreferencesUpdateDtoSchema = Schema.Struct({
  albums: Schema.optionalKey(AlbumsUpdateSchema),
  avatar: Schema.optionalKey(AvatarUpdateSchema),
  cast: Schema.optionalKey(CastUpdateSchema),
  download: Schema.optionalKey(DownloadUpdateSchema),
  emailNotifications: Schema.optionalKey(EmailNotificationsUpdateSchema),
  folders: Schema.optionalKey(FoldersUpdateSchema),
  memories: Schema.optionalKey(MemoriesUpdateSchema),
  people: Schema.optionalKey(PeopleUpdateSchema),
  purchase: Schema.optionalKey(PurchaseUpdateSchema),
  ratings: Schema.optionalKey(RatingsUpdateSchema),
  recentlyAdded: Schema.optionalKey(RecentlyAddedUpdateSchema),
  sharedLinks: Schema.optionalKey(SharedLinksUpdateSchema),
  tags: Schema.optionalKey(TagsUpdateSchema),
})

export type UserPreferencesUpdateDtoSchema = Schema.Schema.Type<
  typeof UserPreferencesUpdateDtoSchema
>

export const UserUpdateMeDtoSchema = Schema.Struct({
  avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.isPattern(
        /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
      ),
    ).annotate({ description: 'User email' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'User name' })),
})

export type UserUpdateMeDtoSchema = Schema.Schema.Type<typeof UserUpdateMeDtoSchema>

export const ValidateAccessTokenResponseDtoSchema = Schema.Struct({
  authStatus: Schema.Boolean.annotate({ description: 'Authentication status' }),
})

export type ValidateAccessTokenResponseDtoSchema = Schema.Schema.Type<
  typeof ValidateAccessTokenResponseDtoSchema
>

export const ValidateLibraryDtoSchema = Schema.Struct({
  exclusionPatterns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Exclusion patterns (max 128)' }),
  ),
  importPaths: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Import paths to validate (max 128)' }),
  ),
})

export type ValidateLibraryDtoSchema = Schema.Schema.Type<typeof ValidateLibraryDtoSchema>

export const ValidateLibraryImportPathResponseDtoSchema = Schema.Struct({
  importPath: Schema.String.annotate({ description: 'Import path' }),
  isValid: Schema.Boolean.annotate({ description: 'Is valid' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Validation message' })),
})

export type ValidateLibraryImportPathResponseDtoSchema = Schema.Schema.Type<
  typeof ValidateLibraryImportPathResponseDtoSchema
>

export const ValidateLibraryResponseDtoSchema = Schema.Struct({
  importPaths: Schema.optionalKey(
    Schema.Array(ValidateLibraryImportPathResponseDtoSchema).annotate({
      description: 'Validation results for import paths',
    }),
  ),
})

export type ValidateLibraryResponseDtoSchema = Schema.Schema.Type<
  typeof ValidateLibraryResponseDtoSchema
>

export const VersionCheckStateResponseDtoSchema = Schema.Struct({
  checkedAt: Schema.NullOr(Schema.String).annotate({ description: 'Last check timestamp' }),
  releaseVersion: Schema.NullOr(Schema.String).annotate({ description: 'Release version' }),
})

export type VersionCheckStateResponseDtoSchema = Schema.Schema.Type<
  typeof VersionCheckStateResponseDtoSchema
>

export const WorkflowStepDtoSchema = Schema.Struct({
  config: Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]).annotate({
    description: 'Step configuration',
  }),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Step is enabled' })),
  method: Schema.String.annotate({ description: 'Step plugin method' }),
})

export type WorkflowStepDtoSchema = Schema.Schema.Type<typeof WorkflowStepDtoSchema>

export const WorkflowCreateDtoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Workflow description' }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Workflow enabled' })),
  logging: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Workflow logs run results' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Workflow name' })),
  steps: Schema.optionalKey(Schema.Array(WorkflowStepDtoSchema)),
  trigger: WorkflowTriggerSchema.annotate({ description: 'Workflow trigger type' }),
})

export type WorkflowCreateDtoSchema = Schema.Schema.Type<typeof WorkflowCreateDtoSchema>

export const WorkflowResultSchema = Schema.Literals(['completed', 'halted', 'error']).annotate({
  description: 'Workflow run result',
})

export type WorkflowResultSchema = Schema.Schema.Type<typeof WorkflowResultSchema>

export const WorkflowLogEntryDtoSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Workflow run date/time',
    jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
  }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Workflow log entry ID' }),
  lastStep: Schema.optionalKey(
    Schema.Struct({
      index: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThan(0),
        Schema.isLessThanOrEqualTo(9007199254740991),
      ).annotate({ description: 'Index of the step in the workflow' }),
      method: Schema.String.annotate({ description: 'Method of the step' }),
    }).annotate({ description: 'Last step ran, if the workflow ended early' }),
  ),
  result: WorkflowResultSchema,
  triggerDataId: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.isPattern(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ).annotate({ description: 'Workflow trigger data ID' }),
  ),
})

export type WorkflowLogEntryDtoSchema = Schema.Schema.Type<typeof WorkflowLogEntryDtoSchema>

export const WorkflowResponseDtoSchema = Schema.Struct({
  createdAt: Schema.String.annotate({ description: 'Creation date' }),
  description: Schema.NullOr(Schema.String).annotate({ description: 'Workflow description' }),
  enabled: Schema.Boolean.annotate({ description: 'Workflow enabled' }),
  id: Schema.String.check(
    Schema.isUUID(),
    Schema.isPattern(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
    ),
  ).annotate({ description: 'Workflow ID' }),
  logging: Schema.Boolean.annotate({ description: 'Workflow logs run results' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'Workflow name' }),
  steps: Schema.Array(WorkflowStepDtoSchema).annotate({ description: 'Workflow steps' }),
  trigger: WorkflowTriggerSchema.annotate({ description: 'Workflow trigger type' }),
  updatedAt: Schema.String.annotate({ description: 'Update date' }),
})

export type WorkflowResponseDtoSchema = Schema.Schema.Type<typeof WorkflowResponseDtoSchema>

export const WorkflowShareStepDtoSchema = Schema.Struct({
  config: Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]).annotate({
    description: 'Step configuration',
  }),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Step is enabled' })),
  method: Schema.String.annotate({ description: 'Step plugin method' }),
})

export type WorkflowShareStepDtoSchema = Schema.Schema.Type<typeof WorkflowShareStepDtoSchema>

export const WorkflowShareResponseDtoSchema = Schema.Struct({
  description: Schema.NullOr(Schema.String).annotate({ description: 'Workflow description' }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'Workflow name' }),
  steps: Schema.Array(WorkflowShareStepDtoSchema).annotate({ description: 'Workflow steps' }),
  trigger: WorkflowTriggerSchema.annotate({ description: 'Workflow trigger type' }),
})

export type WorkflowShareResponseDtoSchema = Schema.Schema.Type<
  typeof WorkflowShareResponseDtoSchema
>

export const WorkflowTriggerResponseDtoSchema = Schema.Struct({
  trigger: WorkflowTriggerSchema.annotate({ description: 'Trigger type' }),
  types: Schema.Array(WorkflowTypeSchema).annotate({ description: 'Workflow types' }),
})

export type WorkflowTriggerResponseDtoSchema = Schema.Schema.Type<
  typeof WorkflowTriggerResponseDtoSchema
>

export const WorkflowUpdateDtoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Workflow description' }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Workflow enabled' })),
  logging: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Workflow logs run results' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Workflow name' })),
  steps: Schema.optionalKey(Schema.Array(WorkflowStepDtoSchema)),
  trigger: Schema.optionalKey(
    WorkflowTriggerSchema.annotate({ description: 'Workflow trigger type' }),
  ),
})

export type WorkflowUpdateDtoSchema = Schema.Schema.Type<typeof WorkflowUpdateDtoSchema>
