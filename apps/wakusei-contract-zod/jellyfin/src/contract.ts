import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActivityLogEntryQueryResultSchema,
  ActivityLogSortBySchema,
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  AuthenticateUserByNameSchema,
  AuthenticationInfoQueryResultSchema,
  AuthenticationResultSchema,
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  BasePluginConfigurationSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  BrandingOptionsDtoSchema,
  BufferRequestDtoSchema,
  ChannelFeaturesSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  ClientLogDocumentResponseDtoSchema,
  CollectionCreationResultSchema,
  CollectionTypeOptionsSchema,
  CollectionTypeSchema,
  ConfigurationPageInfoSchema,
  CountryInfoSchema,
  CreateUserByNameSchema,
  CultureDtoSchema,
  DefaultDirectoryBrowserInfoDtoSchema,
  DeviceInfoDtoQueryResultSchema,
  DeviceInfoDtoSchema,
  DeviceOptionsDtoSchema,
  DisplayPreferencesDtoSchema,
  EncodingContextSchema,
  EndPointInfoSchema,
  ExternalIdInfoSchema,
  FileSystemEntryInfoSchema,
  FontFileSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordPinDtoSchema,
  ForgotPasswordResultSchema,
  GeneralCommandTypeSchema,
  GetProgramsDtoSchema,
  GroupInfoDtoSchema,
  GuideInfoSchema,
  IgnoreWaitRequestDtoSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  JoinGroupRequestDtoSchema,
  LibraryOptionsResultDtoSchema,
  ListingsProviderInfoSchema,
  LiveStreamResponseSchema,
  LiveTvInfoSchema,
  LocalizationOptionSchema,
  LocationTypeSchema,
  LogFileSchema,
  LogLevelSchema,
  LyricDtoSchema,
  MediaSegmentDtoQueryResultSchema,
  MediaSegmentTypeSchema,
  MediaStreamProtocolSchema,
  MediaTypeSchema,
  MediaUpdateInfoDtoSchema,
  MetadataEditorInfoSchema,
  MetadataOptionsSchema,
  MetadataRefreshModeSchema,
  MovePlaylistItemRequestDtoSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  NameIdPairSchema,
  NewGroupRequestDtoSchema,
  NextItemRequestDtoSchema,
  PackageInfoSchema,
  ParentalRatingSchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PinRedeemResultSchema,
  PingRequestDtoSchema,
  PlayCommandSchema,
  PlayRequestDtoSchema,
  PlaybackInfoResponseSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaylistCreationResultSchema,
  PlaylistDtoSchema,
  PlaylistUserPermissionsSchema,
  PlaystateCommandSchema,
  PluginInfoSchema,
  PreviousItemRequestDtoSchema,
  PublicSystemInfoSchema,
  QueryFiltersLegacySchema,
  QueryFiltersSchema,
  QueueRequestDtoSchema,
  QuickConnectDtoSchema,
  QuickConnectResultSchema,
  ReadyRequestDtoSchema,
  RecommendationDtoSchema,
  RecordingStatusSchema,
  RemoteImageResultSchema,
  RemoteLyricInfoDtoSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  RemoveFromPlaylistRequestDtoSchema,
  RepositoryInfoSchema,
  SearchHintResultSchema,
  SeekRequestDtoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SeriesTimerInfoDtoSchema,
  ServerConfigurationSchema,
  SessionInfoDtoSchema,
  SetChannelMappingDtoSchema,
  SetPlaylistItemRequestDtoSchema,
  SetRepeatModeRequestDtoSchema,
  SetShuffleModeRequestDtoSchema,
  SortOrderSchema,
  SpecialViewOptionDtoSchema,
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
  SubtitleDeliveryMethodSchema,
  SystemInfoSchema,
  SystemStorageDtoSchema,
  TaskInfoSchema,
  ThemeMediaResultSchema,
  TimerInfoDtoQueryResultSchema,
  TimerInfoDtoSchema,
  TrailerInfoRemoteSearchQuerySchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
  UserDtoSchema,
  UserItemDataDtoSchema,
  UtcTimeResponseSchema,
  ValidatePathDtoSchema,
  VideoTypeSchema,
  VirtualFolderInfoSchema,
} from './components'

