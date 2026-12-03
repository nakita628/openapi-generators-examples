import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hasUserId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'overview?': type('string'),
        'shortOverview?': type('string'),
        'type?': type('string'),
        'itemId?': type('string.uuid'),
        'username?': type('string'),
        'severity?': LogLevelSchema,
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ActivityLogSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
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
    .input(type({ app: type('string') })),
  deleteAuthKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/Auth/Keys/{key}',
      tags: ['Authentication'],
      summary: 'Remove an api key.',
      successStatus: 204,
      successDescription: 'Api key deleted.',
    })
    .input(type({ key: type('string') })),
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
      type({
        'minCommunityRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'searchTerm?': type('string'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'genres?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'genreIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'officialRatings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'years?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'person?': type('string'),
        'personIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'personTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'studios?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'studioIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'nameStartsWithOrGreater?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ name: type('string'), 'userId?': type('string.uuid') }))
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
      type({
        'minCommunityRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'searchTerm?': type('string'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'genres?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'genreIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'officialRatings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'years?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'person?': type('string'),
        'personIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'personTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'studios?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'studioIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'nameStartsWithOrGreater?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        itemId: type('string.uuid'),
        'container?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'params?': type('string'),
        'tag?': type('string'),
        'deviceProfileId?': type('string'),
        'playSessionId?': type('string'),
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minSegments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string'),
        'deviceId?': type('string'),
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowVideoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowAudioStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'audioSampleRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'profile?': type('string'),
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'maxFramerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxVideoBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'requireAvc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deInterlace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requireNonAnamorphic?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'transcodingMaxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cpuCoreLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'liveStreamId?': type('string'),
        'enableMpegtsM2TsMode?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': type('string'),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : data
          },
          type({ '[string]': 'string | null' }),
        ),
        'enableAudioVbrEncoding?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        itemId: type('string.uuid'),
        container: type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'params?': type('string'),
        'tag?': type('string'),
        'deviceProfileId?': type('string'),
        'playSessionId?': type('string'),
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minSegments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string'),
        'deviceId?': type('string'),
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowVideoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowAudioStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'audioSampleRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'profile?': type('string'),
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'maxFramerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxVideoBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'requireAvc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deInterlace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requireNonAnamorphic?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'transcodingMaxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cpuCoreLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'liveStreamId?': type('string'),
        'enableMpegtsM2TsMode?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': type('string'),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : data
          },
          type({ '[string]': 'string | null' }),
        ),
        'enableAudioVbrEncoding?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(BackupManifestDtoSchema).array()),
  postBackupCreate: oc
    .route({
      method: 'POST',
      path: '/Backup/Create',
      tags: ['Backup'],
      summary: 'Creates a new Backup.',
      successDescription: 'Backup created.',
    })
    .input(BackupOptionsDtoSchema.describe('Defines the optional contents of the backup archive.'))
    .output(BackupManifestDtoSchema),
  getBackupManifest: oc
    .route({
      method: 'GET',
      path: '/Backup/Manifest',
      tags: ['Backup'],
      summary: 'Gets the descriptor from an existing archive is present.',
      successDescription: 'Backup archive manifest.',
    })
    .input(type({ path: type('string') }))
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
      BackupRestoreRequestDtoSchema.describe('Defines properties used to start a restore process.'),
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
    .output(type('string')),
  getBrandingCssCss: oc
    .route({
      method: 'GET',
      path: '/Branding/Css.css',
      tags: ['Branding'],
      summary: 'Gets branding css.',
      successDescription: 'Branding css returned.',
    })
    .output(type('string')),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/Channels',
      tags: ['Channel'],
      summary: 'Gets available channels.',
      successDescription: 'Channels returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'supportsLatestItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'supportsMediaDeletion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ channelId: type('string.uuid') }))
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
      type({
        channelId: type('string.uuid'),
        'folderId?': type('string.uuid'),
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
    .output(type(ChannelFeaturesSchema).array()),
  getChannelsItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Channels/Items/Latest',
      tags: ['Channel'],
      summary: 'Gets latest channel items.',
      successDescription: 'Latest channel items returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'channelIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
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
      type({
        'name?': type('string'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'parentId?': type('string.uuid'),
        'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        collectionId: type('string.uuid'),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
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
      type({
        collectionId: type('string.uuid'),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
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
    .input(ServerConfigurationSchema.describe('Represents the server configuration.')),
  getSystemConfigurationKey: oc
    .route({
      method: 'GET',
      path: '/System/Configuration/{key}',
      tags: ['System'],
      summary: 'Gets a named configuration.',
      successDescription: 'Configuration returned.',
    })
    .input(type({ key: type('string') }))
    .output(type('File')),
  postSystemConfigurationKey: oc
    .route({
      method: 'POST',
      path: '/System/Configuration/{key}',
      tags: ['System'],
      summary: 'Updates named configuration.',
      successStatus: 204,
      successDescription: 'Named configuration updated.',
    })
    .input(type({ key: type('string') })),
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
      BrandingOptionsDtoSchema.describe(
        'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
      ),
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
    .input(type({ 'name?': type('string') })),
  getWebConfigurationPages: oc
    .route({
      method: 'GET',
      path: '/web/ConfigurationPages',
      tags: ['Plugin'],
      summary: 'Gets the configuration pages.',
      successDescription: 'ConfigurationPages returned.',
    })
    .input(
      type({
        'enableInMainMenu?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ConfigurationPageInfoSchema).array()),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/Devices',
      tags: ['Device'],
      summary: 'Get Devices.',
      successDescription: 'Devices retrieved.',
    })
    .input(type({ 'userId?': type('string.uuid') }))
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
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    .input(type({ id: type('string') }))
    .output(DeviceInfoDtoSchema),
  getDevicesOptions: oc
    .route({
      method: 'GET',
      path: '/Devices/Options',
      tags: ['Device'],
      summary: 'Get options for a device.',
      successDescription: 'Device options retrieved.',
    })
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') })),
  getDisplayPreferencesDisplayPreferencesId: oc
    .route({
      method: 'GET',
      path: '/DisplayPreferences/{displayPreferencesId}',
      tags: ['DisplayPreference'],
      summary: 'Get Display Preferences.',
      successDescription: 'Display preferences retrieved.',
    })
    .input(
      type({
        displayPreferencesId: type('string'),
        'userId?': type('string.uuid'),
        client: type('string'),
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
      type({
        displayPreferencesId: type('string'),
        'userId?': type('string.uuid'),
        client: type('string'),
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
      type({
        path: type('string'),
        'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDirectories?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(FileSystemEntryInfoSchema).array()),
  getEnvironmentDrives: oc
    .route({
      method: 'GET',
      path: '/Environment/Drives',
      tags: ['Environment'],
      summary: "Gets available drives from the server's file system.",
      successDescription: 'List of entries returned.',
    })
    .output(type(FileSystemEntryInfoSchema).array()),
  getEnvironmentParentPath: oc
    .route({
      method: 'GET',
      path: '/Environment/ParentPath',
      tags: ['Environment'],
      summary: 'Gets the parent path of a given path.',
    })
    .input(type({ path: type('string') }))
    .output(type('string')),
  postEnvironmentValidatePath: oc
    .route({
      method: 'POST',
      path: '/Environment/ValidatePath',
      tags: ['Environment'],
      summary: 'Validates path.',
      successStatus: 204,
      successDescription: 'Path validated.',
    })
    .input(ValidatePathDtoSchema.describe('Validate path object.')),
  getItemsFilters: oc
    .route({
      method: 'GET',
      path: '/Items/Filters',
      tags: ['Filter'],
      summary: 'Gets legacy query filters.',
      successDescription: 'Legacy filters retrieved.',
    })
    .input(
      type({
        'userId?': type('string.uuid'),
        'parentId?': type('string.uuid'),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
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
      type({
        'userId?': type('string.uuid'),
        'parentId?': type('string.uuid'),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'isAiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'searchTerm?': type('string'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'userId?': type('string.uuid'),
        'nameStartsWithOrGreater?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ genreName: type('string'), 'userId?': type('string.uuid') }))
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
    .input(type({ 'tag?': type('string'), 'format?': ImageFormatSchema })),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
        'imageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
    .input(type({ itemId: type('string.uuid') }))
    .output(type(ImageInfoSchema).array()),
  getItemsItemIdImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images/{imageType}',
      tags: ['Image'],
      summary: "Gets the item's image.",
      successDescription: 'Image stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
        'imageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({ itemId: type('string.uuid'), imageType: ImageTypeSchema.describe('Enum ImageType.') }),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'imageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        maxWidth: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        maxHeight: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        tag: type('string'),
        format: ImageFormatSchema.describe('Enum ImageOutputFormat.'),
        percentPlayed: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        unplayedCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
      type({
        itemId: type('string.uuid'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        newIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
        'imageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
        'imageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
        'imageIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        name: type('string'),
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'percentPlayed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unplayedCount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fillHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'blur?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backgroundColor?': type('string'),
        'foregroundLayer?': type('string'),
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
      type({
        'userId?': type('string.uuid'),
        'tag?': type('string'),
        'format?': ImageFormatSchema,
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
    .input(type({ 'userId?': type('string.uuid') })),
  deleteUserImage: oc
    .route({
      method: 'DELETE',
      path: '/UserImage',
      tags: ['Image'],
      summary: "Delete the user's image.",
      successStatus: 204,
      successDescription: 'Image deleted.',
    })
    .input(type({ 'userId?': type('string.uuid') })),
  getAlbumsItemIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Albums/{itemId}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given album.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        name: type('string'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        id: type('string.uuid'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
    .input(type({ itemId: type('string.uuid') }))
    .output(type(ExternalIdInfoSchema).array()),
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
      type({
        itemId: type('string.uuid'),
        'replaceAllImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchBoxSet: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/BoxSet',
      tags: ['ItemLookup'],
      summary: 'Get box set remote search.',
      successDescription: 'Box set remote search executed.',
    })
    .input(BoxSetInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchMovie: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Movie',
      tags: ['ItemLookup'],
      summary: 'Get movie remote search.',
      successDescription: 'Movie remote search executed.',
    })
    .input(MovieInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchMusicAlbum: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/MusicAlbum',
      tags: ['ItemLookup'],
      summary: 'Get music album remote search.',
      successDescription: 'Music album remote search executed.',
    })
    .input(AlbumInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchMusicArtist: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/MusicArtist',
      tags: ['ItemLookup'],
      summary: 'Get music artist remote search.',
      successDescription: 'Music artist remote search executed.',
    })
    .input(ArtistInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchMusicVideo: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/MusicVideo',
      tags: ['ItemLookup'],
      summary: 'Get music video remote search.',
      successDescription: 'Music video remote search executed.',
    })
    .input(MusicVideoInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchPerson: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Person',
      tags: ['ItemLookup'],
      summary: 'Get person remote search.',
      successDescription: 'Person remote search executed.',
    })
    .input(PersonLookupInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchSeries: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Series',
      tags: ['ItemLookup'],
      summary: 'Get series remote search.',
      successDescription: 'Series remote search executed.',
    })
    .input(SeriesInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
  postItemsRemoteSearchTrailer: oc
    .route({
      method: 'POST',
      path: '/Items/RemoteSearch/Trailer',
      tags: ['ItemLookup'],
      summary: 'Get trailer remote search.',
      successDescription: 'Trailer remote search executed.',
    })
    .input(TrailerInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array()),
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
      type({
        itemId: type('string.uuid'),
        'metadataRefreshMode?': MetadataRefreshModeSchema,
        'imageRefreshMode?': MetadataRefreshModeSchema,
        'replaceAllMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'replaceAllImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'regenerateTrickplay?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        'userId?': type('string.uuid'),
        'maxOfficialRating?': type('string'),
        'hasThemeSong?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasThemeVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasSubtitles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasSpecialFeature?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasTrailer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adjacentTo?': type('string.uuid'),
        'indexNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parentIndexNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hasParentalRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isHd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is4K?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'locationTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocationTypeSchema).array(),
        ),
        'excludeLocationTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocationTypeSchema).array(),
        ),
        'isMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isUnaired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'minCommunityRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCriticRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minPremiereDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDateLastSaved?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDateLastSavedForUser?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxPremiereDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hasOverview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasImdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasTmdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasTvdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeItemIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'searchTerm?': type('string'),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'imageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'isPlayed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'genres?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'officialRatings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'years?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'person?': type('string'),
        'personIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'personTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'studios?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'artists?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'artistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'albumArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'contributingArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'albums?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'albumIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'videoTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(VideoTypeSchema).array(),
        ),
        'minOfficialRating?': type('string'),
        'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isPlaceHolder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasOfficialRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'collapseBoxSetItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'minWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'is3D?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'seriesStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SeriesStatusSchema).array(),
        ),
        'nameStartsWithOrGreater?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'studioIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'genreIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'audioLanguages?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subtitleLanguages?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
    .output(UserItemDataDtoSchema),
  postUserItemsItemIdUserData: oc
    .route({
      method: 'POST',
      path: '/UserItems/{itemId}/UserData',
      tags: ['UserData'],
      summary: 'Update Item User Data.',
      successDescription: 'return updated user item data.',
    })
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
      type({
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'searchTerm?': type('string'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeActiveSessions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
    .input(type({ itemId: type('string.uuid') })),
  deleteItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/Items/{itemId}',
      tags: ['Library'],
      summary: 'Deletes an item from the library and filesystem.',
      successStatus: 204,
      successDescription: 'Item deleted.',
    })
    .input(type({ itemId: type('string.uuid') })),
  postItemsItemIdContentType: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/ContentType',
      tags: ['ItemUpdate'],
      summary: "Updates an item's content type.",
      successStatus: 204,
      successDescription: 'Item content type updated.',
    })
    .input(type({ itemId: type('string.uuid'), 'contentType?': type('string') })),
  getItemsItemIdMetadataEditor: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/MetadataEditor',
      tags: ['ItemUpdate'],
      summary: 'Gets metadata editor info for an item.',
      successDescription: 'Item metadata editor returned.',
    })
    .input(type({ itemId: type('string.uuid') }))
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
      type({
        itemId: type('string.uuid'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
    .output(type(BaseItemDtoSchema).array()),
  getItemsItemIdCollections: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Collections',
      tags: ['Library'],
      summary: 'Gets the collections that include the specified item.',
      successDescription: 'Collections returned.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
    .input(type({ itemId: type('string.uuid') })),
  getItemsItemIdFile: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/File',
      tags: ['Library'],
      summary: 'Get the original file of an item.',
      successDescription: 'File stream returned.',
    })
    .input(type({ itemId: type('string.uuid') })),
  getItemsItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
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
      type({
        'userId?': type('string.uuid'),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        'libraryContentType?': CollectionTypeSchema,
        'isNewLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(MediaUpdateInfoDtoSchema.describe('Media Update Info Dto.')),
  getLibraryMediaFolders: oc
    .route({
      method: 'GET',
      path: '/Library/MediaFolders',
      tags: ['Library'],
      summary: 'Gets all user media folders.',
      successDescription: 'Media folders returned.',
    })
    .input(
      type({
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
    .input(type({ 'tmdbId?': type('string'), 'imdbId?': type('string') })),
  postLibraryMoviesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Movies/Updated',
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(type({ 'tmdbId?': type('string'), 'imdbId?': type('string') })),
  getLibraryPhysicalPaths: oc
    .route({
      method: 'GET',
      path: '/Library/PhysicalPaths',
      tags: ['Library'],
      summary: 'Gets a list of physical paths from virtual folders.',
      successDescription: 'Physical paths returned.',
    })
    .output(type('string[]')),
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
    .input(type({ 'tvdbId?': type('string') })),
  postLibrarySeriesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Series/Updated',
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(type({ 'tvdbId?': type('string') })),
  getMoviesItemIdSimilar: oc
    .route({
      method: 'GET',
      path: '/Movies/{itemId}/Similar',
      tags: ['Library'],
      summary: 'Gets similar items.',
      successDescription: 'Similar items returned.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
      type({
        itemId: type('string.uuid'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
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
    .output(type(VirtualFolderInfoSchema).array()),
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
      type({
        'name?': type('string').and(/^(?:\S(?:.*\S)?)$/),
        'collectionType?': CollectionTypeOptionsSchema,
        'paths?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'name?': type('string'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(UpdateLibraryOptionsDtoSchema.describe('Update library options dto.')),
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
      type({
        'name?': type('string'),
        'newName?': type('string'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(
      type({
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
      type({
        'name?': type('string'),
        'path?': type('string'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(UpdateMediaPathRequestDtoSchema.describe('Update library options dto.')),
  getLiveTvChannelMappingOptions: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ChannelMappingOptions',
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      successDescription: 'Channel mapping options returned.',
    })
    .input(type({ 'providerId?': type('string') }))
    .output(ChannelMappingOptionsDtoSchema),
  postLiveTvChannelMappings: oc
    .route({
      method: 'POST',
      path: '/LiveTv/ChannelMappings',
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      successDescription: 'Created channel mapping returned.',
    })
    .input(SetChannelMappingDtoSchema.describe('Set channel mapping dto.'))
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
      type({
        'type?': ChannelTypeSchema,
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isLiked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isDisliked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': SortOrderSchema,
        'enableFavoriteSorting?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'addCurrentProgram?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ channelId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
      type({
        'pw?': type('string'),
        'validateListings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'validateLogin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ 'id?': type('string') })),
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
      type({
        'id?': type('string'),
        'type?': type('string'),
        'location?': type('string'),
        'country?': type('string'),
      }),
    )
    .output(type(NameIdPairSchema).array()),
  getLiveTvListingProvidersSchedulesDirectCountries: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ListingProviders/SchedulesDirect/Countries',
      tags: ['LiveTv'],
      summary: 'Gets available countries.',
      successDescription: 'Available countries returned.',
    })
    .output(type('File')),
  getLiveTvLiveRecordingsRecordingIdStream: oc
    .route({
      method: 'GET',
      path: '/LiveTv/LiveRecordings/{recordingId}/stream',
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording stream.',
      successDescription: 'Recording stream returned.',
    })
    .input(type({ recordingId: type('string') })),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: oc
    .route({
      method: 'GET',
      path: '/LiveTv/LiveStreamFiles/{streamId}/stream.{container}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      successDescription: 'Stream returned.',
    })
    .input(
      type({
        streamId: type('string'),
        container: type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
      }),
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
      type({
        'channelIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'minStartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hasAired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isAiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxStartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'genres?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'genreIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'seriesTimerId?': type('string'),
        'librarySeriesId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(GetProgramsDtoSchema.describe('Get programs dto.'))
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvProgramsProgramId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Programs/{programId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      successDescription: 'Program returned.',
    })
    .input(type({ programId: type('string'), 'userId?': type('string.uuid') }))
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
      type({
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'isAiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasAired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'genreIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        'channelId?': type('string'),
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': RecordingStatusSchema,
        'isInProgress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'seriesTimerId?': type('string'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isLibraryItem?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ recordingId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
    .input(type({ recordingId: type('string.uuid') })),
  getLiveTvRecordingsFolders: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/Folders',
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      successDescription: 'Recording folders returned.',
    })
    .input(type({ 'userId?': type('string.uuid') }))
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvSeriesTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers',
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      successDescription: 'Timers returned.',
    })
    .input(type({ 'sortBy?': type('string'), 'sortOrder?': SortOrderSchema }))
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
    .input(SeriesTimerInfoDtoSchema.describe('Class SeriesTimerInfoDto.')),
  getLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      successDescription: 'Series timer returned.',
    })
    .input(type({ timerId: type('string') }))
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
    .input(type({ timerId: type('string') })),
  deleteLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      successStatus: 204,
      successDescription: 'Timer cancelled.',
    })
    .input(type({ timerId: type('string') })),
  getLiveTvTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers',
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
    })
    .input(
      type({
        'channelId?': type('string'),
        'seriesTimerId?': type('string'),
        'isActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isScheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ timerId: type('string') }))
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
    .input(type({ timerId: type('string') })),
  deleteLiveTvTimersTimerId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/Timers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      successStatus: 204,
      successDescription: 'Timer deleted.',
    })
    .input(type({ timerId: type('string') })),
  getLiveTvTimersDefaults: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers/Defaults',
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      successDescription: 'Default values returned.',
    })
    .input(type({ 'programId?': type('string') }))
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
    .input(type({ 'id?': type('string') })),
  getLiveTvTunerHostsTypes: oc
    .route({
      method: 'GET',
      path: '/LiveTv/TunerHosts/Types',
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      successDescription: 'Tuner host types returned.',
    })
    .output(type(NameIdPairSchema).array()),
  postLiveTvTunersTunerIdReset: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Tuners/{tunerId}/Reset',
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      successStatus: 204,
      successDescription: 'Tuner reset.',
    })
    .input(type({ tunerId: type('string') })),
  getLiveTvTunersDiscover: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Tuners/Discover',
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      successDescription: 'Tuners returned.',
    })
    .input(
      type({
        'newDevicesOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TunerHostInfoSchema).array()),
  getLiveTvTunersDiscvover: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Tuners/Discvover',
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      successDescription: 'Tuners returned.',
    })
    .input(
      type({
        'newDevicesOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TunerHostInfoSchema).array()),
  getLocalizationCountries: oc
    .route({
      method: 'GET',
      path: '/Localization/Countries',
      tags: ['Localization'],
      summary: 'Gets known countries.',
      successDescription: 'Known countries returned.',
    })
    .output(type(CountryInfoSchema).array()),
  getLocalizationCultures: oc
    .route({
      method: 'GET',
      path: '/Localization/Cultures',
      tags: ['Localization'],
      summary: 'Gets known cultures.',
      successDescription: 'Known cultures returned.',
    })
    .output(type(CultureDtoSchema).array()),
  getLocalizationOptions: oc
    .route({
      method: 'GET',
      path: '/Localization/Options',
      tags: ['Localization'],
      summary: 'Gets localization options.',
      successDescription: 'Localization options returned.',
    })
    .output(type(LocalizationOptionSchema).array()),
  getLocalizationParentalRatings: oc
    .route({
      method: 'GET',
      path: '/Localization/ParentalRatings',
      tags: ['Localization'],
      summary: 'Gets known parental ratings.',
      successDescription: 'Known parental ratings returned.',
    })
    .output(type(ParentalRatingSchema).array()),
  getAudioItemIdLyrics: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/Lyrics',
      tags: ['Lyric'],
      summary: "Gets an item's lyrics.",
      successDescription: 'Lyrics returned.',
    })
    .input(type({ itemId: type('string.uuid') }))
    .output(LyricDtoSchema),
  postAudioItemIdLyrics: oc
    .route({
      method: 'POST',
      path: '/Audio/{itemId}/Lyrics',
      tags: ['Lyric'],
      summary: 'Upload an external lyric file.',
      successDescription: 'Lyrics uploaded.',
    })
    .input(type({ itemId: type('string.uuid'), fileName: type('string') }))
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
    .input(type({ itemId: type('string.uuid') })),
  getAudioItemIdRemoteSearchLyrics: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/RemoteSearch/Lyrics',
      tags: ['Lyric'],
      summary: 'Search remote lyrics.',
      successDescription: 'Lyrics retrieved.',
    })
    .input(type({ itemId: type('string.uuid') }))
    .output(type(RemoteLyricInfoDtoSchema).array()),
  postAudioItemIdRemoteSearchLyricsLyricId: oc
    .route({
      method: 'POST',
      path: '/Audio/{itemId}/RemoteSearch/Lyrics/{lyricId}',
      tags: ['Lyric'],
      summary: 'Downloads a remote lyric.',
      successDescription: 'Lyric downloaded.',
    })
    .input(type({ itemId: type('string.uuid'), lyricId: type('string') }))
    .output(LyricDtoSchema),
  getProvidersLyricsLyricId: oc
    .route({
      method: 'GET',
      path: '/Providers/Lyrics/{lyricId}',
      tags: ['Lyric'],
      summary: 'Gets the remote lyrics.',
      successDescription: 'File returned.',
    })
    .input(type({ lyricId: type('string') }))
    .output(LyricDtoSchema),
  getItemsItemIdPlaybackInfo: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/PlaybackInfo',
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      successDescription: 'Playback info returned.',
    })
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'maxStreamingBitrate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string'),
        'liveStreamId?': type('string'),
        'autoOpenLiveStream?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableDirectPlay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableDirectStream?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableTranscoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowVideoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowAudioStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ liveStreamId: type('string') })),
  postLiveStreamsOpen: oc
    .route({
      method: 'POST',
      path: '/LiveStreams/Open',
      tags: ['MediaInfo'],
      summary: 'Opens a media source.',
      successDescription: 'Media source opened.',
    })
    .input(
      type({
        'openToken?': type('string'),
        'userId?': type('string.uuid'),
        'playSessionId?': type('string'),
        'maxStreamingBitrate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'itemId?': type('string.uuid'),
        'enableDirectPlay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableDirectStream?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'alwaysBurnInSubtitleWhenTranscoding?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000000',
          ),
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
      type({
        itemId: type('string.uuid'),
        'includeSegmentTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaSegmentTypeSchema).array(),
        ),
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
      type({
        'userId?': type('string.uuid'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'categoryLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'itemLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(RecommendationDtoSchema).array()),
  getMusicGenresGenreName: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{genreName}',
      tags: ['MusicGenre'],
      summary: 'Gets a music genre, by name.',
      deprecated: true,
    })
    .input(type({ genreName: type('string'), 'userId?': type('string.uuid') }))
    .output(BaseItemDtoSchema),
  getPackages: oc
    .route({
      method: 'GET',
      path: '/Packages',
      tags: ['Plugin'],
      summary: 'Gets available packages.',
      successDescription: 'Available packages returned.',
    })
    .output(type(PackageInfoSchema).array()),
  getPackagesName: oc
    .route({
      method: 'GET',
      path: '/Packages/{name}',
      tags: ['Plugin'],
      summary: 'Gets a package by name or assembly GUID.',
      successDescription: 'Package retrieved.',
    })
    .input(type({ name: type('string'), 'assemblyGuid?': type('string.uuid') }))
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
      type({
        name: type('string'),
        'assemblyGuid?': type('string.uuid'),
        'version?': type('string'),
        'repositoryUrl?': type('string'),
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
    .input(type({ packageId: type('string.uuid') })),
  getRepositories: oc
    .route({
      method: 'GET',
      path: '/Repositories',
      tags: ['Plugin'],
      summary: 'Gets all package repositories.',
      successDescription: 'Package repositories returned.',
    })
    .output(type(RepositoryInfoSchema).array()),
  postRepositories: oc
    .route({
      method: 'POST',
      path: '/Repositories',
      tags: ['Plugin'],
      summary: 'Sets the enabled and existing package repositories.',
      successStatus: 204,
      successDescription: 'Package repositories saved.',
    })
    .input(type(RepositoryInfoSchema).array()),
  getPersons: oc
    .route({
      method: 'GET',
      path: '/Persons',
      tags: ['Person'],
      summary: 'Gets all persons.',
      successDescription: 'Persons returned.',
    })
    .input(
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'searchTerm?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'nameStartsWithOrGreater?': type('string'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'excludePersonTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'personTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'parentId?': type('string.uuid'),
        'appearsInItemId?': type('string.uuid'),
        'userId?': type('string.uuid'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ name: type('string'), 'userId?': type('string.uuid') }))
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
      type({
        'name?': type('string'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': type('string.uuid'),
        'mediaType?': MediaTypeSchema,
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
    .input(type({ playlistId: type('string.uuid') }))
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
    .input(type({ playlistId: type('string.uuid') })),
  getPlaylistsPlaylistIdItems: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlist'],
      summary: 'Gets the original items of a playlist.',
      successDescription: 'Original playlist returned.',
    })
    .input(
      type({
        playlistId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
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
      type({
        playlistId: type('string.uuid'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'position?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': type('string.uuid'),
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
      type({
        playlistId: type('string'),
        'entryIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        playlistId: type('string'),
        itemId: type('string'),
        newIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ playlistId: type('string.uuid') }))
    .output(type(PlaylistUserPermissionsSchema).array()),
  getPlaylistsPlaylistIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}/Users/{userId}',
      tags: ['Playlist'],
      summary: 'Get a playlist user.',
      successDescription: 'User permission found.',
    })
    .input(type({ playlistId: type('string.uuid'), userId: type('string.uuid') }))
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
    .input(type({ playlistId: type('string.uuid'), userId: type('string.uuid') })),
  deletePlaylistsPlaylistIdUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/Playlists/{playlistId}/Users/{userId}',
      tags: ['Playlist'],
      summary: "Remove a user from a playlist's users.",
      successStatus: 204,
      successDescription: 'User permissions removed from playlist.',
    })
    .input(type({ playlistId: type('string.uuid'), userId: type('string.uuid') })),
  postSessionsPlaying: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing',
      tags: ['Session'],
      summary: 'Reports playback has started within a session.',
      successStatus: 204,
      successDescription: 'Playback start recorded.',
    })
    .input(PlaybackStartInfoSchema.describe('Class PlaybackStartInfo.')),
  postSessionsPlayingPing: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Ping',
      tags: ['Session'],
      summary: 'Pings a playback session.',
      successStatus: 204,
      successDescription: 'Playback session pinged.',
    })
    .input(type({ playSessionId: type('string') })),
  postSessionsPlayingProgress: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Progress',
      tags: ['Session'],
      summary: 'Reports playback progress within a session.',
      successStatus: 204,
      successDescription: 'Playback progress recorded.',
    })
    .input(PlaybackProgressInfoSchema.describe('Class PlaybackProgressInfo.')),
  postSessionsPlayingStopped: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Stopped',
      tags: ['Session'],
      summary: 'Reports playback has stopped within a session.',
      successStatus: 204,
      successDescription: 'Playback stop recorded.',
    })
    .input(PlaybackStopInfoSchema.describe('Class PlaybackStopInfo.')),
  postUserPlayedItemsItemId: oc
    .route({
      method: 'POST',
      path: '/UserPlayedItems/{itemId}',
      tags: ['UserData'],
      summary: 'Marks an item as played for user.',
      successDescription: 'Item marked as played.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'datePlayed?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
    .output(UserItemDataDtoSchema),
  getPlugins: oc
    .route({
      method: 'GET',
      path: '/Plugins',
      tags: ['Plugin'],
      summary: 'Gets a list of currently installed plugins.',
      successDescription: 'Installed plugins returned.',
    })
    .output(type(PluginInfoSchema).array()),
  deletePluginsPluginId: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}',
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin.',
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(type({ pluginId: type('string.uuid') })),
  deletePluginsPluginIdVersion: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}/{version}',
      tags: ['Plugin'],
      summary: 'Uninstalls a plugin by version.',
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(type({ pluginId: type('string.uuid'), version: type('string') })),
  postPluginsPluginIdVersionDisable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Disable',
      tags: ['Plugin'],
      summary: 'Disable a plugin.',
      successStatus: 204,
      successDescription: 'Plugin disabled.',
    })
    .input(type({ pluginId: type('string.uuid'), version: type('string') })),
  postPluginsPluginIdVersionEnable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Enable',
      tags: ['Plugin'],
      summary: 'Enables a disabled plugin.',
      successStatus: 204,
      successDescription: 'Plugin enabled.',
    })
    .input(type({ pluginId: type('string.uuid'), version: type('string') })),
  getPluginsPluginIdVersionImage: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/{version}/Image',
      tags: ['Plugin'],
      summary: "Gets a plugin's image.",
      successDescription: 'Plugin image returned.',
    })
    .input(type({ pluginId: type('string.uuid'), version: type('string') })),
  getPluginsPluginIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/Configuration',
      tags: ['Plugin'],
      summary: 'Gets plugin configuration.',
      successDescription: 'Plugin configuration returned.',
    })
    .input(type({ pluginId: type('string.uuid') }))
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
    .input(type({ pluginId: type('string.uuid') })),
  postPluginsPluginIdManifest: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/Manifest',
      tags: ['Plugin'],
      summary: "Gets a plugin's manifest.",
      successStatus: 204,
      successDescription: 'Plugin manifest returned.',
    })
    .input(type({ pluginId: type('string.uuid') })),
  postQuickConnectAuthorize: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Authorize',
      tags: ['Authentication'],
      summary: 'Authorizes a pending quick connect request.',
      successDescription: 'Quick connect result authorized successfully.',
    })
    .input(type({ code: type('string'), 'userId?': type('string.uuid') }))
    .output(type('boolean')),
  getQuickConnectConnect: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Connect',
      tags: ['Authentication'],
      summary: 'Attempts to retrieve authentication information.',
      successDescription: 'Quick connect result returned.',
    })
    .input(type({ secret: type('string') }))
    .output(QuickConnectResultSchema),
  getQuickConnectEnabled: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Enabled',
      tags: ['Authentication'],
      summary: 'Gets the current quick connect state.',
      successDescription: 'Quick connect state returned.',
    })
    .output(type('boolean')),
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
      type({
        itemId: type('string.uuid'),
        'type?': ImageTypeSchema,
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'providerName?': type('string'),
        'includeAllLanguages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        itemId: type('string.uuid'),
        type: ImageTypeSchema.describe('Enum ImageType.'),
        'imageUrl?': type('string'),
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
    .input(type({ itemId: type('string.uuid') }))
    .output(type(ImageProviderInfoSchema).array()),
  getScheduledTasks: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks',
      tags: ['ScheduledTask'],
      summary: 'Get tasks.',
      successDescription: 'Scheduled tasks retrieved.',
    })
    .input(
      type({
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TaskInfoSchema).array()),
  getScheduledTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks/{taskId}',
      tags: ['ScheduledTask'],
      summary: 'Get task by id.',
      successDescription: 'Task retrieved.',
    })
    .input(type({ taskId: type('string') }))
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
    .input(type({ taskId: type('string') })),
  postScheduledTasksRunningTaskId: oc
    .route({
      method: 'POST',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTask'],
      summary: 'Start specified task.',
      successStatus: 204,
      successDescription: 'Task started.',
    })
    .input(type({ taskId: type('string') })),
  deleteScheduledTasksRunningTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTask'],
      summary: 'Stop specified task.',
      successStatus: 204,
      successDescription: 'Task stopped.',
    })
    .input(type({ taskId: type('string') })),
  getSearchHints: oc
    .route({
      method: 'GET',
      path: '/Search/Hints',
      tags: ['Search'],
      summary: 'Gets the search hint result.',
      successDescription: 'Search hint returned.',
    })
    .input(
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': type('string.uuid'),
        searchTerm: type('string'),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'parentId?': type('string.uuid'),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includePeople?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeMedia?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeGenres?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeStudios?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeArtists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .output(type(NameIdPairSchema).array()),
  getAuthProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/Providers',
      tags: ['Authentication'],
      summary: 'Get all auth providers.',
      successDescription: 'Auth providers retrieved.',
    })
    .output(type(NameIdPairSchema).array()),
  getSessions: oc
    .route({
      method: 'GET',
      path: '/Sessions',
      tags: ['Session'],
      summary: 'Gets a list of sessions.',
      successDescription: 'List of sessions returned.',
    })
    .input(
      type({
        'controllableByUserId?': type('string.uuid'),
        'deviceId?': type('string'),
        'activeWithinSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(SessionInfoDtoSchema).array()),
  postSessionsSessionIdCommand: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Command',
      tags: ['Session'],
      summary: 'Issues a full general command to a client.',
      successStatus: 204,
      successDescription: 'Full general command sent to session.',
    })
    .input(type({ sessionId: type('string') })),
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
      type({
        sessionId: type('string'),
        command: GeneralCommandTypeSchema.describe(
          'This exists simply to identify a set of known commands.',
        ),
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
    .input(type({ sessionId: type('string') })),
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
      type({
        sessionId: type('string'),
        playCommand: PlayCommandSchema.describe('Enum PlayCommand.'),
        itemIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'startPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'mediaSourceId?': type('string'),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        sessionId: type('string'),
        command: PlaystateCommandSchema.describe('Enum PlaystateCommand.'),
        'seekPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'controllingUserId?': type('string'),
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
      type({
        sessionId: type('string'),
        command: GeneralCommandTypeSchema.describe(
          'This exists simply to identify a set of known commands.',
        ),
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
    .input(type({ sessionId: type('string'), userId: type('string.uuid') })),
  deleteSessionsSessionIdUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/Sessions/{sessionId}/User/{userId}',
      tags: ['Session'],
      summary: 'Removes an additional user from a session.',
      successStatus: 204,
      successDescription: 'User removed from session.',
    })
    .input(type({ sessionId: type('string'), userId: type('string.uuid') })),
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
      type({
        sessionId: type('string'),
        itemType: BaseItemKindSchema.describe('The base item kind.'),
        itemId: type('string'),
        itemName: type('string'),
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
      type({
        'id?': type('string'),
        'playableMediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'supportedCommands?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(GeneralCommandTypeSchema).array(),
        ),
        'supportsMediaControl?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'supportsPersistentIdentifier?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ 'id?': type('string') })),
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
    .input(type({ 'sessionId?': type('string'), itemId: type('string') })),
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
    .input(StartupConfigurationDtoSchema.describe('The startup configuration DTO.')),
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
    .input(StartupRemoteAccessDtoSchema.describe('Startup remote access dto.')),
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
    .input(StartupUserDtoSchema.describe('The startup user DTO.')),
  getStudios: oc
    .route({
      method: 'GET',
      path: '/Studios',
      tags: ['Studio'],
      summary: 'Gets all studios from a given item, folder, or the entire library.',
      successDescription: 'Studios returned.',
    })
    .input(
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'searchTerm?': type('string'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'userId?': type('string.uuid'),
        'nameStartsWithOrGreater?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ name: type('string'), 'userId?': type('string.uuid') }))
    .output(BaseItemDtoSchema),
  getFallbackFontFonts: oc
    .route({
      method: 'GET',
      path: '/FallbackFont/Fonts',
      tags: ['Subtitle'],
      summary: 'Gets a list of available fallback font files.',
      successDescription: 'Information retrieved.',
    })
    .output(type(FontFileSchema).array()),
  getFallbackFontFontsName: oc
    .route({
      method: 'GET',
      path: '/FallbackFont/Fonts/{name}',
      tags: ['Subtitle'],
      summary: 'Gets a fallback font file.',
      successDescription: 'Fallback font file retrieved.',
    })
    .input(type({ name: type('string') })),
  getItemsItemIdRemoteSearchSubtitlesLanguage: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/RemoteSearch/Subtitles/{language}',
      tags: ['Subtitle'],
      summary: 'Search remote subtitles.',
      successDescription: 'Subtitles retrieved.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        language: type('string'),
        'isPerfectMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(RemoteSubtitleInfoSchema).array()),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/RemoteSearch/Subtitles/{subtitleId}',
      tags: ['Subtitle'],
      summary: 'Downloads a remote subtitle.',
      successStatus: 204,
      successDescription: 'Subtitle downloaded.',
    })
    .input(type({ itemId: type('string.uuid'), subtitleId: type('string') })),
  getProvidersSubtitlesSubtitlesSubtitleId: oc
    .route({
      method: 'GET',
      path: '/Providers/Subtitles/Subtitles/{subtitleId}',
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      successDescription: 'File returned.',
    })
    .input(type({ subtitleId: type('string') })),
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/subtitles.m3u8',
      tags: ['Subtitle'],
      summary: 'Gets an HLS subtitle playlist.',
      successDescription: 'Subtitle playlist retrieved.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        mediaSourceId: type('string'),
        segmentLength: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ itemId: type('string.uuid') })),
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
      type({
        itemId: type('string.uuid'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
        type({
          routeItemId: type('string.uuid'),
          routeMediaSourceId: type('string'),
          routeIndex: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          routeStartPositionTicks: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          routeFormat: type('string'),
          'itemId?': type('string.uuid'),
          'mediaSourceId?': type('string'),
          'index?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'startPositionTicks?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'format?': type('string'),
          'endPositionTicks?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'addVttTimeMap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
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
      type({
        routeItemId: type('string.uuid'),
        routeMediaSourceId: type('string'),
        routeIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        routeFormat: type('string'),
        'itemId?': type('string.uuid'),
        'mediaSourceId?': type('string'),
        'index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'format?': type('string'),
        'endPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addVttTimeMap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      type({
        'userId?': type('string.uuid'),
        'mediaType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ id: type('string.uuid') }))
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
    .input(BufferRequestDtoSchema.describe('Class BufferRequestDto.')),
  postSyncPlayJoin: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Join',
      tags: ['SyncPlay'],
      summary: 'Join an existing SyncPlay group.',
      successStatus: 204,
      successDescription: 'Group join successful.',
    })
    .input(JoinGroupRequestDtoSchema.describe('Class JoinGroupRequestDto.')),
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
    .output(type(GroupInfoDtoSchema).array()),
  postSyncPlayMovePlaylistItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/MovePlaylistItem',
      tags: ['SyncPlay'],
      summary: 'Request to move an item in the playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(MovePlaylistItemRequestDtoSchema.describe('Class MovePlaylistItemRequestDto.')),
  postSyncPlayNew: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/New',
      tags: ['SyncPlay'],
      summary: 'Create a new SyncPlay group.',
    })
    .input(NewGroupRequestDtoSchema.describe('Class NewGroupRequestDto.'))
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
    .input(NextItemRequestDtoSchema.describe('Class NextItemRequestDto.')),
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
    .input(PingRequestDtoSchema.describe('Class PingRequestDto.')),
  postSyncPlayPreviousItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/PreviousItem',
      tags: ['SyncPlay'],
      summary: 'Request previous item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Previous item update sent to all group members.',
    })
    .input(PreviousItemRequestDtoSchema.describe('Class PreviousItemRequestDto.')),
  postSyncPlayQueue: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Queue',
      tags: ['SyncPlay'],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(QueueRequestDtoSchema.describe('Class QueueRequestDto.')),
  postSyncPlayReady: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Ready',
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      successStatus: 204,
      successDescription: 'Group state update sent to all group members.',
    })
    .input(ReadyRequestDtoSchema.describe('Class ReadyRequest.')),
  postSyncPlayRemoveFromPlaylist: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/RemoveFromPlaylist',
      tags: ['SyncPlay'],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(RemoveFromPlaylistRequestDtoSchema.describe('Class RemoveFromPlaylistRequestDto.')),
  postSyncPlaySeek: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Seek',
      tags: ['SyncPlay'],
      summary: 'Request seek in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Seek update sent to all group members.',
    })
    .input(SeekRequestDtoSchema.describe('Class SeekRequestDto.')),
  postSyncPlaySetIgnoreWait: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetIgnoreWait',
      tags: ['SyncPlay'],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      successStatus: 204,
      successDescription: 'Member state updated.',
    })
    .input(IgnoreWaitRequestDtoSchema.describe('Class IgnoreWaitRequestDto.')),
  postSyncPlaySetNewQueue: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetNewQueue',
      tags: ['SyncPlay'],
      summary: 'Request to set new playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(PlayRequestDtoSchema.describe('Class PlayRequestDto.')),
  postSyncPlaySetPlaylistItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetPlaylistItem',
      tags: ['SyncPlay'],
      summary: 'Request to change playlist item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(SetPlaylistItemRequestDtoSchema.describe('Class SetPlaylistItemRequestDto.')),
  postSyncPlaySetRepeatMode: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetRepeatMode',
      tags: ['SyncPlay'],
      summary: 'Request to set repeat mode in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Play queue update sent to all group members.',
    })
    .input(SetRepeatModeRequestDtoSchema.describe('Class SetRepeatModeRequestDto.')),
  postSyncPlaySetShuffleMode: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetShuffleMode',
      tags: ['SyncPlay'],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Play queue update sent to all group members.',
    })
    .input(SetShuffleModeRequestDtoSchema.describe('Class SetShuffleModeRequestDto.')),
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
    .output(type(LogFileSchema).array()),
  getSystemLogsLog: oc
    .route({
      method: 'GET',
      path: '/System/Logs/Log',
      tags: ['System'],
      summary: 'Gets a log file.',
      successDescription: 'Log file retrieved.',
    })
    .input(type({ name: type('string') })),
  getSystemPing: oc
    .route({
      method: 'GET',
      path: '/System/Ping',
      tags: ['System'],
      summary: 'Pings the system.',
      successDescription: 'Information retrieved.',
    })
    .output(type('string')),
  postSystemPing: oc
    .route({
      method: 'POST',
      path: '/System/Ping',
      tags: ['System'],
      summary: 'Pings the system.',
      successDescription: 'Information retrieved.',
    })
    .output(type('string')),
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
      type({
        'userId?': type('string.uuid'),
        'maxOfficialRating?': type('string'),
        'hasThemeSong?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasThemeVideo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasSubtitles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasSpecialFeature?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasTrailer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adjacentTo?': type('string.uuid'),
        'parentIndexNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'hasParentalRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isHd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is4K?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'locationTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocationTypeSchema).array(),
        ),
        'excludeLocationTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocationTypeSchema).array(),
        ),
        'isMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isUnaired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'minCommunityRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCriticRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minPremiereDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDateLastSaved?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDateLastSavedForUser?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxPremiereDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hasOverview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasImdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasTmdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasTvdbId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isNews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isKids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeItemIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'searchTerm?': type('string'),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFilterSchema).array(),
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'imageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'isPlayed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'genres?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'officialRatings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'years?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'person?': type('string'),
        'personIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'personTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'studios?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'artists?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludeArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'artistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'albumArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'contributingArtistIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'albums?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'albumIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'videoTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(VideoTypeSchema).array(),
        ),
        'minOfficialRating?': type('string'),
        'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isPlaceHolder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hasOfficialRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'collapseBoxSetItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'minWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'is3D?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'seriesStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SeriesStatusSchema).array(),
        ),
        'nameStartsWithOrGreater?': type('string'),
        'nameStartsWith?': type('string'),
        'nameLessThan?': type('string'),
        'studioIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'genreIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'audioLanguages?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subtitleLanguages?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        itemId: type('string.uuid'),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string.uuid'),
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
      type({
        itemId: type('string.uuid'),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string.uuid'),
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
      type({
        seriesId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'season?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'seasonId?': type('string.uuid'),
        'isMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adjacentTo?': type('string.uuid'),
        'startItemId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': ItemSortBySchema,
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
      type({
        seriesId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'isSpecialSeason?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adjacentTo?': type('string.uuid'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'seriesId?': type('string.uuid'),
        'parentId?': type('string.uuid'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nextUpDateCutoff?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableResumable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableRewatching?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'userId?': type('string.uuid'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'parentId?': type('string.uuid'),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        itemId: type('string.uuid'),
        'container?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'mediaSourceId?': type('string'),
        'deviceId?': type('string'),
        'userId?': type('string.uuid'),
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'transcodingAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxStreamingBitrate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'transcodingContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodingProtocol?': MediaStreamProtocolSchema,
        'maxAudioSampleRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableRemoteMedia?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableAudioVbrEncoding?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableRedirection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(UserDtoSchema).array()),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/Users',
      tags: ['User'],
      summary: 'Updates a user.',
      successStatus: 204,
      successDescription: 'User updated.',
    })
    .input(type({ 'userId?': type('string.uuid') })),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Gets a user by Id.',
      successDescription: 'User returned.',
    })
    .input(type({ userId: type('string.uuid') }))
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
    .input(type({ userId: type('string.uuid') })),
  postUsersUserIdPolicy: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Policy',
      tags: ['User'],
      summary: 'Updates a user policy.',
      successStatus: 204,
      successDescription: 'User policy updated.',
    })
    .input(type({ userId: type('string.uuid') })),
  postUsersAuthenticateByName: oc
    .route({
      method: 'POST',
      path: '/Users/AuthenticateByName',
      tags: ['Authentication'],
      summary: 'Authenticates a user by name.',
      successDescription: 'User authenticated.',
    })
    .input(AuthenticateUserByNameSchema.describe('The authenticate user by name request body.'))
    .output(AuthenticationResultSchema),
  postUsersAuthenticateWithQuickConnect: oc
    .route({
      method: 'POST',
      path: '/Users/AuthenticateWithQuickConnect',
      tags: ['Authentication'],
      summary: 'Authenticates a user with quick connect.',
      successDescription: 'User authenticated.',
    })
    .input(QuickConnectDtoSchema.describe('The quick connect request body.'))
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
    .input(type({ 'userId?': type('string.uuid') })),
  postUsersForgotPassword: oc
    .route({
      method: 'POST',
      path: '/Users/ForgotPassword',
      tags: ['Authentication'],
      summary: 'Initiates the forgot password process for a local user.',
      successDescription: 'Password reset process started.',
    })
    .input(ForgotPasswordDtoSchema.describe('Forgot Password request body DTO.'))
    .output(ForgotPasswordResultSchema),
  postUsersForgotPasswordPin: oc
    .route({
      method: 'POST',
      path: '/Users/ForgotPassword/Pin',
      tags: ['Authentication'],
      summary: 'Redeems a forgot password pin.',
      successDescription: 'Pin reset process started.',
    })
    .input(ForgotPasswordPinDtoSchema.describe('Forgot Password Pin enter request body DTO.'))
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
    .input(CreateUserByNameSchema.describe('The create user by name request body.'))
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
    .input(type({ 'userId?': type('string.uuid') })),
  getUsersPublic: oc
    .route({
      method: 'GET',
      path: '/Users/Public',
      tags: ['User'],
      summary: 'Gets a list of publicly visible users for display on a login screen.',
      successDescription: 'Public users returned.',
    })
    .output(type(UserDtoSchema).array()),
  getItemsItemIdIntros: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Intros',
      tags: ['Library'],
      summary: 'Gets intros to play before the main media item plays.',
      successDescription: 'Intros returned.',
    })
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
    .output(type(BaseItemDtoSchema).array()),
  getItemsItemIdSpecialFeatures: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/SpecialFeatures',
      tags: ['Library'],
      summary: 'Gets special features for an item.',
      successDescription: 'Special features returned.',
    })
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
    .output(type(BaseItemDtoSchema).array()),
  getItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Items/Latest',
      tags: ['Library'],
      summary: 'Gets latest media.',
      successDescription: 'Latest media returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid'),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'isPlayed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'groupItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(BaseItemDtoSchema).array()),
  getItemsRoot: oc
    .route({
      method: 'GET',
      path: '/Items/Root',
      tags: ['Library'],
      summary: "Gets the root folder from a user's library.",
      successDescription: 'Root folder returned.',
    })
    .input(type({ 'userId?': type('string.uuid') }))
    .output(BaseItemDtoSchema),
  postUserFavoriteItemsItemId: oc
    .route({
      method: 'POST',
      path: '/UserFavoriteItems/{itemId}',
      tags: ['UserData'],
      summary: 'Marks an item as a favorite.',
      successDescription: 'Item marked as favorite.',
    })
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
    .output(UserItemDataDtoSchema),
  deleteUserFavoriteItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/UserFavoriteItems/{itemId}',
      tags: ['UserData'],
      summary: 'Unmarks item as a favorite.',
      successDescription: 'Item unmarked as favorite.',
    })
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
      type({
        itemId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'likes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
      type({
        'userId?': type('string.uuid'),
        'includeExternalContent?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'presetViews?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CollectionTypeSchema).array(),
        ),
        'includeHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ 'userId?': type('string.uuid') }))
    .output(type(SpecialViewOptionDtoSchema).array()),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: oc
    .route({
      method: 'GET',
      path: '/Videos/{videoId}/{mediaSourceId}/Attachments/{index}',
      tags: ['Video'],
      summary: 'Get video attachment.',
      successDescription: 'Attachment retrieved.',
    })
    .input(
      type({
        videoId: type('string.uuid'),
        mediaSourceId: type('string'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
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
    .input(type({ itemId: type('string.uuid') })),
  getVideosItemIdStream: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/stream',
      tags: ['Video'],
      summary: 'Gets a video stream.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid'),
        'container?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'params?': type('string'),
        'tag?': type('string'),
        'deviceProfileId?': type('string'),
        'playSessionId?': type('string'),
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minSegments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string'),
        'deviceId?': type('string'),
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowVideoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowAudioStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'audioSampleRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'profile?': type('string'),
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'maxFramerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxVideoBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'requireAvc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deInterlace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requireNonAnamorphic?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'transcodingMaxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cpuCoreLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'liveStreamId?': type('string'),
        'enableMpegtsM2TsMode?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': type('string'),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : data
          },
          type({ '[string]': 'string | null' }),
        ),
        'enableAudioVbrEncoding?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        itemId: type('string.uuid'),
        container: type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'static?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'params?': type('string'),
        'tag?': type('string'),
        'deviceProfileId?': type('string'),
        'playSessionId?': type('string'),
        'segmentContainer?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'segmentLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minSegments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mediaSourceId?': type('string'),
        'deviceId?': type('string'),
        'audioCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'enableAutoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowVideoStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allowAudioStreamCopy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'audioSampleRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'audioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'profile?': type('string'),
        'level?': type('string').and(/-?[0-9]+(?:\.[0-9]+)?/),
        'framerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'maxFramerate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'startTimeTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoBitRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxVideoBitDepth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'requireAvc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deInterlace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requireNonAnamorphic?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'transcodingMaxAudioChannels?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cpuCoreLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'liveStreamId?': type('string'),
        'enableMpegtsM2TsMode?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'videoCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'subtitleCodec?': type('string').and(/^[a-zA-Z0-9\-\._,|]{0,40}$/),
        'transcodeReasons?': type('string'),
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'videoStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : data
          },
          type({ '[string]': 'string | null' }),
        ),
        'enableAudioVbrEncoding?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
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
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortOrder?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SortOrderSchema).array(),
        ),
        'parentId?': type('string.uuid'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemSortBySchema).array(),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
        'userId?': type('string.uuid'),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': type('string.uuid'),
      }),
    )
    .output(BaseItemDtoSchema),
}