export const contract = {
  getSystemActivityLogEntries: oc
    .route({
      method: 'GET',
      path: '/System/ActivityLog/Entries',
      tags: ['System'],
      summary: 'Gets activity log entries.',
      successDescription: 'Activity log returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasUserId: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        overview: z.string().exactOptional(),
        shortOverview: z.string().exactOptional(),
        type: z.string().exactOptional(),
        itemId: z.uuid().exactOptional(),
        username: z.string().exactOptional(),
        severity: LogLevelSchema.exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ActivityLogSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    )
    .output(ActivityLogEntryQueryResultSchema),
  getAuthKeys: oc
    .route({
      method: 'GET',
      path: '/Auth/Keys',
      tags: ['Authentication'],
      summary: 'Get all keys.',
      successDescription: 'Api keys retrieved.',
    })
    .output(AuthenticationInfoQueryResultSchema),
  postAuthKeys: oc
    .route({
      method: 'POST',
      path: '/Auth/Keys',
      tags: ['Authentication'],
      summary: 'Create a new api key.',
      successStatus: 204,
      successDescription: 'Api key created.',
    })
    .input(z.object({ app: z.string() })),
  deleteAuthKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/Auth/Keys/{key}',
      tags: ['Authentication'],
      summary: 'Remove an api key.',
      successStatus: 204,
      successDescription: 'Api key deleted.',
    })
    .input(z.object({ key: z.string() })),
  getArtists: oc
    .route({
      method: 'GET',
      path: '/Artists',
      tags: ['Artist'],
      summary: 'Gets all artists from a given item, folder, or the entire library.',
      deprecated: true,
      successDescription: 'Artists returned.',
    })
    .input(
      z.object({
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtistsName: oc
    .route({
      method: 'GET',
      path: '/Artists/{name}',
      tags: ['Artist'],
      summary: 'Gets an artist by name.',
      deprecated: true,
      successDescription: 'Artist returned.',
    })
    .input(z.object({ name: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  getArtistsAlbumArtists: oc
    .route({
      method: 'GET',
      path: '/Artists/AlbumArtists',
      tags: ['Artist'],
      summary: 'Gets all album artists from a given item, folder, or the entire library.',
      deprecated: true,
      successDescription: 'Album artists returned.',
    })
    .input(
      z.object({
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getAudioItemIdStream: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/stream',
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      successDescription: 'Audio stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        container: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string().nullable()),
          )
          .exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getAudioItemIdStreamContainer: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/stream.{container}',
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      successDescription: 'Audio stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string().nullable()),
          )
          .exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getBackup: oc
    .route({
      method: 'GET',
      path: '/Backup',
      tags: ['Backup'],
      summary: 'Gets a list of all currently present backups in the backup directory.',
      successDescription: 'Backups available.',
    })
    .output(z.array(BackupManifestDtoSchema)),
  postBackupCreate: oc
    .route({
      method: 'POST',
      path: '/Backup/Create',
      tags: ['Backup'],
      summary: 'Creates a new Backup.',
      successDescription: 'Backup created.',
    })
    .input(
      BackupOptionsDtoSchema.meta({
        description: 'Defines the optional contents of the backup archive.',
      }),
    )
    .output(BackupManifestDtoSchema),
  getBackupManifest: oc
    .route({
      method: 'GET',
      path: '/Backup/Manifest',
      tags: ['Backup'],
      summary: 'Gets the descriptor from an existing archive is present.',
      successDescription: 'Backup archive manifest.',
    })
    .input(z.object({ path: z.string() }))
    .output(BackupManifestDtoSchema),
  postBackupRestore: oc
    .route({
      method: 'POST',
      path: '/Backup/Restore',
      tags: ['Backup'],
      summary: 'Restores to a backup by restarting the server and applying the backup.',
      successStatus: 204,
      successDescription: 'Backup restore started.',
    })
    .input(
      BackupRestoreRequestDtoSchema.meta({
        description: 'Defines properties used to start a restore process.',
      }),
    ),
  getBrandingConfiguration: oc
    .route({
      method: 'GET',
      path: '/Branding/Configuration',
      tags: ['Branding'],
      summary: 'Gets branding configuration.',
      successDescription: 'Branding configuration returned.',
    })
    .output(BrandingOptionsDtoSchema),
  getBrandingCss: oc
    .route({
      method: 'GET',
      path: '/Branding/Css',
      tags: ['Branding'],
      summary: 'Gets branding css.',
      successDescription: 'Branding css returned.',
    })
    .output(z.string()),
  getBrandingCssCss: oc
    .route({
      method: 'GET',
      path: '/Branding/Css.css',
      tags: ['Branding'],
      summary: 'Gets branding css.',
      successDescription: 'Branding css returned.',
    })
    .output(z.string()),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/Channels',
      tags: ['Channel'],
      summary: 'Gets available channels.',
      successDescription: 'Channels returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        supportsLatestItems: z.stringbool().exactOptional(),
        supportsMediaDeletion: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getChannelsChannelIdFeatures: oc
    .route({
      method: 'GET',
      path: '/Channels/{channelId}/Features',
      tags: ['Channel'],
      summary: 'Get channel features.',
      successDescription: 'Channel features returned.',
    })
    .input(z.object({ channelId: z.uuid() }))
    .output(ChannelFeaturesSchema),
  getChannelsChannelIdItems: oc
    .route({
      method: 'GET',
      path: '/Channels/{channelId}/Items',
      tags: ['Channel'],
      summary: 'Get channel items.',
      successDescription: 'Channel items returned.',
    })
    .input(
      z.object({
        channelId: z.uuid(),
        folderId: z.uuid().exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getChannelsFeatures: oc
    .route({
      method: 'GET',
      path: '/Channels/Features',
      tags: ['Channel'],
      summary: 'Get all channel features.',
      successDescription: 'All channel features returned.',
    })
    .output(z.array(ChannelFeaturesSchema)),
  getChannelsItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Channels/Items/Latest',
      tags: ['Channel'],
      summary: 'Gets latest channel items.',
      successDescription: 'Latest channel items returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        channelIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  postClientLogDocument: oc
    .route({
      method: 'POST',
      path: '/ClientLog/Document',
      tags: ['System'],
      summary: 'Upload a document.',
      successDescription: 'Document saved.',
    })
    .output(ClientLogDocumentResponseDtoSchema),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/Collections',
      tags: ['Collection'],
      summary: 'Creates a new collection.',
      successDescription: 'Collection created.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        isLocked: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(CollectionCreationResultSchema),
  postCollectionsCollectionIdItems: oc
    .route({
      method: 'POST',
      path: '/Collections/{collectionId}/Items',
      tags: ['Collection'],
      summary: 'Adds items to a collection.',
      successStatus: 204,
      successDescription: 'Items added to collection.',
    })
    .input(
      z.object({
        collectionId: z.uuid(),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
  deleteCollectionsCollectionIdItems: oc
    .route({
      method: 'DELETE',
      path: '/Collections/{collectionId}/Items',
      tags: ['Collection'],
      summary: 'Removes items from a collection.',
      successStatus: 204,
      successDescription: 'Items removed from collection.',
    })
    .input(
      z.object({
        collectionId: z.uuid(),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
  getSystemConfiguration: oc
    .route({
      method: 'GET',
      path: '/System/Configuration',
      tags: ['System'],
      summary: 'Gets application configuration.',
      successDescription: 'Application configuration returned.',
    })
    .output(ServerConfigurationSchema),
  postSystemConfiguration: oc
    .route({
      method: 'POST',
      path: '/System/Configuration',
      tags: ['System'],
      summary: 'Updates application configuration.',
      successStatus: 204,
      successDescription: 'Configuration updated.',
    })
    .input(ServerConfigurationSchema.meta({ description: 'Represents the server configuration.' })),
  getSystemConfigurationKey: oc
    .route({
      method: 'GET',
      path: '/System/Configuration/{key}',
      tags: ['System'],
      summary: 'Gets a named configuration.',
      successDescription: 'Configuration returned.',
    })
    .input(z.object({ key: z.string() }))
    .output(z.file()),
  postSystemConfigurationKey: oc
    .route({
      method: 'POST',
      path: '/System/Configuration/{key}',
      tags: ['System'],
      summary: 'Updates named configuration.',
      successStatus: 204,
      successDescription: 'Named configuration updated.',
    })
    .input(z.object({ key: z.string() })),
  postSystemConfigurationBranding: oc
    .route({
      method: 'POST',
      path: '/System/Configuration/Branding',
      tags: ['System'],
      summary: 'Updates branding configuration.',
      successStatus: 204,
      successDescription: 'Branding configuration updated.',
    })
    .input(
      BrandingOptionsDtoSchema.meta({
        description:
          'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
      }),
    ),
  getSystemConfigurationMetadataOptionsDefault: oc
    .route({
      method: 'GET',
      path: '/System/Configuration/MetadataOptions/Default',
      tags: ['System'],
      summary: 'Gets a default MetadataOptions object.',
      successDescription: 'Metadata options returned.',
    })
    .output(MetadataOptionsSchema),
  getWebConfigurationPage: oc
    .route({
      method: 'GET',
      path: '/web/ConfigurationPage',
      tags: ['Plugin'],
      summary: 'Gets a dashboard configuration page.',
      successDescription: 'ConfigurationPage returned.',
    })
    .input(z.object({ name: z.string().exactOptional() })),
  getWebConfigurationPages: oc
    .route({
      method: 'GET',
      path: '/web/ConfigurationPages',
      tags: ['Plugin'],
      summary: 'Gets the configuration pages.',
      successDescription: 'ConfigurationPages returned.',
    })
    .input(z.object({ enableInMainMenu: z.stringbool().exactOptional() }))
    .output(z.array(ConfigurationPageInfoSchema)),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/Devices',
      tags: ['Device'],
      summary: 'Get Devices.',
      successDescription: 'Devices retrieved.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(DeviceInfoDtoQueryResultSchema),
  deleteDevices: oc
    .route({
      method: 'DELETE',
      path: '/Devices',
      tags: ['Device'],
      summary: 'Deletes devices.',
      successStatus: 204,
      successDescription: 'Device deleted.',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getDevicesInfo: oc
    .route({
      method: 'GET',
      path: '/Devices/Info',
      tags: ['Device'],
      summary: 'Get info for a device.',
      successDescription: 'Device info retrieved.',
    })
    .input(z.object({ id: z.string() }))
    .output(DeviceInfoDtoSchema),
  getDevicesOptions: oc
    .route({
      method: 'GET',
      path: '/Devices/Options',
      tags: ['Device'],
      summary: 'Get options for a device.',
      successDescription: 'Device options retrieved.',
    })
    .input(z.object({ id: z.string() }))
    .output(DeviceOptionsDtoSchema),
  postDevicesOptions: oc
    .route({
      method: 'POST',
      path: '/Devices/Options',
      tags: ['Device'],
      summary: 'Update device options.',
      successStatus: 204,
      successDescription: 'Device options updated.',
    })
    .input(z.object({ id: z.string() })),
  getDisplayPreferencesDisplayPreferencesId: oc
    .route({
      method: 'GET',
      path: '/DisplayPreferences/{displayPreferencesId}',
      tags: ['DisplayPreference'],
      summary: 'Get Display Preferences.',
      successDescription: 'Display preferences retrieved.',
    })
    .input(
      z.object({
        displayPreferencesId: z.string(),
        userId: z.uuid().exactOptional(),
        client: z.string(),
      }),
    )
    .output(DisplayPreferencesDtoSchema),
  postDisplayPreferencesDisplayPreferencesId: oc
    .route({
      method: 'POST',
      path: '/DisplayPreferences/{displayPreferencesId}',
      tags: ['DisplayPreference'],
      summary: 'Update Display Preferences.',
      successStatus: 204,
      successDescription: 'Display preferences updated.',
    })
    .input(
      z.object({
        displayPreferencesId: z.string(),
        userId: z.uuid().exactOptional(),
        client: z.string(),
      }),
    ),
  getEnvironmentDefaultDirectoryBrowser: oc
    .route({
      method: 'GET',
      path: '/Environment/DefaultDirectoryBrowser',
      tags: ['Environment'],
      summary: 'Get Default directory browser.',
      successDescription: 'Default directory browser returned.',
    })
    .output(DefaultDirectoryBrowserInfoDtoSchema),
  getEnvironmentDirectoryContents: oc
    .route({
      method: 'GET',
      path: '/Environment/DirectoryContents',
      tags: ['Environment'],
      summary: 'Gets the contents of a given directory in the file system.',
      successDescription: 'Directory contents returned.',
    })
    .input(
      z.object({
        path: z.string(),
        includeFiles: z.stringbool().default(false).exactOptional(),
        includeDirectories: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(FileSystemEntryInfoSchema)),
  getEnvironmentDrives: oc
    .route({
      method: 'GET',
      path: '/Environment/Drives',
      tags: ['Environment'],
      summary: "Gets available drives from the server's file system.",
      successDescription: 'List of entries returned.',
    })
    .output(z.array(FileSystemEntryInfoSchema)),
  getEnvironmentParentPath: oc
    .route({
      method: 'GET',
      path: '/Environment/ParentPath',
      tags: ['Environment'],
      summary: 'Gets the parent path of a given path.',
    })
    .input(z.object({ path: z.string() }))
    .output(z.string()),
  postEnvironmentValidatePath: oc
    .route({
      method: 'POST',
      path: '/Environment/ValidatePath',
      tags: ['Environment'],
      summary: 'Validates path.',
      successStatus: 204,
      successDescription: 'Path validated.',
    })
    .input(ValidatePathDtoSchema.meta({ description: 'Validate path object.' })),
  getItemsFilters: oc
    .route({
      method: 'GET',
      path: '/Items/Filters',
      tags: ['Filter'],
      summary: 'Gets legacy query filters.',
      successDescription: 'Legacy filters retrieved.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(QueryFiltersLegacySchema),
  getItemsFilters2: oc
    .route({
      method: 'GET',
      path: '/Items/Filters2',
      tags: ['Filter'],
      summary: 'Gets query filters.',
      successDescription: 'Filters retrieved.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        recursive: z.stringbool().exactOptional(),
      }),
    )
    .output(QueryFiltersSchema),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/Genres',
      tags: ['Genre'],
      summary: 'Gets all genres from a given item, folder, or the entire library.',
      successDescription: 'Genres returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getGenresGenreName: oc
    .route({
      method: 'GET',
      path: '/Genres/{genreName}',
      tags: ['Genre'],
      summary: 'Gets a genre, by name.',
      successDescription: 'Genres returned.',
    })
    .input(z.object({ genreName: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  getArtistsNameImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/Artists/{name}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Get artist image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  getBrandingSplashscreen: oc
    .route({
      method: 'GET',
      path: '/Branding/Splashscreen',
      tags: ['Image'],
      summary: 'Generates or gets the splashscreen.',
      successDescription: 'Splashscreen returned successfully.',
    })
    .input(
      z.object({ tag: z.string().exactOptional(), format: ImageFormatSchema.exactOptional() }),
    ),
  postBrandingSplashscreen: oc.route({
    method: 'POST',
    path: '/Branding/Splashscreen',
    tags: ['Image'],
    summary:
      'Uploads a custom splashscreen.\nThe body is expected to the image contents base64 encoded.',
    successStatus: 204,
    successDescription: 'Successfully uploaded new splashscreen.',
  }),
  deleteBrandingSplashscreen: oc.route({
    method: 'DELETE',
    path: '/Branding/Splashscreen',
    tags: ['Image'],
    summary: 'Delete a custom splashscreen.',
    successStatus: 204,
    successDescription: 'Successfully deleted the custom splashscreen.',
  }),
  getGenresNameImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Genres/{name}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Get genre image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getGenresNameImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/Genres/{name}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Get genre image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  getItemsItemIdImages: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images',
      tags: ['Image'],
      summary: 'Get item image infos.',
      successDescription: 'Item images returned.',
    })
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(ImageInfoSchema)),
  getItemsItemIdImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images/{imageType}',
      tags: ['Image'],
      summary: "Gets the item's image.",
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  postItemsItemIdImagesImageType: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Set item image.',
      successStatus: 204,
      successDescription: 'Image saved.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
      }),
    ),
  deleteItemsItemIdImagesImageType: oc
    .route({
      method: 'DELETE',
      path: '/Items/{itemId}/Images/{imageType}',
      tags: ['Image'],
      summary: "Delete an item's image.",
      successStatus: 204,
      successDescription: 'Image deleted.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getItemsItemIdImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: "Gets the item's image.",
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  postItemsItemIdImagesImageTypeImageIndex: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Set item image.',
      successStatus: 204,
      successDescription: 'Image saved.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  deleteItemsItemIdImagesImageTypeImageIndex: oc
    .route({
      method: 'DELETE',
      path: '/Items/{itemId}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: "Delete an item's image.",
      successStatus: 204,
      successDescription: 'Image deleted.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images/{imageType}/{imageIndex}/{tag}/{format}/{maxWidth}/{maxHeight}/{percentPlayed}/{unplayedCount}',
      tags: ['Image'],
      summary: "Gets the item's image.",
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        maxWidth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxHeight: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string(),
        format: ImageFormatSchema.meta({ description: 'Enum ImageOutputFormat.' }),
        percentPlayed: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        unplayedCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  postItemsItemIdImagesImageTypeImageIndexIndex: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/Images/{imageType}/{imageIndex}/Index',
      tags: ['Image'],
      summary: 'Updates the index for an item image.',
      successStatus: 204,
      successDescription: 'Image index updated.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        newIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getMusicGenresNameImagesImageType: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{name}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Get music genre image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getMusicGenresNameImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{name}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Get music genre image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  getPersonsNameImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Persons/{name}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Get person image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getPersonsNameImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/Persons/{name}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Get person image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  getStudiosNameImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Studios/{name}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Get studio image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getStudiosNameImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/Studios/{name}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Get studio image by name.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
  getUserImage: oc
    .route({
      method: 'GET',
      path: '/UserImage',
      tags: ['Image'],
      summary: 'Get user profile image.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
      }),
    ),
  postUserImage: oc
    .route({
      method: 'POST',
      path: '/UserImage',
      tags: ['Image'],
      summary: 'Sets the user image.',
      successStatus: 204,
      successDescription: 'Image updated.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() })),
  deleteUserImage: oc
    .route({
      method: 'DELETE',
      path: '/UserImage',
      tags: ['Image'],
      summary: "Delete the user's image.",
      successStatus: 204,
      successDescription: 'Image deleted.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() })),
  getAlbumsItemIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Albums/{itemId}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given album.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtistsItemIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Artists/{itemId}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given artist.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given item.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getMusicGenresNameInstantMix: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{name}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given genre.',
      deprecated: true,
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        name: z.string(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getMusicGenresInstantMix: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given genre.',
      deprecated: true,
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        id: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getPlaylistsItemIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Playlists/{itemId}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given playlist.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getSongsItemIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Songs/{itemId}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdExternalIdInfos: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/ExternalIdInfos',
      tags: ['ItemLookup'],
      summary: "Get the item's external id info.",
      successDescription: 'External id info retrieved.',
    })
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(ExternalIdInfoSchema)),
  postItemsRemoteSearchApplyItemId: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Apply/{itemId}',
      tags: ['ItemLookup'],
      summary: 'Applies search criteria to an item and refreshes metadata.',
      successStatus: 204,
      successDescription: 'Item metadata refreshed.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        replaceAllImages: z.stringbool().default(true).exactOptional(),
      }),
    ),
  postItemsRemoteSearchBook: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Book',
      tags: ['ItemLookup'],
      summary: 'Get book remote search.',
      successDescription: 'Book remote search executed.',
    })
    .input(BookInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchBoxSet: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/BoxSet',
      tags: ['ItemLookup'],
      summary: 'Get box set remote search.',
      successDescription: 'Box set remote search executed.',
    })
    .input(BoxSetInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchMovie: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Movie',
      tags: ['ItemLookup'],
      summary: 'Get movie remote search.',
      successDescription: 'Movie remote search executed.',
    })
    .input(MovieInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchMusicAlbum: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/MusicAlbum',
      tags: ['ItemLookup'],
      summary: 'Get music album remote search.',
      successDescription: 'Music album remote search executed.',
    })
    .input(AlbumInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchMusicArtist: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/MusicArtist',
      tags: ['ItemLookup'],
      summary: 'Get music artist remote search.',
      successDescription: 'Music artist remote search executed.',
    })
    .input(ArtistInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchMusicVideo: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/MusicVideo',
      tags: ['ItemLookup'],
      summary: 'Get music video remote search.',
      successDescription: 'Music video remote search executed.',
    })
    .input(MusicVideoInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchPerson: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Person',
      tags: ['ItemLookup'],
      summary: 'Get person remote search.',
      successDescription: 'Person remote search executed.',
    })
    .input(PersonLookupInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchSeries: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Series',
      tags: ['ItemLookup'],
      summary: 'Get series remote search.',
      successDescription: 'Series remote search executed.',
    })
    .input(SeriesInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsRemoteSearchTrailer: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Trailer',
      tags: ['ItemLookup'],
      summary: 'Get trailer remote search.',
      successDescription: 'Trailer remote search executed.',
    })
    .input(TrailerInfoRemoteSearchQuerySchema)
    .output(z.array(RemoteSearchResultSchema)),
  postItemsItemIdRefresh: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/Refresh',
      tags: ['Library'],
      summary: 'Refreshes metadata for an item.',
      successStatus: 204,
      successDescription: 'Item metadata refresh queued.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        metadataRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
        imageRefreshMode: MetadataRefreshModeSchema.default('None').exactOptional(),
        replaceAllMetadata: z.stringbool().default(false).exactOptional(),
        replaceAllImages: z.stringbool().default(false).exactOptional(),
        regenerateTrickplay: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getItems: oc
    .route({
      method: 'GET',
      path: '/Items',
      tags: ['Library'],
      summary: 'Gets items based on a query.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        maxOfficialRating: z.string().exactOptional(),
        hasThemeSong: z.stringbool().exactOptional(),
        hasThemeVideo: z.stringbool().exactOptional(),
        hasSubtitles: z.stringbool().exactOptional(),
        hasSpecialFeature: z.stringbool().exactOptional(),
        hasTrailer: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        indexNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hasParentalRating: z.stringbool().exactOptional(),
        isHd: z.stringbool().exactOptional(),
        is4K: z.stringbool().exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        isUnaired: z.stringbool().exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        minPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSaved: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSavedForUser: z.iso.datetime({ offset: true }).exactOptional(),
        maxPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasOverview: z.stringbool().exactOptional(),
        hasImdbId: z.stringbool().exactOptional(),
        hasTmdbId: z.stringbool().exactOptional(),
        hasTvdbId: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
        searchTerm: z.string().exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        isPlayed: z.stringbool().exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoTypeSchema),
          )
          .exactOptional(),
        minOfficialRating: z.string().exactOptional(),
        isLocked: z.stringbool().exactOptional(),
        isPlaceHolder: z.stringbool().exactOptional(),
        hasOfficialRating: z.stringbool().exactOptional(),
        collapseBoxSetItems: z.stringbool().exactOptional(),
        minWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        is3D: z.stringbool().exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SeriesStatusSchema),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        audioLanguages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subtitleLanguages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  deleteItems: oc
    .route({
      method: 'DELETE',
      path: '/Items',
      tags: ['Library'],
      summary: 'Deletes items from the library and filesystem.',
      successStatus: 204,
      successDescription: 'Items deleted.',
    })
    .input(
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
      }),
    ),
  getUserItemsItemIdUserData: oc
    .route({
      method: 'GET',
      path: '/UserItems/{itemId}/UserData',
      tags: ['UserData'],
      summary: 'Get Item User Data.',
      successDescription: 'return item user data.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(UserItemDataDtoSchema),
  postUserItemsItemIdUserData: oc
    .route({
      method: 'POST',
      path: '/UserItems/{itemId}/UserData',
      tags: ['UserData'],
      summary: 'Update Item User Data.',
      successDescription: 'return updated user item data.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(UserItemDataDtoSchema),
  getUserItemsResume: oc
    .route({
      method: 'GET',
      path: '/UserItems/Resume',
      tags: ['Library'],
      summary: 'Gets items based on a query.',
      successDescription: 'Items returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        excludeActiveSessions: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemId: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}',
      tags: ['Library'],
      summary: "Gets an item from a user's library.",
      successDescription: 'Item returned.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  postItemsItemId: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}',
      tags: ['ItemUpdate'],
      summary: 'Updates an item.',
      successStatus: 204,
      successDescription: 'Item updated.',
    })
    .input(z.object({ itemId: z.uuid() })),
  deleteItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/Items/{itemId}',
      tags: ['Library'],
      summary: 'Deletes an item from the library and filesystem.',
      successStatus: 204,
      successDescription: 'Item deleted.',
    })
    .input(z.object({ itemId: z.uuid() })),
  postItemsItemIdContentType: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/ContentType',
      tags: ['ItemUpdate'],
      summary: "Updates an item's content type.",
      successStatus: 204,
      successDescription: 'Item content type updated.',
    })
    .input(z.object({ itemId: z.uuid(), contentType: z.string().exactOptional() })),
  getItemsItemIdMetadataEditor: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/MetadataEditor',
      tags: ['ItemUpdate'],
      summary: 'Gets metadata editor info for an item.',
      successDescription: 'Item metadata editor returned.',
    })
    .input(z.object({ itemId: z.uuid() }))
    .output(MetadataEditorInfoSchema),
  getAlbumsItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Albums/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtistsItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Artists/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdAncestors: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Ancestors',
      tags: ['Library'],
      summary: 'Gets all parents of an item.',
      successDescription: 'Item parents returned.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(z.array(BaseItemDtoSchema)),
  getItemsItemIdCollections: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Collections',
      tags: ['Library'],
      summary: 'Gets the collections that include the specified item.',
      successDescription: 'Collections returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdDownload: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Download',
      tags: ['Library'],
      summary: 'Downloads item media.',
      successDescription: 'Media downloaded.',
    })
    .input(z.object({ itemId: z.uuid() })),
  getItemsItemIdFile: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/File',
      tags: ['Library'],
      summary: 'Get the original file of an item.',
      successDescription: 'File stream returned.',
    })
    .input(z.object({ itemId: z.uuid() })),
  getItemsItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdThemeMedia: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/ThemeMedia',
      tags: ['Library'],
      summary: 'Get theme songs and videos for an item.',
      successDescription: 'Theme songs and videos returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.stringbool().default(false).exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    )
    .output(AllThemeMediaResultSchema),
  getItemsItemIdThemeSongs: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/ThemeSongs',
      tags: ['Library'],
      summary: 'Get theme songs for an item.',
      successDescription: 'Theme songs returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.stringbool().default(false).exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    )
    .output(ThemeMediaResultSchema),
  getItemsItemIdThemeVideos: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/ThemeVideos',
      tags: ['Library'],
      summary: 'Get theme videos for an item.',
      successDescription: 'Theme videos returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        inheritFromParent: z.stringbool().default(false).exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    )
    .output(ThemeMediaResultSchema),
  getItemsCounts: oc
    .route({
      method: 'GET',
      path: '/Items/Counts',
      tags: ['Library'],
      summary: 'Get item counts.',
      successDescription: 'Item counts returned.',
    })
    .input(
      z.object({ userId: z.uuid().exactOptional(), isFavorite: z.stringbool().exactOptional() }),
    )
    .output(ItemCountsSchema),
  getLibrariesAvailableOptions: oc
    .route({
      method: 'GET',
      path: '/Libraries/AvailableOptions',
      tags: ['Library'],
      summary: 'Gets the library options info.',
      successDescription: 'Library options info returned.',
    })
    .input(
      z.object({
        libraryContentType: CollectionTypeSchema.exactOptional(),
        isNewLibrary: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(LibraryOptionsResultDtoSchema),
  postLibraryMediaUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Media/Updated',
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(MediaUpdateInfoDtoSchema.meta({ description: 'Media Update Info Dto.' })),
  getLibraryMediaFolders: oc
    .route({
      method: 'GET',
      path: '/Library/MediaFolders',
      tags: ['Library'],
      summary: 'Gets all user media folders.',
      successDescription: 'Media folders returned.',
    })
    .input(z.object({ isHidden: z.stringbool().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema),
  postLibraryMoviesAdded: oc
    .route({
      method: 'POST',
      path: '/Library/Movies/Added',
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() })),
  postLibraryMoviesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Movies/Updated',
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() })),
  getLibraryPhysicalPaths: oc
    .route({
      method: 'GET',
      path: '/Library/PhysicalPaths',
      tags: ['Library'],
      summary: 'Gets a list of physical paths from virtual folders.',
      successDescription: 'Physical paths returned.',
    })
    .output(z.array(z.string())),
  postLibraryRefresh: oc.route({
    method: 'POST',
    path: '/Library/Refresh',
    tags: ['Library'],
    summary: 'Starts a library scan.',
    successStatus: 204,
    successDescription: 'Library scan started.',
  }),
  postLibrarySeriesAdded: oc
    .route({
      method: 'POST',
      path: '/Library/Series/Added',
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(z.object({ tvdbId: z.string().exactOptional() })),
  postLibrarySeriesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Series/Updated',
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(z.object({ tvdbId: z.string().exactOptional() })),
  getMoviesItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Movies/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Shows/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getTrailersItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Trailers/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLibraryVirtualFolders: oc
    .route({
      method: 'GET',
      path: '/Library/VirtualFolders',
      tags: ['LibraryStructure'],
      summary: 'Gets all virtual folders.',
      successDescription: 'Virtual folders retrieved.',
    })
    .output(z.array(VirtualFolderInfoSchema)),
  postLibraryVirtualFolders: oc
    .route({
      method: 'POST',
      path: '/Library/VirtualFolders',
      tags: ['LibraryStructure'],
      summary: 'Adds a virtual folder.',
      successStatus: 204,
      successDescription: 'Folder added.',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/^(?:\S(?:.*\S)?)$/)
          .exactOptional(),
        collectionType: CollectionTypeOptionsSchema.exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
  deleteLibraryVirtualFolders: oc
    .route({
      method: 'DELETE',
      path: '/Library/VirtualFolders',
      tags: ['LibraryStructure'],
      summary: 'Removes a virtual folder.',
      successStatus: 204,
      successDescription: 'Folder removed.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postLibraryVirtualFoldersLibraryOptions: oc
    .route({
      method: 'POST',
      path: '/Library/VirtualFolders/LibraryOptions',
      tags: ['LibraryStructure'],
      summary: 'Update library options.',
      successStatus: 204,
      successDescription: 'Library updated.',
    })
    .input(UpdateLibraryOptionsDtoSchema.meta({ description: 'Update library options dto.' })),
  postLibraryVirtualFoldersName: oc
    .route({
      method: 'POST',
      path: '/Library/VirtualFolders/Name',
      tags: ['LibraryStructure'],
      summary: 'Renames a virtual folder.',
      successStatus: 204,
      successDescription: 'Folder renamed.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        newName: z.string().exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postLibraryVirtualFoldersPaths: oc
    .route({
      method: 'POST',
      path: '/Library/VirtualFolders/Paths',
      tags: ['LibraryStructure'],
      summary: 'Add a media path to a library.',
      successStatus: 204,
      successDescription: 'Media path added.',
    })
    .input(z.object({ refreshLibrary: z.stringbool().default(false).exactOptional() })),
  deleteLibraryVirtualFoldersPaths: oc
    .route({
      method: 'DELETE',
      path: '/Library/VirtualFolders/Paths',
      tags: ['LibraryStructure'],
      summary: 'Remove a media path.',
      successStatus: 204,
      successDescription: 'Media path removed.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postLibraryVirtualFoldersPathsUpdate: oc
    .route({
      method: 'POST',
      path: '/Library/VirtualFolders/Paths/Update',
      tags: ['LibraryStructure'],
      summary: 'Updates a media path.',
      successStatus: 204,
      successDescription: 'Media path updated.',
    })
    .input(UpdateMediaPathRequestDtoSchema.meta({ description: 'Update library options dto.' })),
  getLiveTvChannelMappingOptions: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ChannelMappingOptions',
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      successDescription: 'Channel mapping options returned.',
    })
    .input(z.object({ providerId: z.string().exactOptional() }))
    .output(ChannelMappingOptionsDtoSchema),
  postLiveTvChannelMappings: oc
    .route({
      method: 'POST',
      path: '/LiveTv/ChannelMappings',
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      successDescription: 'Created channel mapping returned.',
    })
    .input(SetChannelMappingDtoSchema.meta({ description: 'Set channel mapping dto.' }))
    .output(TunerChannelMappingSchema),
  getLiveTvChannels: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Channels',
      tags: ['LiveTv'],
      summary: 'Gets available live tv channels.',
      successDescription: 'Available live tv channels returned.',
    })
    .input(
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isLiked: z.stringbool().exactOptional(),
        isDisliked: z.stringbool().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z.stringbool().default(false).exactOptional(),
        addCurrentProgram: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Channels/{channelId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel.',
      successDescription: 'Live tv channel returned.',
    })
    .input(z.object({ channelId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  getLiveTvGuideInfo: oc
    .route({
      method: 'GET',
      path: '/LiveTv/GuideInfo',
      tags: ['LiveTv'],
      summary: 'Get guide info.',
      successDescription: 'Guide info returned.',
    })
    .output(GuideInfoSchema),
  getLiveTvInfo: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Info',
      tags: ['LiveTv'],
      summary: 'Gets available live tv services.',
      successDescription: 'Available live tv services returned.',
    })
    .output(LiveTvInfoSchema),
  postLiveTvListingProviders: oc
    .route({
      method: 'POST',
      path: '/LiveTv/ListingProviders',
      tags: ['LiveTv'],
      summary: 'Adds a listings provider.',
      successDescription: 'Created listings provider returned.',
    })
    .input(
      z.object({
        pw: z.string().exactOptional(),
        validateListings: z.stringbool().default(false).exactOptional(),
        validateLogin: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(ListingsProviderInfoSchema),
  deleteLiveTvListingProviders: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/ListingProviders',
      tags: ['LiveTv'],
      summary: 'Delete listing provider.',
      successStatus: 204,
      successDescription: 'Listing provider deleted.',
    })
    .input(z.object({ id: z.string().exactOptional() })),
  getLiveTvListingProvidersDefault: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ListingProviders/Default',
      tags: ['LiveTv'],
      summary: 'Gets default listings provider info.',
      successDescription: 'Default listings provider info returned.',
    })
    .output(ListingsProviderInfoSchema),
  getLiveTvListingProvidersLineups: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ListingProviders/Lineups',
      tags: ['LiveTv'],
      summary: 'Gets available lineups.',
      successDescription: 'Available lineups returned.',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        location: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(z.array(NameIdPairSchema)),
  getLiveTvListingProvidersSchedulesDirectCountries: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ListingProviders/SchedulesDirect/Countries',
      tags: ['LiveTv'],
      summary: 'Gets available countries.',
      successDescription: 'Available countries returned.',
    })
    .output(z.file()),
  getLiveTvLiveRecordingsRecordingIdStream: oc
    .route({
      method: 'GET',
      path: '/LiveTv/LiveRecordings/{recordingId}/stream',
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording stream.',
      successDescription: 'Recording stream returned.',
    })
    .input(z.object({ recordingId: z.string() })),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: oc
    .route({
      method: 'GET',
      path: '/LiveTv/LiveStreamFiles/{streamId}/stream.{container}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      successDescription: 'Stream returned.',
    })
    .input(
      z.object({ streamId: z.string(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    ),
  getLiveTvPrograms: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Programs',
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      successDescription: 'Live tv epgs returned.',
    })
    .input(
      z.object({
        channelIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        minStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasAired: z.stringbool().exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        maxStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        minEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        librarySeriesId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  postLiveTvPrograms: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Programs',
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      successDescription: 'Live tv epgs returned.',
    })
    .input(GetProgramsDtoSchema.meta({ description: 'Get programs dto.' }))
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvProgramsProgramId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Programs/{programId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      successDescription: 'Program returned.',
    })
    .input(z.object({ programId: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  getLiveTvProgramsRecommended: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Programs/Recommended',
      tags: ['LiveTv'],
      summary: 'Gets recommended live tv epgs.',
      successDescription: 'Recommended epgs returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        hasAired: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvRecordings: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings',
      tags: ['LiveTv'],
      summary: 'Gets live tv recordings.',
      successDescription: 'Live tv recordings returned.',
    })
    .input(
      z.object({
        channelId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z.stringbool().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isLibraryItem: z.stringbool().exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvRecordingsRecordingId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/{recordingId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording.',
      successDescription: 'Recording returned.',
    })
    .input(z.object({ recordingId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  deleteLiveTvRecordingsRecordingId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/Recordings/{recordingId}',
      tags: ['LiveTv'],
      summary: 'Deletes a live tv recording.',
      successStatus: 204,
      successDescription: 'Recording deleted.',
    })
    .input(z.object({ recordingId: z.uuid() })),
  getLiveTvRecordingsFolders: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/Folders',
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      successDescription: 'Recording folders returned.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvSeriesTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers',
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      successDescription: 'Timers returned.',
    })
    .input(
      z.object({ sortBy: z.string().exactOptional(), sortOrder: SortOrderSchema.exactOptional() }),
    )
    .output(SeriesTimerInfoDtoQueryResultSchema),
  postLiveTvSeriesTimers: oc
    .route({
      method: 'POST',
      path: '/LiveTv/SeriesTimers',
      tags: ['LiveTv'],
      summary: 'Creates a live tv series timer.',
      successStatus: 204,
      successDescription: 'Series timer info created.',
    })
    .input(SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' })),
  getLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      successDescription: 'Series timer returned.',
    })
    .input(z.object({ timerId: z.string() }))
    .output(SeriesTimerInfoDtoSchema),
  postLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'POST',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Updates a live tv series timer.',
      successStatus: 204,
      successDescription: 'Series timer updated.',
    })
    .input(z.object({ timerId: z.string() })),
  deleteLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      successStatus: 204,
      successDescription: 'Timer cancelled.',
    })
    .input(z.object({ timerId: z.string() })),
  getLiveTvTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers',
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
    })
    .input(
      z.object({
        channelId: z.string().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        isActive: z.stringbool().exactOptional(),
        isScheduled: z.stringbool().exactOptional(),
      }),
    )
    .output(TimerInfoDtoQueryResultSchema),
  postLiveTvTimers: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Timers',
      tags: ['LiveTv'],
      summary: 'Creates a live tv timer.',
      successStatus: 204,
      successDescription: 'Timer created.',
    })
    .input(TimerInfoDtoSchema),
  getLiveTvTimersTimerId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Gets a timer.',
      successDescription: 'Timer returned.',
    })
    .input(z.object({ timerId: z.string() }))
    .output(TimerInfoDtoSchema),
  postLiveTvTimersTimerId: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Timers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Updates a live tv timer.',
      successStatus: 204,
      successDescription: 'Timer updated.',
    })
    .input(z.object({ timerId: z.string() })),
  deleteLiveTvTimersTimerId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/Timers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      successStatus: 204,
      successDescription: 'Timer deleted.',
    })
    .input(z.object({ timerId: z.string() })),
  getLiveTvTimersDefaults: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers/Defaults',
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      successDescription: 'Default values returned.',
    })
    .input(z.object({ programId: z.string().exactOptional() }))
    .output(SeriesTimerInfoDtoSchema),
  postLiveTvTunerHosts: oc
    .route({
      method: 'POST',
      path: '/LiveTv/TunerHosts',
      tags: ['LiveTv'],
      summary: 'Adds a tuner host.',
      successDescription: 'Created tuner host returned.',
    })
    .input(TunerHostInfoSchema)
    .output(TunerHostInfoSchema),
  deleteLiveTvTunerHosts: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/TunerHosts',
      tags: ['LiveTv'],
      summary: 'Deletes a tuner host.',
      successStatus: 204,
      successDescription: 'Tuner host deleted.',
    })
    .input(z.object({ id: z.string().exactOptional() })),
  getLiveTvTunerHostsTypes: oc
    .route({
      method: 'GET',
      path: '/LiveTv/TunerHosts/Types',
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      successDescription: 'Tuner host types returned.',
    })
    .output(z.array(NameIdPairSchema)),
  postLiveTvTunersTunerIdReset: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Tuners/{tunerId}/Reset',
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      successStatus: 204,
      successDescription: 'Tuner reset.',
    })
    .input(z.object({ tunerId: z.string() })),
  getLiveTvTunersDiscover: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Tuners/Discover',
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      successDescription: 'Tuners returned.',
    })
    .input(z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() }))
    .output(z.array(TunerHostInfoSchema)),
  getLiveTvTunersDiscvover: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Tuners/Discvover',
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      successDescription: 'Tuners returned.',
    })
    .input(z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() }))
    .output(z.array(TunerHostInfoSchema)),
  getLocalizationCountries: oc
    .route({
      method: 'GET',
      path: '/Localization/Countries',
      tags: ['Localization'],
      summary: 'Gets known countries.',
      successDescription: 'Known countries returned.',
    })
    .output(z.array(CountryInfoSchema)),
  getLocalizationCultures: oc
    .route({
      method: 'GET',
      path: '/Localization/Cultures',
      tags: ['Localization'],
      summary: 'Gets known cultures.',
      successDescription: 'Known cultures returned.',
    })
    .output(z.array(CultureDtoSchema)),
  getLocalizationOptions: oc
    .route({
      method: 'GET',
      path: '/Localization/Options',
      tags: ['Localization'],
      summary: 'Gets localization options.',
      successDescription: 'Localization options returned.',
    })
    .output(z.array(LocalizationOptionSchema)),
  getLocalizationParentalRatings: oc
    .route({
      method: 'GET',
      path: '/Localization/ParentalRatings',
      tags: ['Localization'],
      summary: 'Gets known parental ratings.',
      successDescription: 'Known parental ratings returned.',
    })
    .output(z.array(ParentalRatingSchema)),
  getAudioItemIdLyrics: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/Lyrics',
      tags: ['Lyric'],
      summary: "Gets an item's lyrics.",
      successDescription: 'Lyrics returned.',
    })
    .input(z.object({ itemId: z.uuid() }))
    .output(LyricDtoSchema),
  postAudioItemIdLyrics: oc
    .route({
      method: 'POST',
      path: '/Audio/{itemId}/Lyrics',
      tags: ['Lyric'],
      summary: 'Upload an external lyric file.',
      successDescription: 'Lyrics uploaded.',
    })
    .input(z.object({ itemId: z.uuid(), fileName: z.string() }))
    .output(LyricDtoSchema),
  deleteAudioItemIdLyrics: oc
    .route({
      method: 'DELETE',
      path: '/Audio/{itemId}/Lyrics',
      tags: ['Lyric'],
      summary: 'Deletes an external lyric file.',
      successStatus: 204,
      successDescription: 'Lyric deleted.',
    })
    .input(z.object({ itemId: z.uuid() })),
  getAudioItemIdRemoteSearchLyrics: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/RemoteSearch/Lyrics',
      tags: ['Lyric'],
      summary: 'Search remote lyrics.',
      successDescription: 'Lyrics retrieved.',
    })
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(RemoteLyricInfoDtoSchema)),
  postAudioItemIdRemoteSearchLyricsLyricId: oc
    .route({
      method: 'POST',
      path: '/Audio/{itemId}/RemoteSearch/Lyrics/{lyricId}',
      tags: ['Lyric'],
      summary: 'Downloads a remote lyric.',
      successDescription: 'Lyric downloaded.',
    })
    .input(z.object({ itemId: z.uuid(), lyricId: z.string() }))
    .output(LyricDtoSchema),
  getProvidersLyricsLyricId: oc
    .route({
      method: 'GET',
      path: '/Providers/Lyrics/{lyricId}',
      tags: ['Lyric'],
      summary: 'Gets the remote lyrics.',
      successDescription: 'File returned.',
    })
    .input(z.object({ lyricId: z.string() }))
    .output(LyricDtoSchema),
  getItemsItemIdPlaybackInfo: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/PlaybackInfo',
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      successDescription: 'Playback info returned.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(PlaybackInfoResponseSchema),
  postItemsItemIdPlaybackInfo: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/PlaybackInfo',
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
      successDescription: 'Playback info returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        autoOpenLiveStream: z.stringbool().exactOptional(),
        enableDirectPlay: z.stringbool().exactOptional(),
        enableDirectStream: z.stringbool().exactOptional(),
        enableTranscoding: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
      }),
    )
    .output(PlaybackInfoResponseSchema),
  postLiveStreamsClose: oc
    .route({
      method: 'POST',
      path: '/LiveStreams/Close',
      tags: ['MediaInfo'],
      summary: 'Closes a media source.',
      successStatus: 204,
      successDescription: 'Livestream closed.',
    })
    .input(z.object({ liveStreamId: z.string() })),
  postLiveStreamsOpen: oc
    .route({
      method: 'POST',
      path: '/LiveStreams/Open',
      tags: ['MediaInfo'],
      summary: 'Opens a media source.',
      successDescription: 'Media source opened.',
    })
    .input(
      z.object({
        openToken: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        playSessionId: z.string().exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        itemId: z.uuid().exactOptional(),
        enableDirectPlay: z.stringbool().exactOptional(),
        enableDirectStream: z.stringbool().exactOptional(),
        alwaysBurnInSubtitleWhenTranscoding: z.stringbool().exactOptional(),
      }),
    )
    .output(LiveStreamResponseSchema),
  getPlaybackBitrateTest: oc
    .route({
      method: 'GET',
      path: '/Playback/BitrateTest',
      tags: ['MediaInfo'],
      summary: 'Tests the network with a request with the size of the bitrate.',
      successDescription: 'Test buffer returned.',
    })
    .input(
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000000),
          )
          .default(102400)
          .exactOptional(),
      }),
    ),
  getMediaSegmentsItemId: oc
    .route({
      method: 'GET',
      path: '/MediaSegments/{itemId}',
      tags: ['MediaSegment'],
      summary: 'Gets all media segments based on an itemId.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        includeSegmentTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaSegmentTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(MediaSegmentDtoQueryResultSchema),
  getMoviesRecommendations: oc
    .route({
      method: 'GET',
      path: '/Movies/Recommendations',
      tags: ['Movie'],
      summary: 'Gets movie recommendations.',
      successDescription: 'Movie recommendations returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        categoryLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        itemLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(8)
          .exactOptional(),
      }),
    )
    .output(z.array(RecommendationDtoSchema)),
  getMusicGenresGenreName: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{genreName}',
      tags: ['MusicGenre'],
      summary: 'Gets a music genre, by name.',
      deprecated: true,
    })
    .input(z.object({ genreName: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  getPackages: oc
    .route({
      method: 'GET',
      path: '/Packages',
      tags: ['Plugin'],
      summary: 'Gets available packages.',
      successDescription: 'Available packages returned.',
    })
    .output(z.array(PackageInfoSchema)),
  getPackagesName: oc
    .route({
      method: 'GET',
      path: '/Packages/{name}',
      tags: ['Plugin'],
      summary: 'Gets a package by name or assembly GUID.',
      successDescription: 'Package retrieved.',
    })
    .input(z.object({ name: z.string(), assemblyGuid: z.uuid().exactOptional() }))
    .output(PackageInfoSchema),
  postPackagesInstalledName: oc
    .route({
      method: 'POST',
      path: '/Packages/Installed/{name}',
      tags: ['Plugin'],
      summary: 'Installs a package.',
      successStatus: 204,
      successDescription: 'Package found.',
    })
    .input(
      z.object({
        name: z.string(),
        assemblyGuid: z.uuid().exactOptional(),
        version: z.string().exactOptional(),
        repositoryUrl: z.string().exactOptional(),
      }),
    ),
  deletePackagesInstallingPackageId: oc
    .route({
      method: 'DELETE',
      path: '/Packages/Installing/{packageId}',
      tags: ['Plugin'],
      summary: 'Cancels a package installation.',
      successStatus: 204,
      successDescription: 'Installation cancelled.',
    })
    .input(z.object({ packageId: z.uuid() })),
  getRepositories: oc
    .route({
      method: 'GET',
      path: '/Repositories',
      tags: ['Plugin'],
      summary: 'Gets all package repositories.',
      successDescription: 'Package repositories returned.',
    })
    .output(z.array(RepositoryInfoSchema)),
  postRepositories: oc
    .route({
      method: 'POST',
      path: '/Repositories',
      tags: ['Plugin'],
      summary: 'Sets the enabled and existing package repositories.',
      successStatus: 204,
      successDescription: 'Package repositories saved.',
    })
    .input(z.array(RepositoryInfoSchema)),
  getPersons: oc
    .route({
      method: 'GET',
      path: '/Persons',
      tags: ['Person'],
      summary: 'Gets all persons.',
      successDescription: 'Persons returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        excludePersonTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        appearsInItemId: z.uuid().exactOptional(),
        userId: z.uuid().exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getPersonsName: oc
    .route({
      method: 'GET',
      path: '/Persons/{name}',
      tags: ['Person'],
      summary: 'Get person by name.',
      successDescription: 'Person returned.',
    })
    .input(z.object({ name: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  postPlaylists: oc
    .route({
      method: 'POST',
      path: '/Playlists',
      tags: ['Playlist'],
      summary: 'Creates a new playlist.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
      successDescription: 'Playlist created.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
      }),
    )
    .output(PlaylistCreationResultSchema),
  getPlaylistsPlaylistId: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}',
      tags: ['Playlist'],
      summary: 'Get a playlist.',
      successDescription: 'The playlist.',
    })
    .input(z.object({ playlistId: z.uuid() }))
    .output(PlaylistDtoSchema),
  postPlaylistsPlaylistId: oc
    .route({
      method: 'POST',
      path: '/Playlists/{playlistId}',
      tags: ['Playlist'],
      summary: 'Updates a playlist.',
      successStatus: 204,
      successDescription: 'Playlist updated.',
    })
    .input(z.object({ playlistId: z.uuid() })),
  getPlaylistsPlaylistIdItems: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlist'],
      summary: 'Gets the original items of a playlist.',
      successDescription: 'Original playlist returned.',
    })
    .input(
      z.object({
        playlistId: z.uuid(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  postPlaylistsPlaylistIdItems: oc
    .route({
      method: 'POST',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlist'],
      summary: 'Adds items to a playlist.',
      successStatus: 204,
      successDescription: 'Items added to playlist.',
    })
    .input(
      z.object({
        playlistId: z.uuid(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
      }),
    ),
  deletePlaylistsPlaylistIdItems: oc
    .route({
      method: 'DELETE',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlist'],
      summary: 'Removes items from a playlist.',
      successStatus: 204,
      successDescription: 'Items removed.',
    })
    .input(
      z.object({
        playlistId: z.string(),
        entryIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: oc
    .route({
      method: 'POST',
      path: '/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}',
      tags: ['Playlist'],
      summary: 'Moves a playlist item.',
      successStatus: 204,
      successDescription: 'Item moved to new index.',
    })
    .input(
      z.object({
        playlistId: z.string(),
        itemId: z.string(),
        newIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getPlaylistsPlaylistIdUsers: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}/Users',
      tags: ['Playlist'],
      summary: "Get a playlist's users.",
      successDescription: 'Found shares.',
    })
    .input(z.object({ playlistId: z.uuid() }))
    .output(z.array(PlaylistUserPermissionsSchema)),
  getPlaylistsPlaylistIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}/Users/{userId}',
      tags: ['Playlist'],
      summary: 'Get a playlist user.',
      successDescription: 'User permission found.',
    })
    .input(z.object({ playlistId: z.uuid(), userId: z.uuid() }))
    .output(PlaylistUserPermissionsSchema),
  postPlaylistsPlaylistIdUsersUserId: oc
    .route({
      method: 'POST',
      path: '/Playlists/{playlistId}/Users/{userId}',
      tags: ['Playlist'],
      summary: "Modify a user of a playlist's users.",
      successStatus: 204,
      successDescription: "User's permissions modified.",
    })
    .input(z.object({ playlistId: z.uuid(), userId: z.uuid() })),
  deletePlaylistsPlaylistIdUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/Playlists/{playlistId}/Users/{userId}',
      tags: ['Playlist'],
      summary: "Remove a user from a playlist's users.",
      successStatus: 204,
      successDescription: 'User permissions removed from playlist.',
    })
    .input(z.object({ playlistId: z.uuid(), userId: z.uuid() })),
  postSessionsPlaying: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing',
      tags: ['Session'],
      summary: 'Reports playback has started within a session.',
      successStatus: 204,
      successDescription: 'Playback start recorded.',
    })
    .input(PlaybackStartInfoSchema.meta({ description: 'Class PlaybackStartInfo.' })),
  postSessionsPlayingPing: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Ping',
      tags: ['Session'],
      summary: 'Pings a playback session.',
      successStatus: 204,
      successDescription: 'Playback session pinged.',
    })
    .input(z.object({ playSessionId: z.string() })),
  postSessionsPlayingProgress: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Progress',
      tags: ['Session'],
      summary: 'Reports playback progress within a session.',
      successStatus: 204,
      successDescription: 'Playback progress recorded.',
    })
    .input(PlaybackProgressInfoSchema.meta({ description: 'Class PlaybackProgressInfo.' })),
  postSessionsPlayingStopped: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Stopped',
      tags: ['Session'],
      summary: 'Reports playback has stopped within a session.',
      successStatus: 204,
      successDescription: 'Playback stop recorded.',
    })
    .input(PlaybackStopInfoSchema.meta({ description: 'Class PlaybackStopInfo.' })),
  postUserPlayedItemsItemId: oc
    .route({
      method: 'POST',
      path: '/UserPlayedItems/{itemId}',
      tags: ['UserData'],
      summary: 'Marks an item as played for user.',
      successDescription: 'Item marked as played.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        datePlayed: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(UserItemDataDtoSchema),
  deleteUserPlayedItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/UserPlayedItems/{itemId}',
      tags: ['UserData'],
      summary: 'Marks an item as unplayed for user.',
      successDescription: 'Item marked as unplayed.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(UserItemDataDtoSchema),
  getPlugins: oc
    .route({
      method: 'GET',
      path: '/Plugins',
      tags: ['Plugin'],
      summary: 'Gets a list of currently installed plugins.',
      successDescription: 'Installed plugins returned.',
    })
    .output(z.array(PluginInfoSchema)),
  deletePluginsPluginId: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}',
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin.',
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(z.object({ pluginId: z.uuid() })),
  deletePluginsPluginIdVersion: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}/{version}',
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin by version.',
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(z.object({ pluginId: z.uuid(), version: z.string() })),
  postPluginsPluginIdVersionDisable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Disable',
      tags: ['Plugin'],
      summary: 'Disable a plugin.',
      successStatus: 204,
      successDescription: 'Plugin disabled.',
    })
    .input(z.object({ pluginId: z.uuid(), version: z.string() })),
  postPluginsPluginIdVersionEnable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Enable',
      tags: ['Plugin'],
      summary: 'Enables a disabled plugin.',
      successStatus: 204,
      successDescription: 'Plugin enabled.',
    })
    .input(z.object({ pluginId: z.uuid(), version: z.string() })),
  getPluginsPluginIdVersionImage: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/{version}/Image',
      tags: ['Plugin'],
      summary: "Gets a plugin's image.",
      successDescription: 'Plugin image returned.',
    })
    .input(z.object({ pluginId: z.uuid(), version: z.string() })),
  getPluginsPluginIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/Configuration',
      tags: ['Plugin'],
      summary: 'Gets plugin configuration.',
      successDescription: 'Plugin configuration returned.',
    })
    .input(z.object({ pluginId: z.uuid() }))
    .output(BasePluginConfigurationSchema),
  postPluginsPluginIdConfiguration: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/Configuration',
      tags: ['Plugin'],
      summary: 'Updates plugin configuration.',
      description: 'Accepts plugin configuration as JSON body.',
      successStatus: 204,
      successDescription: 'Plugin configuration updated.',
    })
    .input(z.object({ pluginId: z.uuid() })),
  postPluginsPluginIdManifest: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/Manifest',
      tags: ['Plugin'],
      summary: "Gets a plugin's manifest.",
      successStatus: 204,
      successDescription: 'Plugin manifest returned.',
    })
    .input(z.object({ pluginId: z.uuid() })),
  postQuickConnectAuthorize: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Authorize',
      tags: ['Authentication'],
      summary: 'Authorizes a pending quick connect request.',
      successDescription: 'Quick connect result authorized successfully.',
    })
    .input(z.object({ code: z.string(), userId: z.uuid().exactOptional() }))
    .output(z.boolean()),
  getQuickConnectConnect: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Connect',
      tags: ['Authentication'],
      summary: 'Attempts to retrieve authentication information.',
      successDescription: 'Quick connect result returned.',
    })
    .input(z.object({ secret: z.string() }))
    .output(QuickConnectResultSchema),
  getQuickConnectEnabled: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Enabled',
      tags: ['Authentication'],
      summary: 'Gets the current quick connect state.',
      successDescription: 'Quick connect state returned.',
    })
    .output(z.boolean()),
  postQuickConnectInitiate: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Initiate',
      tags: ['Authentication'],
      summary: 'Initiate a new quick connect request.',
      successDescription: 'Quick connect request successfully created.',
    })
    .output(QuickConnectResultSchema),
  getItemsItemIdRemoteImages: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/RemoteImages',
      tags: ['RemoteImage'],
      summary: 'Gets available remote images for an item.',
      successDescription: 'Remote Images returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        type: ImageTypeSchema.exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        providerName: z.string().exactOptional(),
        includeAllLanguages: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(RemoteImageResultSchema),
  postItemsItemIdRemoteImagesDownload: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/RemoteImages/Download',
      tags: ['RemoteImage'],
      summary: 'Downloads a remote image for an item.',
      successStatus: 204,
      successDescription: 'Remote image downloaded.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        type: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageUrl: z.string().exactOptional(),
      }),
    ),
  getItemsItemIdRemoteImagesProviders: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/RemoteImages/Providers',
      tags: ['RemoteImage'],
      summary: 'Gets available remote image providers for an item.',
      successDescription: 'Returned remote image providers.',
    })
    .input(z.object({ itemId: z.uuid() }))
    .output(z.array(ImageProviderInfoSchema)),
  getScheduledTasks: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks',
      tags: ['ScheduledTask'],
      summary: 'Get tasks.',
      successDescription: 'Scheduled tasks retrieved.',
    })
    .input(
      z.object({
        isHidden: z.stringbool().exactOptional(),
        isEnabled: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TaskInfoSchema)),
  getScheduledTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks/{taskId}',
      tags: ['ScheduledTask'],
      summary: 'Get task by id.',
      successDescription: 'Task retrieved.',
    })
    .input(z.object({ taskId: z.string() }))
    .output(TaskInfoSchema),
  postScheduledTasksTaskIdTriggers: oc
    .route({
      method: 'POST',
      path: '/ScheduledTasks/{taskId}/Triggers',
      tags: ['ScheduledTask'],
      summary: 'Update specified task triggers.',
      successStatus: 204,
      successDescription: 'Task triggers updated.',
    })
    .input(z.object({ taskId: z.string() })),
  postScheduledTasksRunningTaskId: oc
    .route({
      method: 'POST',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTask'],
      summary: 'Start specified task.',
      successStatus: 204,
      successDescription: 'Task started.',
    })
    .input(z.object({ taskId: z.string() })),
  deleteScheduledTasksRunningTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTask'],
      summary: 'Stop specified task.',
      successStatus: 204,
      successDescription: 'Task stopped.',
    })
    .input(z.object({ taskId: z.string() })),
  getSearchHints: oc
    .route({
      method: 'GET',
      path: '/Search/Hints',
      tags: ['Search'],
      summary: 'Gets the search hint result.',
      successDescription: 'Search hint returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        searchTerm: z.string(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        includePeople: z.stringbool().default(true).exactOptional(),
        includeMedia: z.stringbool().default(true).exactOptional(),
        includeGenres: z.stringbool().default(true).exactOptional(),
        includeStudios: z.stringbool().default(true).exactOptional(),
        includeArtists: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(SearchHintResultSchema),
  getAuthPasswordResetProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/PasswordResetProviders',
      tags: ['Authentication'],
      summary: 'Get all password reset providers.',
      successDescription: 'Password reset providers retrieved.',
    })
    .output(z.array(NameIdPairSchema)),
  getAuthProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/Providers',
      tags: ['Authentication'],
      summary: 'Get all auth providers.',
      successDescription: 'Auth providers retrieved.',
    })
    .output(z.array(NameIdPairSchema)),
  getSessions: oc
    .route({
      method: 'GET',
      path: '/Sessions',
      tags: ['Session'],
      summary: 'Gets a list of sessions.',
      successDescription: 'List of sessions returned.',
    })
    .input(
      z.object({
        controllableByUserId: z.uuid().exactOptional(),
        deviceId: z.string().exactOptional(),
        activeWithinSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SessionInfoDtoSchema)),
  postSessionsSessionIdCommand: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Command',
      tags: ['Session'],
      summary: 'Issues a full general command to a client.',
      successStatus: 204,
      successDescription: 'Full general command sent to session.',
    })
    .input(z.object({ sessionId: z.string() })),
  postSessionsSessionIdCommandCommand: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Command/{command}',
      tags: ['Session'],
      summary: 'Issues a general command to a client.',
      successStatus: 204,
      successDescription: 'General command sent to session.',
    })
    .input(
      z.object({
        sessionId: z.string(),
        command: GeneralCommandTypeSchema.meta({
          description: 'This exists simply to identify a set of known commands.',
        }),
      }),
    ),
  postSessionsSessionIdMessage: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Message',
      tags: ['Session'],
      summary: 'Issues a command to a client to display a message to the user.',
      successStatus: 204,
      successDescription: 'Message sent.',
    })
    .input(z.object({ sessionId: z.string() })),
  postSessionsSessionIdPlaying: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Playing',
      tags: ['Session'],
      summary: 'Instructs a session to play an item.',
      successStatus: 204,
      successDescription: 'Instruction sent to session.',
    })
    .input(
      z.object({
        sessionId: z.string(),
        playCommand: PlayCommandSchema.meta({ description: 'Enum PlayCommand.' }),
        itemIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
        startPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  postSessionsSessionIdPlayingCommand: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Playing/{command}',
      tags: ['Session'],
      summary: 'Issues a playstate command to a client.',
      successStatus: 204,
      successDescription: 'Playstate command sent to session.',
    })
    .input(
      z.object({
        sessionId: z.string(),
        command: PlaystateCommandSchema.meta({ description: 'Enum PlaystateCommand.' }),
        seekPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        controllingUserId: z.string().exactOptional(),
      }),
    ),
  postSessionsSessionIdSystemCommand: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/System/{command}',
      tags: ['Session'],
      summary: 'Issues a system command to a client.',
      successStatus: 204,
      successDescription: 'System command sent to session.',
    })
    .input(
      z.object({
        sessionId: z.string(),
        command: GeneralCommandTypeSchema.meta({
          description: 'This exists simply to identify a set of known commands.',
        }),
      }),
    ),
  postSessionsSessionIdUserUserId: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/User/{userId}',
      tags: ['Session'],
      summary: 'Adds an additional user to a session.',
      successStatus: 204,
      successDescription: 'User added to session.',
    })
    .input(z.object({ sessionId: z.string(), userId: z.uuid() })),
  deleteSessionsSessionIdUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/Sessions/{sessionId}/User/{userId}',
      tags: ['Session'],
      summary: 'Removes an additional user from a session.',
      successStatus: 204,
      successDescription: 'User removed from session.',
    })
    .input(z.object({ sessionId: z.string(), userId: z.uuid() })),
  postSessionsSessionIdViewing: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Viewing',
      tags: ['Session'],
      summary: 'Instructs a session to browse to an item or view.',
      successStatus: 204,
      successDescription: 'Instruction sent to session.',
    })
    .input(
      z.object({
        sessionId: z.string(),
        itemType: BaseItemKindSchema.meta({ description: 'The base item kind.' }),
        itemId: z.string(),
        itemName: z.string(),
      }),
    ),
  postSessionsCapabilities: oc
    .route({
      method: 'POST',
      path: '/Sessions/Capabilities',
      tags: ['Session'],
      summary: 'Updates capabilities for a device.',
      successStatus: 204,
      successDescription: 'Capabilities posted.',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        playableMediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        supportedCommands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GeneralCommandTypeSchema),
          )
          .exactOptional(),
        supportsMediaControl: z.stringbool().default(false).exactOptional(),
        supportsPersistentIdentifier: z.stringbool().default(true).exactOptional(),
      }),
    ),
  postSessionsCapabilitiesFull: oc
    .route({
      method: 'POST',
      path: '/Sessions/Capabilities/Full',
      tags: ['Session'],
      summary: 'Updates capabilities for a device.',
      successStatus: 204,
      successDescription: 'Capabilities updated.',
    })
    .input(z.object({ id: z.string().exactOptional() })),
  postSessionsLogout: oc.route({
    method: 'POST',
    path: '/Sessions/Logout',
    tags: ['Session'],
    summary: 'Reports that a session has ended.',
    successStatus: 204,
    successDescription: 'Session end reported to server.',
  }),
  postSessionsViewing: oc
    .route({
      method: 'POST',
      path: '/Sessions/Viewing',
      tags: ['Session'],
      summary: 'Reports that a session is viewing an item.',
      successStatus: 204,
      successDescription: 'Session reported to server.',
    })
    .input(z.object({ sessionId: z.string().exactOptional(), itemId: z.string() })),
  postStartupComplete: oc.route({
    method: 'POST',
    path: '/Startup/Complete',
    tags: ['Startup'],
    summary: 'Completes the startup wizard.',
    successStatus: 204,
    successDescription: 'Startup wizard completed.',
  }),
  getStartupConfiguration: oc
    .route({
      method: 'GET',
      path: '/Startup/Configuration',
      tags: ['Startup'],
      summary: 'Gets the initial startup wizard configuration.',
      deprecated: true,
      successDescription: 'Initial startup wizard configuration retrieved.',
    })
    .output(StartupConfigurationDtoSchema),
  postStartupConfiguration: oc
    .route({
      method: 'POST',
      path: '/Startup/Configuration',
      tags: ['Startup'],
      summary: 'Sets the initial startup wizard configuration.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Configuration saved.',
    })
    .input(StartupConfigurationDtoSchema.meta({ description: 'The startup configuration DTO.' })),
  getStartupFirstUser: oc
    .route({
      method: 'GET',
      path: '/Startup/FirstUser',
      tags: ['Startup'],
      summary: 'Gets the first user.',
      deprecated: true,
      successDescription: 'Initial user retrieved.',
    })
    .output(StartupUserDtoSchema),
  postStartupRemoteAccess: oc
    .route({
      method: 'POST',
      path: '/Startup/RemoteAccess',
      tags: ['Startup'],
      summary: 'Sets remote access and UPnP.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Configuration saved.',
    })
    .input(StartupRemoteAccessDtoSchema.meta({ description: 'Startup remote access dto.' })),
  getStartupUser: oc
    .route({
      method: 'GET',
      path: '/Startup/User',
      tags: ['Startup'],
      summary: 'Gets the first user.',
      deprecated: true,
      successDescription: 'Initial user retrieved.',
    })
    .output(StartupUserDtoSchema),
  postStartupUser: oc
    .route({
      method: 'POST',
      path: '/Startup/User',
      tags: ['Startup'],
      summary: 'Sets the user name and password.',
      successStatus: 204,
      successDescription: 'Updated user name and password.',
    })
    .input(StartupUserDtoSchema.meta({ description: 'The startup user DTO.' })),
  getStudios: oc
    .route({
      method: 'GET',
      path: '/Studios',
      tags: ['Studio'],
      summary: 'Gets all studios from a given item, folder, or the entire library.',
      successDescription: 'Studios returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getStudiosName: oc
    .route({
      method: 'GET',
      path: '/Studios/{name}',
      tags: ['Studio'],
      summary: 'Gets a studio by name.',
      successDescription: 'Studio returned.',
    })
    .input(z.object({ name: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  getFallbackFontFonts: oc
    .route({
      method: 'GET',
      path: '/FallbackFont/Fonts',
      tags: ['Subtitle'],
      summary: 'Gets a list of available fallback font files.',
      successDescription: 'Information retrieved.',
    })
    .output(z.array(FontFileSchema)),
  getFallbackFontFontsName: oc
    .route({
      method: 'GET',
      path: '/FallbackFont/Fonts/{name}',
      tags: ['Subtitle'],
      summary: 'Gets a fallback font file.',
      successDescription: 'Fallback font file retrieved.',
    })
    .input(z.object({ name: z.string() })),
  getItemsItemIdRemoteSearchSubtitlesLanguage: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/RemoteSearch/Subtitles/{language}',
      tags: ['Subtitle'],
      summary: 'Search remote subtitles.',
      successDescription: 'Subtitles retrieved.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        language: z.string(),
        isPerfectMatch: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(RemoteSubtitleInfoSchema)),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/RemoteSearch/Subtitles/{subtitleId}',
      tags: ['Subtitle'],
      summary: 'Downloads a remote subtitle.',
      successStatus: 204,
      successDescription: 'Subtitle downloaded.',
    })
    .input(z.object({ itemId: z.uuid(), subtitleId: z.string() })),
  getProvidersSubtitlesSubtitlesSubtitleId: oc
    .route({
      method: 'GET',
      path: '/Providers/Subtitles/Subtitles/{subtitleId}',
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      successDescription: 'File returned.',
    })
    .input(z.object({ subtitleId: z.string() })),
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/subtitles.m3u8',
      tags: ['Subtitle'],
      summary: 'Gets an HLS subtitle playlist.',
      successDescription: 'Subtitle playlist retrieved.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        mediaSourceId: z.string(),
        segmentLength: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  postVideosItemIdSubtitles: oc
    .route({
      method: 'POST',
      path: '/Videos/{itemId}/Subtitles',
      tags: ['Subtitle'],
      summary: 'Upload an external subtitle file.',
      successStatus: 204,
      successDescription: 'Subtitle uploaded.',
    })
    .input(z.object({ itemId: z.uuid() })),
  deleteVideosItemIdSubtitlesIndex: oc
    .route({
      method: 'DELETE',
      path: '/Videos/{itemId}/Subtitles/{index}',
      tags: ['Subtitle'],
      summary: 'Deletes an external subtitle file.',
      successStatus: 204,
      successDescription: 'Subtitle deleted.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormat:
    oc
      .route({
        method: 'GET',
        path: '/Videos/{routeItemId}/{routeMediaSourceId}/Subtitles/{routeIndex}/{routeStartPositionTicks}/Stream.{routeFormat}',
        tags: ['Subtitle'],
        summary: 'Gets subtitles in a specified format.',
        successDescription: 'File returned.',
      })
      .input(
        z.object({
          routeItemId: z.uuid(),
          routeMediaSourceId: z.string(),
          routeIndex: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
          routeStartPositionTicks: z.coerce.bigint().pipe(z.int64()),
          routeFormat: z.string(),
          itemId: z.uuid().exactOptional(),
          mediaSourceId: z.string().exactOptional(),
          index: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .exactOptional(),
          startPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          format: z.string().exactOptional(),
          endPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          copyTimestamps: z.stringbool().default(false).exactOptional(),
          addVttTimeMap: z.stringbool().default(false).exactOptional(),
        }),
      ),
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormat: oc
    .route({
      method: 'GET',
      path: '/Videos/{routeItemId}/{routeMediaSourceId}/Subtitles/{routeIndex}/Stream.{routeFormat}',
      tags: ['Subtitle'],
      summary: 'Gets subtitles in a specified format.',
      successDescription: 'File returned.',
    })
    .input(
      z.object({
        routeItemId: z.uuid(),
        routeMediaSourceId: z.string(),
        routeIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        routeFormat: z.string(),
        itemId: z.uuid().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        endPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        copyTimestamps: z.stringbool().default(false).exactOptional(),
        addVttTimeMap: z.stringbool().default(false).exactOptional(),
        startPositionTicks: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
  getItemsSuggestions: oc
    .route({
      method: 'GET',
      path: '/Items/Suggestions',
      tags: ['Suggestion'],
      summary: 'Gets suggestions.',
      successDescription: 'Suggestions returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        mediaType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getSyncPlayId: oc
    .route({
      method: 'GET',
      path: '/SyncPlay/{id}',
      tags: ['SyncPlay'],
      summary: 'Gets a SyncPlay group by id.',
      successDescription: 'Group returned.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(GroupInfoDtoSchema),
  postSyncPlayBuffering: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Buffering',
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is buffering.',
      successStatus: 204,
      successDescription: 'Group state update sent to all group members.',
    })
    .input(BufferRequestDtoSchema.meta({ description: 'Class BufferRequestDto.' })),
  postSyncPlayJoin: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Join',
      tags: ['SyncPlay'],
      summary: 'Join an existing SyncPlay group.',
      successStatus: 204,
      successDescription: 'Group join successful.',
    })
    .input(JoinGroupRequestDtoSchema.meta({ description: 'Class JoinGroupRequestDto.' })),
  postSyncPlayLeave: oc.route({
    method: 'POST',
    path: '/SyncPlay/Leave',
    tags: ['SyncPlay'],
    summary: 'Leave the joined SyncPlay group.',
    successStatus: 204,
    successDescription: 'Group leave successful.',
  }),
  getSyncPlayList: oc
    .route({
      method: 'GET',
      path: '/SyncPlay/List',
      tags: ['SyncPlay'],
      summary: 'Gets all SyncPlay groups.',
      successDescription: 'Groups returned.',
    })
    .output(z.array(GroupInfoDtoSchema)),
  postSyncPlayMovePlaylistItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/MovePlaylistItem',
      tags: ['SyncPlay'],
      summary: 'Request to move an item in the playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(
      MovePlaylistItemRequestDtoSchema.meta({ description: 'Class MovePlaylistItemRequestDto.' }),
    ),
  postSyncPlayNew: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/New',
      tags: ['SyncPlay'],
      summary: 'Create a new SyncPlay group.',
    })
    .input(NewGroupRequestDtoSchema.meta({ description: 'Class NewGroupRequestDto.' }))
    .output(GroupInfoDtoSchema),
  postSyncPlayNextItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/NextItem',
      tags: ['SyncPlay'],
      summary: 'Request next item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Next item update sent to all group members.',
    })
    .input(NextItemRequestDtoSchema.meta({ description: 'Class NextItemRequestDto.' })),
  postSyncPlayPause: oc.route({
    method: 'POST',
    path: '/SyncPlay/Pause',
    tags: ['SyncPlay'],
    summary: 'Request pause in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Pause update sent to all group members.',
  }),
  postSyncPlayPing: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Ping',
      tags: ['SyncPlay'],
      summary: 'Update session ping.',
      successStatus: 204,
      successDescription: 'Ping updated.',
    })
    .input(PingRequestDtoSchema.meta({ description: 'Class PingRequestDto.' })),
  postSyncPlayPreviousItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/PreviousItem',
      tags: ['SyncPlay'],
      summary: 'Request previous item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Previous item update sent to all group members.',
    })
    .input(PreviousItemRequestDtoSchema.meta({ description: 'Class PreviousItemRequestDto.' })),
  postSyncPlayQueue: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Queue',
      tags: ['SyncPlay'],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(QueueRequestDtoSchema.meta({ description: 'Class QueueRequestDto.' })),
  postSyncPlayReady: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Ready',
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      successStatus: 204,
      successDescription: 'Group state update sent to all group members.',
    })
    .input(ReadyRequestDtoSchema.meta({ description: 'Class ReadyRequest.' })),
  postSyncPlayRemoveFromPlaylist: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/RemoveFromPlaylist',
      tags: ['SyncPlay'],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(
      RemoveFromPlaylistRequestDtoSchema.meta({
        description: 'Class RemoveFromPlaylistRequestDto.',
      }),
    ),
  postSyncPlaySeek: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Seek',
      tags: ['SyncPlay'],
      summary: 'Request seek in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Seek update sent to all group members.',
    })
    .input(SeekRequestDtoSchema.meta({ description: 'Class SeekRequestDto.' })),
  postSyncPlaySetIgnoreWait: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetIgnoreWait',
      tags: ['SyncPlay'],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      successStatus: 204,
      successDescription: 'Member state updated.',
    })
    .input(IgnoreWaitRequestDtoSchema.meta({ description: 'Class IgnoreWaitRequestDto.' })),
  postSyncPlaySetNewQueue: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetNewQueue',
      tags: ['SyncPlay'],
      summary: 'Request to set new playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(PlayRequestDtoSchema.meta({ description: 'Class PlayRequestDto.' })),
  postSyncPlaySetPlaylistItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetPlaylistItem',
      tags: ['SyncPlay'],
      summary: 'Request to change playlist item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(
      SetPlaylistItemRequestDtoSchema.meta({ description: 'Class SetPlaylistItemRequestDto.' }),
    ),
  postSyncPlaySetRepeatMode: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetRepeatMode',
      tags: ['SyncPlay'],
      summary: 'Request to set repeat mode in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Play queue update sent to all group members.',
    })
    .input(SetRepeatModeRequestDtoSchema.meta({ description: 'Class SetRepeatModeRequestDto.' })),
  postSyncPlaySetShuffleMode: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetShuffleMode',
      tags: ['SyncPlay'],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Play queue update sent to all group members.',
    })
    .input(SetShuffleModeRequestDtoSchema.meta({ description: 'Class SetShuffleModeRequestDto.' })),
  postSyncPlayStop: oc.route({
    method: 'POST',
    path: '/SyncPlay/Stop',
    tags: ['SyncPlay'],
    summary: 'Request stop in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Stop update sent to all group members.',
  }),
  postSyncPlayUnpause: oc.route({
    method: 'POST',
    path: '/SyncPlay/Unpause',
    tags: ['SyncPlay'],
    summary: 'Request unpause in SyncPlay group.',
    successStatus: 204,
    successDescription: 'Unpause update sent to all group members.',
  }),
  getSystemEndpoint: oc
    .route({
      method: 'GET',
      path: '/System/Endpoint',
      tags: ['System'],
      summary: 'Gets information about the request endpoint.',
      successDescription: 'Information retrieved.',
    })
    .output(EndPointInfoSchema),
  getSystemInfo: oc
    .route({
      method: 'GET',
      path: '/System/Info',
      tags: ['System'],
      summary: 'Gets information about the server.',
      successDescription: 'Information retrieved.',
    })
    .output(SystemInfoSchema),
  getSystemInfoPublic: oc
    .route({
      method: 'GET',
      path: '/System/Info/Public',
      tags: ['System'],
      summary: 'Gets public information about the server.',
      successDescription: 'Information retrieved.',
    })
    .output(PublicSystemInfoSchema),
  getSystemInfoStorage: oc
    .route({
      method: 'GET',
      path: '/System/Info/Storage',
      tags: ['System'],
      summary: 'Gets information about the server.',
      successDescription: 'Information retrieved.',
    })
    .output(SystemStorageDtoSchema),
  getSystemLogs: oc
    .route({
      method: 'GET',
      path: '/System/Logs',
      tags: ['System'],
      summary: 'Gets a list of available server log files.',
      successDescription: 'Information retrieved.',
    })
    .output(z.array(LogFileSchema)),
  getSystemLogsLog: oc
    .route({
      method: 'GET',
      path: '/System/Logs/Log',
      tags: ['System'],
      summary: 'Gets a log file.',
      successDescription: 'Log file retrieved.',
    })
    .input(z.object({ name: z.string() })),
  getSystemPing: oc
    .route({
      method: 'GET',
      path: '/System/Ping',
      tags: ['System'],
      summary: 'Pings the system.',
      successDescription: 'Information retrieved.',
    })
    .output(z.string()),
  postSystemPing: oc
    .route({
      method: 'POST',
      path: '/System/Ping',
      tags: ['System'],
      summary: 'Pings the system.',
      successDescription: 'Information retrieved.',
    })
    .output(z.string()),
  postSystemRestart: oc.route({
    method: 'POST',
    path: '/System/Restart',
    tags: ['System'],
    summary: 'Restarts the application.',
    successStatus: 204,
    successDescription: 'Server restarted.',
  }),
  postSystemShutdown: oc.route({
    method: 'POST',
    path: '/System/Shutdown',
    tags: ['System'],
    summary: 'Shuts down the application.',
    successStatus: 204,
    successDescription: 'Server shut down.',
  }),
  getGetUtcTime: oc
    .route({
      method: 'GET',
      path: '/GetUtcTime',
      tags: ['System'],
      summary: 'Gets the current UTC time.',
      successDescription: 'Time returned.',
    })
    .output(UtcTimeResponseSchema),
  getTrailers: oc
    .route({
      method: 'GET',
      path: '/Trailers',
      tags: ['Trailer'],
      summary: 'Finds movies and trailers similar to a given trailer.',
      deprecated: true,
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        maxOfficialRating: z.string().exactOptional(),
        hasThemeSong: z.stringbool().exactOptional(),
        hasThemeVideo: z.stringbool().exactOptional(),
        hasSubtitles: z.stringbool().exactOptional(),
        hasSpecialFeature: z.stringbool().exactOptional(),
        hasTrailer: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        hasParentalRating: z.stringbool().exactOptional(),
        isHd: z.stringbool().exactOptional(),
        is4K: z.stringbool().exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocationTypeSchema),
          )
          .exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        isUnaired: z.stringbool().exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        minPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSaved: z.iso.datetime({ offset: true }).exactOptional(),
        minDateLastSavedForUser: z.iso.datetime({ offset: true }).exactOptional(),
        maxPremiereDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasOverview: z.stringbool().exactOptional(),
        hasImdbId: z.stringbool().exactOptional(),
        hasTmdbId: z.stringbool().exactOptional(),
        hasTvdbId: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
        searchTerm: z.string().exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        isPlayed: z.stringbool().exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoTypeSchema),
          )
          .exactOptional(),
        minOfficialRating: z.string().exactOptional(),
        isLocked: z.stringbool().exactOptional(),
        isPlaceHolder: z.stringbool().exactOptional(),
        hasOfficialRating: z.stringbool().exactOptional(),
        collapseBoxSetItems: z.stringbool().exactOptional(),
        minWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        is3D: z.stringbool().exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SeriesStatusSchema),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        audioLanguages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subtitleLanguages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getVideosItemIdTrickplayWidthIndexJpg: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/Trickplay/{width}/{index}.jpg',
      tags: ['TrickPlay'],
      summary: 'Gets a trickplay tile image.',
      successDescription: 'Tile image not found at specified index.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        mediaSourceId: z.uuid().exactOptional(),
      }),
    ),
  getVideosItemIdTrickplayWidthTilesM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/Trickplay/{width}/tiles.m3u8',
      tags: ['TrickPlay'],
      summary: 'Gets an image tiles playlist for trickplay.',
      successDescription: 'Tiles playlist returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        mediaSourceId: z.uuid().exactOptional(),
      }),
    ),
  getShowsSeriesIdEpisodes: oc
    .route({
      method: 'GET',
      path: '/Shows/{seriesId}/Episodes',
      tags: ['Show'],
      summary: 'Gets episodes for a tv season.',
    })
    .input(
      z.object({
        seriesId: z.uuid(),
        userId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonId: z.uuid().exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        startItemId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        sortBy: ItemSortBySchema.exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsSeriesIdSeasons: oc
    .route({
      method: 'GET',
      path: '/Shows/{seriesId}/Seasons',
      tags: ['Show'],
      summary: 'Gets seasons for a tv series.',
    })
    .input(
      z.object({
        seriesId: z.uuid(),
        userId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        isSpecialSeason: z.stringbool().exactOptional(),
        isMissing: z.stringbool().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsNextUp: oc
    .route({
      method: 'GET',
      path: '/Shows/NextUp',
      tags: ['Show'],
      summary: 'Gets a list of next up episodes.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        seriesId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        nextUpDateCutoff: z.iso.datetime({ offset: true }).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableResumable: z.stringbool().default(true).exactOptional(),
        enableRewatching: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsUpcoming: oc
    .route({
      method: 'GET',
      path: '/Shows/Upcoming',
      tags: ['Show'],
      summary: 'Gets a list of upcoming episodes.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getAudioItemIdUniversal: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/universal',
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      successDescription: 'Audio stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        container: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        transcodingAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        transcodingContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodingProtocol: MediaStreamProtocolSchema.exactOptional(),
        maxAudioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableRemoteMedia: z.stringbool().exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
        enableRedirection: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/Users',
      tags: ['User'],
      summary: 'Gets a list of users.',
      successDescription: 'Users returned.',
    })
    .input(
      z.object({
        isHidden: z.stringbool().exactOptional(),
        isDisabled: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(UserDtoSchema)),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/Users',
      tags: ['User'],
      summary: 'Updates a user.',
      successStatus: 204,
      successDescription: 'User updated.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() })),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Gets a user by Id.',
      successDescription: 'User returned.',
    })
    .input(z.object({ userId: z.uuid() }))
    .output(UserDtoSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Deletes a user.',
      successStatus: 204,
      successDescription: 'User deleted.',
    })
    .input(z.object({ userId: z.uuid() })),
  postUsersUserIdPolicy: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Policy',
      tags: ['User'],
      summary: 'Updates a user policy.',
      successStatus: 204,
      successDescription: 'User policy updated.',
    })
    .input(z.object({ userId: z.uuid() })),
  postUsersAuthenticateByName: oc
    .route({
      method: 'POST',
      path: '/Users/AuthenticateByName',
      tags: ['Authentication'],
      summary: 'Authenticates a user by name.',
      successDescription: 'User authenticated.',
    })
    .input(
      AuthenticateUserByNameSchema.meta({
        description: 'The authenticate user by name request body.',
      }),
    )
    .output(AuthenticationResultSchema),
  postUsersAuthenticateWithQuickConnect: oc
    .route({
      method: 'POST',
      path: '/Users/AuthenticateWithQuickConnect',
      tags: ['Authentication'],
      summary: 'Authenticates a user with quick connect.',
      successDescription: 'User authenticated.',
    })
    .input(QuickConnectDtoSchema.meta({ description: 'The quick connect request body.' }))
    .output(AuthenticationResultSchema),
  postUsersConfiguration: oc
    .route({
      method: 'POST',
      path: '/Users/Configuration',
      tags: ['User'],
      summary: 'Updates a user configuration.',
      successStatus: 204,
      successDescription: 'User configuration updated.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() })),
  postUsersForgotPassword: oc
    .route({
      method: 'POST',
      path: '/Users/ForgotPassword',
      tags: ['Authentication'],
      summary: 'Initiates the forgot password process for a local user.',
      successDescription: 'Password reset process started.',
    })
    .input(ForgotPasswordDtoSchema.meta({ description: 'Forgot Password request body DTO.' }))
    .output(ForgotPasswordResultSchema),
  postUsersForgotPasswordPin: oc
    .route({
      method: 'POST',
      path: '/Users/ForgotPassword/Pin',
      tags: ['Authentication'],
      summary: 'Redeems a forgot password pin.',
      successDescription: 'Pin reset process started.',
    })
    .input(
      ForgotPasswordPinDtoSchema.meta({
        description: 'Forgot Password Pin enter request body DTO.',
      }),
    )
    .output(PinRedeemResultSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/Users/Me',
      tags: ['User'],
      summary: 'Gets the user based on auth token.',
      successDescription: 'User returned.',
    })
    .output(UserDtoSchema),
  postUsersNew: oc
    .route({
      method: 'POST',
      path: '/Users/New',
      tags: ['User'],
      summary: 'Creates a user.',
      successDescription: 'User created.',
    })
    .input(CreateUserByNameSchema.meta({ description: 'The create user by name request body.' }))
    .output(UserDtoSchema),
  postUsersPassword: oc
    .route({
      method: 'POST',
      path: '/Users/Password',
      tags: ['User'],
      summary: "Updates a user's password.",
      successStatus: 204,
      successDescription: 'Password successfully reset.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() })),
  getUsersPublic: oc
    .route({
      method: 'GET',
      path: '/Users/Public',
      tags: ['User'],
      summary: 'Gets a list of publicly visible users for display on a login screen.',
      successDescription: 'Public users returned.',
    })
    .output(z.array(UserDtoSchema)),
  getItemsItemIdIntros: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Intros',
      tags: ['Library'],
      summary: 'Gets intros to play before the main media item plays.',
      successDescription: 'Intros returned.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdLocalTrailers: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/LocalTrailers',
      tags: ['Library'],
      summary: 'Gets local trailers for an item.',
      successDescription:
        "An Microsoft.AspNetCore.Mvc.OkResult containing the item's local trailers.",
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(z.array(BaseItemDtoSchema)),
  getItemsItemIdSpecialFeatures: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/SpecialFeatures',
      tags: ['Library'],
      summary: 'Gets special features for an item.',
      successDescription: 'Special features returned.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(z.array(BaseItemDtoSchema)),
  getItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Items/Latest',
      tags: ['Library'],
      summary: 'Gets latest media.',
      successDescription: 'Latest media returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        isPlayed: z.stringbool().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        groupItems: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.array(BaseItemDtoSchema)),
  getItemsRoot: oc
    .route({
      method: 'GET',
      path: '/Items/Root',
      tags: ['Library'],
      summary: "Gets the root folder from a user's library.",
      successDescription: 'Root folder returned.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema),
  postUserFavoriteItemsItemId: oc
    .route({
      method: 'POST',
      path: '/UserFavoriteItems/{itemId}',
      tags: ['UserData'],
      summary: 'Marks an item as a favorite.',
      successDescription: 'Item marked as favorite.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(UserItemDataDtoSchema),
  deleteUserFavoriteItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/UserFavoriteItems/{itemId}',
      tags: ['UserData'],
      summary: 'Unmarks item as a favorite.',
      successDescription: 'Item unmarked as favorite.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(UserItemDataDtoSchema),
  postUserItemsItemIdRating: oc
    .route({
      method: 'POST',
      path: '/UserItems/{itemId}/Rating',
      tags: ['UserData'],
      summary: "Updates a user's rating for an item.",
      successDescription: 'Item rating updated.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        likes: z.stringbool().exactOptional(),
      }),
    )
    .output(UserItemDataDtoSchema),
  deleteUserItemsItemIdRating: oc
    .route({
      method: 'DELETE',
      path: '/UserItems/{itemId}/Rating',
      tags: ['UserData'],
      summary: "Deletes a user's saved personal rating for an item.",
      successDescription: 'Personal rating removed.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(UserItemDataDtoSchema),
  getUserViews: oc
    .route({
      method: 'GET',
      path: '/UserViews',
      tags: ['UserView'],
      summary: 'Get user views.',
      successDescription: 'User views returned.',
    })
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        includeExternalContent: z.stringbool().exactOptional(),
        presetViews: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CollectionTypeSchema),
          )
          .exactOptional(),
        includeHidden: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getUserViewsGroupingOptions: oc
    .route({
      method: 'GET',
      path: '/UserViews/GroupingOptions',
      tags: ['UserView'],
      summary: 'Get user view grouping options.',
      successDescription: 'User view grouping options returned.',
    })
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(z.array(SpecialViewOptionDtoSchema)),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: oc
    .route({
      method: 'GET',
      path: '/Videos/{videoId}/{mediaSourceId}/Attachments/{index}',
      tags: ['Video'],
      summary: 'Get video attachment.',
      successDescription: 'Attachment retrieved.',
    })
    .input(
      z.object({
        videoId: z.uuid(),
        mediaSourceId: z.string(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getVideosItemIdAdditionalParts: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/AdditionalParts',
      tags: ['Video'],
      summary: 'Gets additional parts for a video.',
      successDescription: 'Additional parts returned.',
    })
    .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema),
  deleteVideosItemIdAlternateSources: oc
    .route({
      method: 'DELETE',
      path: '/Videos/{itemId}/AlternateSources',
      tags: ['Video'],
      summary: 'Removes alternate video sources.',
      successStatus: 204,
      successDescription: 'Alternate sources deleted.',
    })
    .input(z.object({ itemId: z.uuid() })),
  getVideosItemIdStream: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/stream',
      tags: ['Video'],
      summary: 'Gets a video stream.',
      successDescription: 'Video stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        container: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string().nullable()),
          )
          .exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getVideosItemIdStreamContainer: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/stream.{container}',
      tags: ['Video'],
      summary: 'Gets a video stream.',
      successDescription: 'Video stream returned.',
    })
    .input(
      z.object({
        itemId: z.uuid(),
        container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string().nullable()),
          )
          .exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
  postVideosMergeVersions: oc
    .route({
      method: 'POST',
      path: '/Videos/MergeVersions',
      tags: ['Video'],
      summary: 'Merges videos into a single record.',
      successStatus: 204,
      successDescription: 'Videos merged.',
    })
    .input(
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
  getYears: oc
    .route({
      method: 'GET',
      path: '/Years',
      tags: ['Year'],
      summary: 'Get years.',
      successDescription: 'Year query returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        recursive: z.stringbool().default(true).exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getYearsYear: oc
    .route({
      method: 'GET',
      path: '/Years/{year}',
      tags: ['Year'],
      summary: 'Gets a year.',
      successDescription: 'Year returned.',
    })
    .input(
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        userId: z.uuid().exactOptional(),
      }),
    )
    .output(BaseItemDtoSchema),
}
