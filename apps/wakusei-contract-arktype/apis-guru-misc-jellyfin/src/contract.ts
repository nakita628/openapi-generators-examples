import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccessScheduleSchema,
  ActivityLogEntryQueryResultSchema,
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  AuthenticateUserByNameSchema,
  AuthenticationInfoQueryResultSchema,
  AuthenticationResultSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemPersonSchema,
  BasePluginConfigurationSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  BrandingOptionsSchema,
  BufferRequestDtoSchema,
  ChannelFeaturesSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  CodecProfileSchema,
  CollectionCreationResultSchema,
  ConfigurationPageInfoSchema,
  ConfigurationPageTypeSchema,
  ContainerProfileSchema,
  CountryInfoSchema,
  CreateUserByNameSchema,
  CultureDtoSchema,
  DayOfWeekSchema,
  DayPatternSchema,
  DefaultDirectoryBrowserInfoDtoSchema,
  DeviceIdentificationSchema,
  DeviceInfoQueryResultSchema,
  DeviceInfoSchema,
  DeviceOptionsSchema,
  DeviceProfileInfoSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  DisplayPreferencesDtoSchema,
  EncodingContextSchema,
  EndPointInfoSchema,
  ExternalIdInfoSchema,
  ExternalUrlSchema,
  FileSystemEntryInfoSchema,
  FontFileSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordResultSchema,
  GeneralCommandTypeSchema,
  GetProgramsDtoSchema,
  GroupInfoDtoSchema,
  GuideInfoSchema,
  IgnoreWaitRequestDtoSchema,
  ImageByNameInfoSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageOrientationSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  JoinGroupRequestDtoSchema,
  KeepUntilSchema,
  LibraryOptionsResultDtoSchema,
  LibraryOptionsSchema,
  ListingsProviderInfoSchema,
  LiveStreamResponseSchema,
  LiveTvInfoSchema,
  LocalizationOptionSchema,
  LocationTypeSchema,
  LogFileSchema,
  MediaEncoderPathDtoSchema,
  MediaPathInfoSchema,
  MediaProtocolSchema,
  MediaSourceInfoSchema,
  MediaStreamSchema,
  MediaUpdateInfoDtoSchema,
  MediaUrlSchema,
  MetadataEditorInfoSchema,
  MetadataFieldSchema,
  MetadataOptionsSchema,
  MetadataRefreshModeSchema,
  MovePlaylistItemRequestDtoSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  NameGuidPairSchema,
  NameIdPairSchema,
  NameValuePairSchema,
  NewGroupRequestDtoSchema,
  NextItemRequestDtoSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
  PackageInfoSchema,
  ParentalRatingSchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PinRedeemResultSchema,
  PingRequestDtoSchema,
  PlayAccessSchema,
  PlayCommandSchema,
  PlayMethodSchema,
  PlayRequestDtoSchema,
  PlaybackInfoResponseSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaylistCreationResultSchema,
  PlaystateCommandSchema,
  PluginInfoSchema,
  PluginSecurityInfoSchema,
  PreviousItemRequestDtoSchema,
  ProgramAudioSchema,
  PublicSystemInfoSchema,
  QueryFiltersLegacySchema,
  QueryFiltersSchema,
  QueueRequestDtoSchema,
  QuickConnectDtoSchema,
  QuickConnectResultSchema,
  QuickConnectStateSchema,
  ReadyRequestDtoSchema,
  RecommendationDtoSchema,
  RecordingStatusSchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  RemoveFromPlaylistRequestDtoSchema,
  RepeatModeSchema,
  RepositoryInfoSchema,
  ResponseProfileSchema,
  ScrollDirectionSchema,
  SearchHintResultSchema,
  SeekRequestDtoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SeriesTimerInfoDtoSchema,
  ServerConfigurationSchema,
  SessionInfoSchema,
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
  SubtitlePlaybackModeSchema,
  SubtitleProfileSchema,
  SyncPlayUserAccessTypeSchema,
  SystemInfoSchema,
  TaskInfoSchema,
  ThemeMediaResultSchema,
  TimerInfoDtoQueryResultSchema,
  TimerInfoDtoSchema,
  TrailerInfoRemoteSearchQuerySchema,
  TranscodingProfileSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
  UnratedItemSchema,
  UpdateLibraryOptionsDtoSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserItemDataDtoSchema,
  UserPolicySchema,
  UtcTimeResponseSchema,
  ValidatePathDtoSchema,
  VersionSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
  VirtualFolderInfoSchema,
  WakeOnLanInfoSchema,
  XmlAttributeSchema,
} from './components'

export const contract = {
  getAlbumsIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Albums/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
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
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Exclude artist ids.'),
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtists: oc
    .route({
      method: 'GET',
      path: '/Artists',
      tags: ['Artists'],
      summary: 'Gets all artists from a given item, folder, or the entire library.',
      successDescription: 'Artists returned.',
    })
    .input(
      type({
        'minCommunityRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum community rating.'),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'searchTerm?': type('string | null').describe('Optional. Search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'genres?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            ),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            ),
        ),
        'officialRatings?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            ),
        ),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            ),
        ),
        'years?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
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
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
            ),
        ),
        'personTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'studios?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            ),
        ),
        'studioIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            ),
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtistsAlbumArtists: oc
    .route({
      method: 'GET',
      path: '/Artists/AlbumArtists',
      tags: ['Artists'],
      summary: 'Gets all album artists from a given item, folder, or the entire library.',
      successDescription: 'Album artists returned.',
    })
    .input(
      type({
        'minCommunityRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum community rating.'),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'searchTerm?': type('string | null').describe('Optional. Search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'genres?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            ),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            ),
        ),
        'officialRatings?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            ),
        ),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            ),
        ),
        'years?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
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
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
            ),
        ),
        'personTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'studios?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            ),
        ),
        'studioIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            ),
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtistsIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Artists/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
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
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Exclude artist ids.'),
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getArtistsName: oc
    .route({
      method: 'GET',
      path: '/Artists/{name}',
      tags: ['Artists'],
      summary: 'Gets an artist by name.',
      successDescription: 'Artist returned.',
    })
    .input(
      type({
        name: type('string').describe('Studio name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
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
        name: type('string').describe('Artist name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
  getAudioItemIdHlsSegmentIdStreamAac: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/hls/{segmentId}/stream.aac',
      tags: ['HlsSegment'],
      summary: 'Gets the specified audio segment for an audio item.',
      successDescription: 'Hls audio segment returned.',
    })
    .input(
      type({
        itemId: type('string').describe('The item id.'),
        segmentId: type('string').describe('The segment id.'),
      }),
    ),
  getAudioItemIdHlsSegmentIdStreamMp3: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/hls/{segmentId}/stream.mp3',
      tags: ['HlsSegment'],
      summary: 'Gets the specified audio segment for an audio item.',
      successDescription: 'Hls audio segment returned.',
    })
    .input(
      type({
        itemId: type('string').describe('The item id.'),
        segmentId: type('string').describe('The segment id.'),
      }),
    ),
  getAudioItemIdHls1PlaylistIdSegmentIdContainer: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/hls1/{playlistId}/{segmentId}.{container}',
      tags: ['DynamicHls'],
      summary: 'Gets a video stream using HTTP live streaming.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        playlistId: type('string').describe('The playlist id.'),
        segmentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The segment id.'),
        container: type('string').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum streaming bitrate.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getAudioItemIdMainM3u8: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/main.m3u8',
      tags: ['DynamicHls'],
      summary: 'Gets an audio stream using HTTP live streaming.',
      successDescription: 'Audio stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum streaming bitrate.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getAudioItemIdMasterM3u8: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/master.m3u8',
      tags: ['DynamicHls'],
      summary: 'Gets an audio hls playlist stream.',
      successDescription: 'Audio stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        mediaSourceId: type('string').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum streaming bitrate.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
        'enableAdaptiveBitrateStreaming?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable adaptive bitrate streaming.'),
      }),
    ),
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
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('string | null').describe('The audio container.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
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
        itemId: type('string.uuid').describe('The item id.'),
        container: type('string').describe('The audio container.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment lenght.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamporphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getAudioItemIdUniversal: oc
    .route({
      method: 'GET',
      path: '/Audio/{itemId}/universal',
      tags: ['UniversalAudio'],
      summary: 'Gets an audio stream.',
      successDescription: 'Audio stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional. The audio container.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'userId?': type('string.uuid | null').describe('Optional. The user id.'),
        'audioCodec?': type('string | null').describe('Optional. The audio codec to transcode to.'),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels.'),
        ),
        'transcodingAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The number of how many audio channels to transcode to.'),
        ),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum streaming bitrate.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'transcodingContainer?': type('string | null').describe(
          'Optional. The container to transcode to.',
        ),
        'transcodingProtocol?': type('string | null').describe(
          'Optional. The transcoding protocol.',
        ),
        'maxAudioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio sample rate.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'enableRemoteMedia?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable remote media.'),
        ),
        'breakOnNonKeyFrames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Whether to break on non key frames.'),
        'enableRedirection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to enable redirection. Defaults to true.'),
      }),
    ),
  getAuthKeys: oc
    .route({
      method: 'GET',
      path: '/Auth/Keys',
      tags: ['ApiKey'],
      summary: 'Get all keys.',
      successDescription: 'Api keys retrieved.',
    })
    .output(AuthenticationInfoQueryResultSchema),
  postAuthKeys: oc
    .route({
      method: 'POST',
      path: '/Auth/Keys',
      tags: ['ApiKey'],
      summary: 'Create a new api key.',
      successStatus: 204,
      successDescription: 'Api key created.',
    })
    .input(type({ app: type('string').describe('Name of the app using the authentication key.') })),
  deleteAuthKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/Auth/Keys/{key}',
      tags: ['ApiKey'],
      summary: 'Remove an api key.',
      successStatus: 204,
      successDescription: 'Api key deleted.',
    })
    .input(type({ key: type('string').describe('The access token to delete.') })),
  getAuthPasswordResetProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/PasswordResetProviders',
      tags: ['Session'],
      summary: 'Get all password reset providers.',
      successDescription: 'Password reset providers retrieved.',
    })
    .output(type(NameIdPairSchema).array()),
  getAuthProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/Providers',
      tags: ['Session'],
      summary: 'Get all auth providers.',
      successDescription: 'Auth providers retrieved.',
    })
    .output(type(NameIdPairSchema).array()),
  getBrandingConfiguration: oc
    .route({
      method: 'GET',
      path: '/Branding/Configuration',
      tags: ['Branding'],
      summary: 'Gets branding configuration.',
      successDescription: 'Branding configuration returned.',
    })
    .output(BrandingOptionsSchema),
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
      tags: ['Channels'],
      summary: 'Gets available channels.',
      successDescription: 'Channels returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'User Id to filter by. Use System.Guid.Empty to not filter by user.',
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'supportsLatestItems?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that support getting latest items.'),
        ),
        'supportsMediaDeletion?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that support media deletion.'),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that are favorite.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getChannelsFeatures: oc
    .route({
      method: 'GET',
      path: '/Channels/Features',
      tags: ['Channels'],
      summary: 'Get all channel features.',
      successDescription: 'All channel features returned.',
    })
    .output(type(ChannelFeaturesSchema).array()),
  getChannelsItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Channels/Items/Latest',
      tags: ['Channels'],
      summary: 'Gets latest channel items.',
      successDescription: 'Latest channel items returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe('Optional. User Id.'),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'channelIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe("Optional. Specify one or more channel id's, comma delimited."),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getChannelsChannelIdFeatures: oc
    .route({
      method: 'GET',
      path: '/Channels/{channelId}/Features',
      tags: ['Channels'],
      summary: 'Get channel features.',
      successDescription: 'Channel features returned.',
    })
    .input(type({ channelId: type('string.uuid').describe('Channel id.') }))
    .output(ChannelFeaturesSchema),
  getChannelsChannelIdItems: oc
    .route({
      method: 'GET',
      path: '/Channels/{channelId}/Items',
      tags: ['Channels'],
      summary: 'Get channel items.',
      successDescription: 'Channel items returned.',
    })
    .input(
      type({
        channelId: type('string.uuid').describe('Channel Id.'),
        'folderId?': type('string.uuid | null').describe('Optional. Folder Id.'),
        'userId?': type('string.uuid | null').describe('Optional. User Id.'),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'sortOrder?': type('string | null').describe(
          'Optional. Sort Order - Ascending,Descending.',
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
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
        'name?': type('string | null').describe('The name of the collection.'),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Item Ids to add to the collection.'),
        ),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Create the collection within a specific folder.',
        ),
        'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not to lock the new collection.'),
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
        collectionId: type('string.uuid').describe('The collection id.'),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item ids, comma delimited.'),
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
        collectionId: type('string.uuid').describe('The collection id.'),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item ids, comma delimited.'),
      }),
    ),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/Devices',
      tags: ['Devices'],
      summary: 'Get Devices.',
      successDescription: 'Devices retrieved.',
    })
    .input(
      type({
        'supportsSync?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Gets or sets a value indicating whether [supports synchronize].'),
        ),
        'userId?': type('string.uuid | null').describe('Gets or sets the user identifier.'),
      }),
    )
    .output(DeviceInfoQueryResultSchema),
  deleteDevices: oc
    .route({
      method: 'DELETE',
      path: '/Devices',
      tags: ['Devices'],
      summary: 'Deletes a device.',
      successStatus: 204,
      successDescription: 'Device deleted.',
    })
    .input(type({ id: type('string').describe('Device Id.') })),
  getDevicesInfo: oc
    .route({
      method: 'GET',
      path: '/Devices/Info',
      tags: ['Devices'],
      summary: 'Get info for a device.',
      successDescription: 'Device info retrieved.',
    })
    .input(type({ id: type('string').describe('Device Id.') }))
    .output(DeviceInfoSchema),
  getDevicesOptions: oc
    .route({
      method: 'GET',
      path: '/Devices/Options',
      tags: ['Devices'],
      summary: 'Get options for a device.',
      successDescription: 'Device options retrieved.',
    })
    .input(type({ id: type('string').describe('Device Id.') }))
    .output(DeviceOptionsSchema),
  postDevicesOptions: oc
    .route({
      method: 'POST',
      path: '/Devices/Options',
      tags: ['Devices'],
      summary: 'Update device options.',
      successStatus: 204,
      successDescription: 'Device options updated.',
    })
    .input(
      type({ id: type('string').describe('Device Id.'), 'CustomName?': type('string | null') }),
    ),
  getDisplayPreferencesDisplayPreferencesId: oc
    .route({
      method: 'GET',
      path: '/DisplayPreferences/{displayPreferencesId}',
      tags: ['DisplayPreferences'],
      summary: 'Get Display Preferences.',
      successDescription: 'Display preferences retrieved.',
    })
    .input(
      type({
        displayPreferencesId: type('string').describe('Display preferences id.'),
        userId: type('string.uuid').describe('User id.'),
        client: type('string').describe('Client.'),
      }),
    )
    .output(DisplayPreferencesDtoSchema),
  postDisplayPreferencesDisplayPreferencesId: oc
    .route({
      method: 'POST',
      path: '/DisplayPreferences/{displayPreferencesId}',
      tags: ['DisplayPreferences'],
      summary: 'Update Display Preferences.',
      successStatus: 204,
      successDescription: 'Display preferences updated.',
    })
    .input(
      type({
        displayPreferencesId: type('string').describe('Display preferences id.'),
        userId: type('string.uuid').describe('User Id.'),
        client: type('string').describe('Client.'),
        'Client?': type('string | null').describe('Gets or sets the client.'),
        'CustomPrefs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the custom prefs.'),
        'Id?': type('string | null').describe('Gets or sets the user id.'),
        'IndexBy?': type('string | null').describe('Gets or sets the index by.'),
        'PrimaryImageHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the height of the primary image.'),
        'PrimaryImageWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the width of the primary image.'),
        'RememberIndexing?': type('boolean').describe(
          'Gets or sets a value indicating whether [remember indexing].',
        ),
        'RememberSorting?': type('boolean').describe(
          'Gets or sets a value indicating whether [remember sorting].',
        ),
        'ScrollDirection?': ScrollDirectionSchema,
        'ShowBackdrop?': type('boolean').describe(
          'Gets or sets a value indicating whether to show backdrops on this item.',
        ),
        'ShowSidebar?': type('boolean').describe(
          'Gets or sets a value indicating whether [show sidebar].',
        ),
        'SortBy?': type('string | null').describe('Gets or sets the sort by.'),
        'SortOrder?': SortOrderSchema,
        'ViewType?': type('string | null').describe('Gets or sets the type of the view.'),
      }),
    ),
  getDlnaProfileInfos: oc
    .route({
      method: 'GET',
      path: '/Dlna/ProfileInfos',
      tags: ['Dlna'],
      summary: 'Get profile infos.',
      successDescription: 'Device profile infos returned.',
    })
    .output(type(DeviceProfileInfoSchema).array()),
  postDlnaProfiles: oc
    .route({
      method: 'POST',
      path: '/Dlna/Profiles',
      tags: ['Dlna'],
      summary: 'Creates a profile.',
      successStatus: 204,
      successDescription: 'Device profile created.',
    })
    .input(DeviceProfileSchema),
  getDlnaProfilesDefault: oc
    .route({
      method: 'GET',
      path: '/Dlna/Profiles/Default',
      tags: ['Dlna'],
      summary: 'Gets the default profile.',
      successDescription: 'Default device profile returned.',
    })
    .output(DeviceProfileSchema),
  getDlnaProfilesProfileId: oc
    .route({
      method: 'GET',
      path: '/Dlna/Profiles/{profileId}',
      tags: ['Dlna'],
      summary: 'Gets a single profile.',
      successDescription: 'Device profile returned.',
    })
    .input(type({ profileId: type('string').describe('Profile Id.') }))
    .output(DeviceProfileSchema),
  postDlnaProfilesProfileId: oc
    .route({
      method: 'POST',
      path: '/Dlna/Profiles/{profileId}',
      tags: ['Dlna'],
      summary: 'Updates a profile.',
      successStatus: 204,
      successDescription: 'Device profile updated.',
    })
    .input(
      type({
        profileId: type('string').describe('Profile id.'),
        'AlbumArtPn?': type('string | null').describe('Gets or sets the AlbumArtPn.'),
        'CodecProfiles?': type(type(CodecProfileSchema).array())
          .or('null')
          .describe('Gets or sets the CodecProfiles.'),
        'ContainerProfiles?': type(type(ContainerProfileSchema).array())
          .or('null')
          .describe('Gets or sets the ContainerProfiles.'),
        'DirectPlayProfiles?': type(type(DirectPlayProfileSchema).array())
          .or('null')
          .describe('Gets or sets the direct play profiles.'),
        'EnableAlbumArtInDidl?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
        ),
        'EnableMSMediaReceiverRegistrar?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
        ),
        'EnableSingleAlbumArtLimit?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
        ),
        'EnableSingleSubtitleLimit?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
        ),
        'FriendlyName?': type('string | null').describe('Gets or sets the FriendlyName.'),
        'Id?': type('string | null').describe('Gets or sets the Id.'),
        'Identification?': DeviceIdentificationSchema,
        'IgnoreTranscodeByteRangeRequests?': type('boolean').describe(
          'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
        ),
        'Manufacturer?': type('string | null').describe('Gets or sets the Manufacturer.'),
        'ManufacturerUrl?': type('string | null').describe('Gets or sets the ManufacturerUrl.'),
        'MaxAlbumArtHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the MaxAlbumArtHeight.'),
        'MaxAlbumArtWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the MaxAlbumArtWidth.'),
        'MaxIconHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxIconHeight.'),
        'MaxIconWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxIconWidth.'),
        'MaxStaticBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxStaticBitrate.'),
        'MaxStaticMusicBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxStaticMusicBitrate.'),
        'MaxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxStreamingBitrate.'),
        'ModelDescription?': type('string | null').describe('Gets or sets the ModelDescription.'),
        'ModelName?': type('string | null').describe('Gets or sets the ModelName.'),
        'ModelNumber?': type('string | null').describe('Gets or sets the ModelNumber.'),
        'ModelUrl?': type('string | null').describe('Gets or sets the ModelUrl.'),
        'MusicStreamingTranscodingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MusicStreamingTranscodingBitrate.'),
        'Name?': type('string | null').describe('Gets or sets the Name.'),
        'ProtocolInfo?': type('string | null').describe('Gets or sets the ProtocolInfo.'),
        'RequiresPlainFolders?': type('boolean').describe(
          'Gets or sets a value indicating whether RequiresPlainFolders.',
        ),
        'RequiresPlainVideoItems?': type('boolean').describe(
          'Gets or sets a value indicating whether RequiresPlainVideoItems.',
        ),
        'ResponseProfiles?': type(type(ResponseProfileSchema).array())
          .or('null')
          .describe('Gets or sets the ResponseProfiles.'),
        'SerialNumber?': type('string | null').describe('Gets or sets the SerialNumber.'),
        'SonyAggregationFlags?': type('string | null').describe(
          'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
        ),
        'SubtitleProfiles?': type(type(SubtitleProfileSchema).array())
          .or('null')
          .describe('Gets or sets the SubtitleProfiles.'),
        'SupportedMediaTypes?': type('string | null').describe(
          'Gets or sets the SupportedMediaTypes.',
        ),
        'TimelineOffsetSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the TimelineOffsetSeconds.'),
        'TranscodingProfiles?': type(type(TranscodingProfileSchema).array())
          .or('null')
          .describe('Gets or sets the transcoding profiles.'),
        'UserId?': type('string | null').describe('Gets or sets the UserId.'),
        'XmlRootAttributes?': type(type(XmlAttributeSchema).array())
          .or('null')
          .describe('Gets or sets the XmlRootAttributes.'),
      }),
    ),
  deleteDlnaProfilesProfileId: oc
    .route({
      method: 'DELETE',
      path: '/Dlna/Profiles/{profileId}',
      tags: ['Dlna'],
      summary: 'Deletes a profile.',
      successStatus: 204,
      successDescription: 'Device profile deleted.',
    })
    .input(type({ profileId: type('string').describe('Profile id.') })),
  getDlnaIconsFileName: oc
    .route({
      method: 'GET',
      path: '/Dlna/icons/{fileName}',
      tags: ['DlnaServer'],
      summary: 'Gets a server icon.',
      successDescription: 'Request processed.',
    })
    .input(type({ fileName: type('string').describe('The icon filename.') })),
  getDlnaServerIdConnectionManager: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ConnectionManager',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdConnectionManagerConnectionManager: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdConnectionManagerConnectionManagerXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  postDlnaServerIdConnectionManagerControl: oc
    .route({
      method: 'POST',
      path: '/Dlna/{serverId}/ConnectionManager/Control',
      tags: ['DlnaServer'],
      summary: 'Process a connection manager control request.',
      successDescription: 'Request processed.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdContentDirectory: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ContentDirectory',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      successDescription: 'Dlna content directory returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdContentDirectoryContentDirectory: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      successDescription: 'Dlna content directory returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdContentDirectoryContentDirectoryXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      successDescription: 'Dlna content directory returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  postDlnaServerIdContentDirectoryControl: oc
    .route({
      method: 'POST',
      path: '/Dlna/{serverId}/ContentDirectory/Control',
      tags: ['DlnaServer'],
      summary: 'Process a content directory control request.',
      successDescription: 'Request processed.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdMediaReceiverRegistrar: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  postDlnaServerIdMediaReceiverRegistrarControl: oc
    .route({
      method: 'POST',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar/Control',
      tags: ['DlnaServer'],
      summary: 'Process a media receiver registrar control request.',
      successDescription: 'Request processed.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdDescription: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/description',
      tags: ['DlnaServer'],
      summary: 'Get Description Xml.',
      successDescription: 'Description xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdDescriptionXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/description.xml',
      tags: ['DlnaServer'],
      summary: 'Get Description Xml.',
      successDescription: 'Description xml returned.',
    })
    .input(type({ serverId: type('string').describe('Server UUID.') })),
  getDlnaServerIdIconsFileName: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/icons/{fileName}',
      tags: ['DlnaServer'],
      summary: 'Gets a server icon.',
      successDescription: 'Request processed.',
    })
    .input(
      type({
        serverId: type('string').describe('Server UUID.'),
        fileName: type('string').describe('The icon filename.'),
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
        path: type('string').describe('The path.'),
        'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('An optional filter to include or exclude files from the results. true/false.'),
        'includeDirectories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'An optional filter to include or exclude folders from the results. true/false.',
          ),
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
  getEnvironmentNetworkShares: oc
    .route({
      method: 'GET',
      path: '/Environment/NetworkShares',
      tags: ['Environment'],
      summary: 'Gets network paths.',
      deprecated: true,
      successDescription: 'Empty array returned.',
    })
    .output(type(FileSystemEntryInfoSchema).array()),
  getEnvironmentParentPath: oc
    .route({
      method: 'GET',
      path: '/Environment/ParentPath',
      tags: ['Environment'],
      summary: 'Gets the parent path of a given path.',
      successDescription: 'Success',
    })
    .input(type({ path: type('string').describe('The path.') }))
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
    .input(ValidatePathDtoSchema),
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
    .input(type({ name: type('string').describe('The name of the fallback font file to get.') })),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/Genres',
      tags: ['Genres'],
      summary: 'Gets all genres from a given item, folder, or the entire library.',
      successDescription: 'Genres returned.',
    })
    .input(
      type({
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'searchTerm?': type('string | null').describe('The search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered in based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Include total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getGenresGenreName: oc
    .route({
      method: 'GET',
      path: '/Genres/{genreName}',
      tags: ['Genres'],
      summary: 'Gets a genre, by name.',
      successDescription: 'Genres returned.',
    })
    .input(
      type({
        genreName: type('string').describe('The genre name.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
      }),
    )
    .output(BaseItemDtoSchema),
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
        name: type('string').describe('Genre name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Image index.'),
        ),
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
        name: type('string').describe('Genre name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
  getGetUtcTime: oc
    .route({
      method: 'GET',
      path: '/GetUtcTime',
      tags: ['TimeSync'],
      summary: 'Gets the current UTC time.',
      successDescription: 'Time returned.',
    })
    .output(UtcTimeResponseSchema),
  getImagesGeneral: oc
    .route({
      method: 'GET',
      path: '/Images/General',
      tags: ['ImageByName'],
      summary: 'Get all general images.',
      successDescription: 'Retrieved list of images.',
    })
    .output(type(ImageByNameInfoSchema).array()),
  getImagesGeneralNameType: oc
    .route({
      method: 'GET',
      path: '/Images/General/{name}/{type}',
      tags: ['ImageByName'],
      summary: 'Get General Image.',
      successDescription: 'Image stream retrieved.',
    })
    .input(
      type({
        name: type('string').describe('The name of the image.'),
        type: type('string').describe('Image Type (primary, backdrop, logo, etc).'),
      }),
    ),
  getImagesMediaInfo: oc
    .route({
      method: 'GET',
      path: '/Images/MediaInfo',
      tags: ['ImageByName'],
      summary: 'Get all media info images.',
      successDescription: 'Image list retrieved.',
    })
    .output(type(ImageByNameInfoSchema).array()),
  getImagesMediaInfoThemeName: oc
    .route({
      method: 'GET',
      path: '/Images/MediaInfo/{theme}/{name}',
      tags: ['ImageByName'],
      summary: 'Get media info image.',
      successDescription: 'Image stream retrieved.',
    })
    .input(
      type({
        theme: type('string').describe('The theme to get the image from.'),
        name: type('string').describe('The name of the image.'),
      }),
    ),
  getImagesRatings: oc
    .route({
      method: 'GET',
      path: '/Images/Ratings',
      tags: ['ImageByName'],
      summary: 'Get all general images.',
      successDescription: 'Retrieved list of images.',
    })
    .output(type(ImageByNameInfoSchema).array()),
  getImagesRatingsThemeName: oc
    .route({
      method: 'GET',
      path: '/Images/Ratings/{theme}/{name}',
      tags: ['ImageByName'],
      summary: 'Get rating image.',
      successDescription: 'Image stream retrieved.',
    })
    .input(
      type({
        theme: type('string').describe('The theme to get the image from.'),
        name: type('string').describe('The name of the image.'),
      }),
    ),
  getImagesRemote: oc
    .route({
      method: 'GET',
      path: '/Images/Remote',
      tags: ['RemoteImage'],
      summary: 'Gets a remote image.',
      successDescription: 'Remote image returned.',
    })
    .input(type({ imageUrl: type('string.url').describe('The image url.') })),
  getItems: oc
    .route({
      method: 'GET',
      path: '/Items',
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      successDescription: 'Success',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe('The user id supplied as query parameter.'),
        'maxOfficialRating?': type('string | null').describe(
          'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'hasThemeSong?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with theme songs.'),
        ),
        'hasThemeVideo?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with theme videos.'),
        ),
        'hasSubtitles?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with subtitles.'),
        ),
        'hasSpecialFeature?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with special features.'),
        ),
        'hasTrailer?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with trailers.'),
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'parentIndexNumber?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional filter by parent index number.'),
        ),
        'hasParentalRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have or do not have a parental rating.'),
        ),
        'isHd?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are HD or not.'),
        ),
        'is4K?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are 4K or not.'),
        ),
        'locationTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(LocationTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
            ),
        ),
        'excludeLocationTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(LocationTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
            ),
        ),
        'isMissing?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are missing episodes or not.'),
        ),
        'isUnaired?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are unaired episodes or not.'),
        ),
        'minCommunityRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum community rating.'),
        ),
        'minCriticRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum critic rating.'),
        ),
        'minPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere date. Format = ISO.'),
        'minDateLastSaved?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date. Format = ISO.'),
        'minDateLastSavedForUser?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date for the current user. Format = ISO.'),
        'maxPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere date. Format = ISO.'),
        'hasOverview?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have an overview or not.'),
        ),
        'hasImdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have an imdb id or not.'),
        ),
        'hasTmdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have a tmdb id or not.'),
        ),
        'hasTvdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have a tvdb id or not.'),
        ),
        'excludeItemIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
            ),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'recursive?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            ),
        ),
        'searchTerm?': type('string | null').describe('Optional. Filter based on a search term.'),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            ),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            ),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'imageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            ),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'isPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are played, or not.'),
        ),
        'genres?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            ),
        ),
        'officialRatings?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            ),
        ),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            ),
        ),
        'years?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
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
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            ),
        ),
        'personTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'studios?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            ),
        ),
        'artists?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
            ),
        ),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
            ),
        ),
        'artistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            ),
        ),
        'albumArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            ),
        ),
        'contributingArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            ),
        ),
        'albums?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
            ),
        ),
        'albumIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
            ),
        ),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            ),
        ),
        'videoTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
            ),
        ),
        'minOfficialRating?': type('string | null').describe(
          'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'isLocked?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are locked.'),
        ),
        'isPlaceHolder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are placeholders.'),
        ),
        'hasOfficialRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have official ratings.'),
        ),
        'collapseBoxSetItems?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to hide items behind their boxsets.'),
        ),
        'minWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the minimum width of the item.'),
        ),
        'minHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the minimum height of the item.'),
        ),
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the maximum width of the item.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the maximum height of the item.'),
        ),
        'is3D?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are 3D, or not.'),
        ),
        'seriesStatus?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SeriesStatusSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional filter by Series Status. Allows multiple, comma delimited.'),
        ),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'studioIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            ),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            ),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Enable the total record count.'),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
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
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('The item ids.'),
        ),
      }),
    ),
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
        'userId?': type('string.uuid | null').describe(
          "Optional. Get counts from a specific user's library.",
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Get counts of favorite items.'),
        ),
      }),
    )
    .output(ItemCountsSchema),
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
        'userId?': type('string.uuid | null').describe('Optional. User id.'),
        'parentId?': type('string.uuid | null').describe('Optional. Parent id.'),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional. Filter by MediaType. Allows multiple, comma delimited.'),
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
        'userId?': type('string.uuid | null').describe('Optional. User id.'),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'isAiring?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Is item airing.'),
        ),
        'isMovie?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Is item movie.'),
        ),
        'isSports?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Is item sports.'),
        ),
        'isKids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Is item kids.'),
        ),
        'isNews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Is item news.'),
        ),
        'isSeries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Is item series.'),
        ),
        'recursive?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Search recursive.'),
        ),
      }),
    )
    .output(QueryFiltersSchema),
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
        itemId: type('string.uuid').describe('Item id.'),
        'replaceAllImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Whether or not to replace all images. Default: True.'),
        'AlbumArtist?': RemoteSearchResultSchema,
        'Artists?': type(type(RemoteSearchResultSchema).array()).or('null'),
        'ImageUrl?': type('string | null'),
        'IndexNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'IndexNumberEnd?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'Name?': type('string | null').describe('Gets or sets the name.'),
        'Overview?': type('string | null'),
        'ParentIndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'PremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'ProductionYear?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the year.'),
        'ProviderIds?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the provider ids.'),
        'SearchProviderName?': type('string | null'),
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
  getItemsRemoteSearchImage: oc
    .route({
      method: 'GET',
      path: '/Items/RemoteSearch/Image',
      tags: ['ItemLookup'],
      summary: 'Gets a remote image.',
      successDescription: 'Remote image retrieved.',
    })
    .input(
      type({
        imageUrl: type('string').describe('The image url.'),
        providerName: type('string').describe('The provider name.'),
      }),
    ),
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
  getItemsIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Items/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  postItemsItemId: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}',
      tags: ['ItemUpdate'],
      summary: 'Updates an item.',
      successStatus: 204,
      successDescription: 'Item updated.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'AirDays?': type(type(DayOfWeekSchema).array())
          .or('null')
          .describe('Gets or sets the air days.'),
        'AirTime?': type('string | null').describe('Gets or sets the air time.'),
        'AirsAfterSeasonNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'AirsBeforeEpisodeNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'AirsBeforeSeasonNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'Album?': type('string | null').describe('Gets or sets the album.'),
        'AlbumArtist?': type('string | null').describe('Gets or sets the album artist.'),
        'AlbumArtists?': type(type(NameGuidPairSchema).array())
          .or('null')
          .describe('Gets or sets the album artists.'),
        'AlbumCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the album count.'),
        'AlbumId?': type('string.uuid | null').describe('Gets or sets the album id.'),
        'AlbumPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the album image tag.',
        ),
        'Altitude?': type('number | null'),
        'Aperture?': type('number | null'),
        'ArtistCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'ArtistItems?': type(type(NameGuidPairSchema).array())
          .or('null')
          .describe('Gets or sets the artist items.'),
        'Artists?': type('string[] | null').describe('Gets or sets the artists.'),
        'AspectRatio?': type('string | null').describe('Gets or sets the aspect ratio.'),
        'Audio?': ProgramAudioSchema,
        'BackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the backdrop image tags.',
        ),
        'CameraMake?': type('string | null'),
        'CameraModel?': type('string | null'),
        'CanDelete?': type('boolean | null'),
        'CanDownload?': type('boolean | null'),
        'ChannelId?': type('string.uuid | null').describe('Gets or sets the channel identifier.'),
        'ChannelName?': type('string | null'),
        'ChannelNumber?': type('string | null'),
        'ChannelPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the channel primary image tag.',
        ),
        'ChannelType?': ChannelTypeSchema,
        'Chapters?': type(type(ChapterInfoSchema).array())
          .or('null')
          .describe('Gets or sets the chapters.'),
        'ChildCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the child count.'),
        'CollectionType?': type('string | null').describe(
          'Gets or sets the type of the collection.',
        ),
        'CommunityRating?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Gets or sets the community rating.'),
        'CompletionPercentage?': type('number | null').describe(
          'Gets or sets the completion percentage.',
        ),
        'Container?': type('string | null'),
        'CriticRating?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Gets or sets the critic rating.'),
        'CumulativeRunTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the cumulative run time ticks.'),
        'CurrentProgram?': BaseItemDtoSchema,
        'CustomRating?': type('string | null').describe('Gets or sets the custom rating.'),
        'DateCreated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the date created.'),
        'DateLastMediaAdded?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'DisplayOrder?': type('string | null').describe('Gets or sets the display order.'),
        'DisplayPreferencesId?': type('string | null').describe(
          'Gets or sets the display preferences id.',
        ),
        'EnableMediaSourceDisplay?': type('boolean | null'),
        'EndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the end date.'),
        'EpisodeCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the episode count.'),
        'EpisodeTitle?': type('string | null').describe('Gets or sets the episode title.'),
        'Etag?': type('string | null').describe('Gets or sets the etag.'),
        'ExposureTime?': type('number | null'),
        'ExternalUrls?': type(type(ExternalUrlSchema).array())
          .or('null')
          .describe('Gets or sets the external urls.'),
        'ExtraType?': type('string | null'),
        'FocalLength?': type('number | null'),
        'ForcedSortName?': type('string | null'),
        'GenreItems?': type(type(NameGuidPairSchema).array()).or('null'),
        'Genres?': type('string[] | null').describe('Gets or sets the genres.'),
        'HasSubtitles?': type('boolean | null'),
        'Height?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'Id?': type('string.uuid').describe('Gets or sets the id.'),
        'ImageBlurHashes?': type(
          type({
            'Art?': type({ '[string]': 'string' }),
            'Backdrop?': type({ '[string]': 'string' }),
            'Banner?': type({ '[string]': 'string' }),
            'Box?': type({ '[string]': 'string' }),
            'BoxRear?': type({ '[string]': 'string' }),
            'Chapter?': type({ '[string]': 'string' }),
            'Disc?': type({ '[string]': 'string' }),
            'Logo?': type({ '[string]': 'string' }),
            'Menu?': type({ '[string]': 'string' }),
            'Primary?': type({ '[string]': 'string' }),
            'Profile?': type({ '[string]': 'string' }),
            'Screenshot?': type({ '[string]': 'string' }),
            'Thumb?': type({ '[string]': 'string' }),
          }),
        )
          .or('null')
          .describe(
            'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
          ),
        'ImageOrientation?': ImageOrientationSchema,
        'ImageTags?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the image tags.'),
        'IndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the index number.'),
        'IndexNumberEnd?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the index number end.'),
        'IsFolder?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is folder.',
        ),
        'IsHD?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is HD.',
        ),
        'IsKids?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is kids.',
        ),
        'IsLive?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is live.',
        ),
        'IsMovie?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is movie.',
        ),
        'IsNews?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is news.',
        ),
        'IsPlaceHolder?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is place holder.',
        ),
        'IsPremiere?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is premiere.',
        ),
        'IsRepeat?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is repeat.',
        ),
        'IsSeries?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is series.',
        ),
        'IsSports?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is sports.',
        ),
        'IsoSpeedRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'IsoType?': IsoTypeSchema,
        'Latitude?': type('number | null'),
        'LocalTrailerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the local trailer count.'),
        'LocationType?': LocationTypeSchema,
        'LockData?': type('boolean | null').describe(
          'Gets or sets a value indicating whether [enable internet providers].',
        ),
        'LockedFields?': type(type(MetadataFieldSchema).array())
          .or('null')
          .describe('Gets or sets the locked fields.'),
        'Longitude?': type('number | null'),
        'MediaSourceCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'MediaSources?': type(type(MediaSourceInfoSchema).array())
          .or('null')
          .describe('Gets or sets the media versions.'),
        'MediaStreams?': type(type(MediaStreamSchema).array())
          .or('null')
          .describe('Gets or sets the media streams.'),
        'MediaType?': type('string | null').describe('Gets or sets the type of the media.'),
        'MovieCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the movie count.'),
        'MusicVideoCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the music video count.'),
        'Name?': type('string | null').describe('Gets or sets the name.'),
        'Number?': type('string | null').describe('Gets or sets the number.'),
        'OfficialRating?': type('string | null').describe('Gets or sets the official rating.'),
        'OriginalTitle?': type('string | null'),
        'Overview?': type('string | null').describe('Gets or sets the overview.'),
        'ParentArtImageTag?': type('string | null').describe(
          'Gets or sets the parent art image tag.',
        ),
        'ParentArtItemId?': type('string | null').describe(
          'If the item does not have a art, this will hold the Id of the Parent that has one.',
        ),
        'ParentBackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the parent backdrop image tags.',
        ),
        'ParentBackdropItemId?': type('string | null').describe(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
        'ParentId?': type('string.uuid | null').describe('Gets or sets the parent id.'),
        'ParentIndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the parent index number.'),
        'ParentLogoImageTag?': type('string | null').describe(
          'Gets or sets the parent logo image tag.',
        ),
        'ParentLogoItemId?': type('string | null').describe(
          'If the item does not have a logo, this will hold the Id of the Parent that has one.',
        ),
        'ParentPrimaryImageItemId?': type('string | null').describe(
          'Gets or sets the parent primary image item identifier.',
        ),
        'ParentPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the parent primary image tag.',
        ),
        'ParentThumbImageTag?': type('string | null').describe(
          'Gets or sets the parent thumb image tag.',
        ),
        'ParentThumbItemId?': type('string | null').describe(
          'Gets or sets the parent thumb item id.',
        ),
        'PartCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the part count.'),
        'Path?': type('string | null').describe('Gets or sets the path.'),
        'People?': type(type(BaseItemPersonSchema).array())
          .or('null')
          .describe('Gets or sets the people.'),
        'PlayAccess?': PlayAccessSchema,
        'PlaylistItemId?': type('string | null').describe(
          'Gets or sets the playlist item identifier.',
        ),
        'PreferredMetadataCountryCode?': type('string | null'),
        'PreferredMetadataLanguage?': type('string | null'),
        'PremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the premiere date.'),
        'PrimaryImageAspectRatio?': type('number | null').describe(
          'Gets or sets the primary image aspect ratio, after image enhancements.',
        ),
        'ProductionLocations?': type('string[] | null'),
        'ProductionYear?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the production year.'),
        'ProgramCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
        'ProviderIds?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the provider ids.'),
        'RecursiveItemCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the recursive item count.'),
        'RemoteTrailers?': type(type(MediaUrlSchema).array())
          .or('null')
          .describe('Gets or sets the trailer urls.'),
        'RunTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the run time ticks.'),
        'ScreenshotImageTags?': type('string[] | null').describe(
          'Gets or sets the screenshot image tags.',
        ),
        'SeasonId?': type('string.uuid | null').describe('Gets or sets the season identifier.'),
        'SeasonName?': type('string | null').describe('Gets or sets the name of the season.'),
        'SeriesCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the series count.'),
        'SeriesId?': type('string.uuid | null').describe('Gets or sets the series id.'),
        'SeriesName?': type('string | null').describe('Gets or sets the name of the series.'),
        'SeriesPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the series primary image tag.',
        ),
        'SeriesStudio?': type('string | null').describe('Gets or sets the series studio.'),
        'SeriesThumbImageTag?': type('string | null').describe(
          'Gets or sets the series thumb image tag.',
        ),
        'SeriesTimerId?': type('string | null').describe(
          'Gets or sets the series timer identifier.',
        ),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ShutterSpeed?': type('number | null'),
        'Software?': type('string | null'),
        'SongCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the song count.'),
        'SortName?': type('string | null').describe('Gets or sets the name of the sort.'),
        'SourceType?': type('string | null').describe('Gets or sets the type of the source.'),
        'SpecialFeatureCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the special feature count.'),
        'StartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The start date of the recording, in UTC.'),
        'Status?': type('string | null').describe('Gets or sets the status.'),
        'Studios?': type(type(NameGuidPairSchema).array())
          .or('null')
          .describe('Gets or sets the studios.'),
        'SupportsSync?': type('boolean | null').describe(
          'Gets or sets a value indicating whether [supports synchronize].',
        ),
        'Taglines?': type('string[] | null').describe('Gets or sets the taglines.'),
        'Tags?': type('string[] | null').describe('Gets or sets the tags.'),
        'TimerId?': type('string | null').describe('Gets or sets the timer identifier.'),
        'TrailerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the trailer count.'),
        'Type?': type('string | null').describe('Gets or sets the type.'),
        'UserData?': UserItemDataDtoSchema,
        'Video3DFormat?': Video3DFormatSchema,
        'VideoType?': VideoTypeSchema,
        'Width?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
      }),
    ),
  deleteItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/Items/{itemId}',
      tags: ['Library'],
      summary: 'Deletes an item from the library and filesystem.',
      successStatus: 204,
      successDescription: 'Item deleted.',
    })
    .input(type({ itemId: type('string.uuid').describe('The item id.') })),
  getItemsItemIdAncestors: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Ancestors',
      tags: ['Library'],
      summary: 'Gets all parents of an item.',
      successDescription: 'Item parents returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(type(BaseItemDtoSchema).array()),
  postItemsItemIdContentType: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/ContentType',
      tags: ['ItemUpdate'],
      summary: "Updates an item's content type.",
      successStatus: 204,
      successDescription: 'Item content type updated.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'contentType?': type('string | null').describe('The content type of the item.'),
      }),
    ),
  getItemsItemIdCriticReviews: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/CriticReviews',
      tags: ['Library'],
      summary: 'Gets critic review for an item.',
      deprecated: true,
      successDescription: 'Critic reviews returned.',
    })
    .input(type({ itemId: type('string') }))
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdDownload: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Download',
      tags: ['Library'],
      summary: 'Downloads item media.',
      successDescription: 'Media downloaded.',
    })
    .input(type({ itemId: type('string.uuid').describe('The item id.') })),
  getItemsItemIdExternalIdInfos: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/ExternalIdInfos',
      tags: ['ItemLookup'],
      summary: "Get the item's external id info.",
      successDescription: 'External id info retrieved.',
    })
    .input(type({ itemId: type('string.uuid').describe('Item id.') }))
    .output(type(ExternalIdInfoSchema).array()),
  getItemsItemIdFile: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/File',
      tags: ['Library'],
      summary: 'Get the original file of an item.',
      successDescription: 'File stream returned.',
    })
    .input(type({ itemId: type('string.uuid').describe('The item id.') })),
  getItemsItemIdImages: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images',
      tags: ['Image'],
      summary: 'Get item image infos.',
      successDescription: 'Item images returned.',
    })
    .input(type({ itemId: type('string.uuid').describe('Item id.') }))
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'format?': ImageFormatSchema,
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Image index.'),
        ),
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
    .input(type({ itemId: type('string.uuid').describe('Item id.'), imageType: ImageTypeSchema })),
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The image index.'),
        ),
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'format?': ImageFormatSchema,
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('(Unused) Image index.'),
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The image index.'),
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Old image index.'),
        'newIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('New image index.'),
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
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        maxWidth: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The maximum image width to return.'),
        maxHeight: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The maximum image height to return.'),
        tag: type('string').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        format: ImageFormatSchema,
        percentPlayed: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Optional. Percent to render for the percent played overlay.'),
        unplayedCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Optional. Unplayed count overlay to render.'),
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
  getItemsItemIdMetadataEditor: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/MetadataEditor',
      tags: ['ItemUpdate'],
      summary: 'Gets metadata editor info for an item.',
      successDescription: 'Item metadata editor returned.',
    })
    .input(type({ itemId: type('string.uuid').describe('The item id.') }))
    .output(MetadataEditorInfoSchema),
  getItemsItemIdPlaybackInfo: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/PlaybackInfo',
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      successDescription: 'Playback info returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    )
    .output(PlaybackInfoResponseSchema),
  postItemsItemIdPlaybackInfo: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/PlaybackInfo',
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.',
      successDescription: 'Playback info returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum streaming bitrate.'),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('The start time in ticks.'),
        ),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The audio stream index.'),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The subtitle stream index.'),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum number of audio channels.'),
        ),
        'mediaSourceId?': type('string | null').describe('The media source id.'),
        'liveStreamId?': type('string | null').describe('The livestream id.'),
        'autoOpenLiveStream?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to auto open the livestream.'),
        ),
        'enableDirectPlay?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable direct play. Default: true.'),
        ),
        'enableDirectStream?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable direct stream. Default: true.'),
        ),
        'enableTranscoding?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable transcoding. Default: true.'),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to allow to copy the video stream. Default: true.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to allow to copy the audio stream. Default: true.'),
        ),
        'AllowAudioStreamCopy?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to allow audio stream copy.',
        ),
        'AllowVideoStreamCopy?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable video stream copy.',
        ),
        'AudioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the audio stream index.'),
        'AutoOpenLiveStream?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to auto open the live stream.',
        ),
        'DeviceProfile?': DeviceProfileSchema,
        'EnableDirectPlay?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable direct play.',
        ),
        'EnableDirectStream?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable direct stream.',
        ),
        'EnableTranscoding?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable transcoding.',
        ),
        'LiveStreamId?': type('string | null').describe('Gets or sets the live stream id.'),
        'MaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max audio channels.'),
        'MaxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max streaming bitrate.'),
        'MediaSourceId?': type('string | null').describe('Gets or sets the media source id.'),
        'StartTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the start time in ticks.'),
        'SubtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the subtitle stream index.'),
        'UserId?': type('string.uuid | null').describe('Gets or sets the playback userId.'),
      }),
    )
    .output(PlaybackInfoResponseSchema),
  postItemsItemIdRefresh: oc
    .route({
      method: 'POST',
      path: '/Items/{itemId}/Refresh',
      tags: ['ItemRefresh'],
      summary: 'Refreshes metadata for an item.',
      successStatus: 204,
      successDescription: 'Item metadata refresh queued.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        'metadataRefreshMode?': MetadataRefreshModeSchema,
        'imageRefreshMode?': MetadataRefreshModeSchema,
        'replaceAllMetadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
          ),
        'replaceAllImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
          ),
      }),
    ),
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
        itemId: type('string.uuid').describe('Item Id.'),
        'type?': ImageTypeSchema,
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'providerName?': type('string | null').describe('Optional. The image provider to use.'),
        'includeAllLanguages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Include all languages.'),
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
        itemId: type('string.uuid').describe('Item Id.'),
        type: ImageTypeSchema,
        'imageUrl?': type('string | null').describe('The image url.'),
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
    .input(type({ itemId: type('string.uuid').describe('Item Id.') }))
    .output(type(ImageProviderInfoSchema).array()),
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
        itemId: type('string.uuid').describe('The item id.'),
        language: type('string').describe('The language of the subtitles.'),
        'isPerfectMatch?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Only show subtitles which are a perfect match.'),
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
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        subtitleId: type('string').describe('The subtitle id.'),
      }),
    ),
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
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Exclude artist ids.'),
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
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
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Optional. Determines whether or not parent items should be searched for theme media.',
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
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Optional. Determines whether or not parent items should be searched for theme media.',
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
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'inheritFromParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Optional. Determines whether or not parent items should be searched for theme media.',
          ),
      }),
    )
    .output(ThemeMediaResultSchema),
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
        'libraryContentType?': type('string | null').describe('Library content type.'),
        'isNewLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether this is a new library.'),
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
    .input(type(MediaUpdateInfoDtoSchema).array().describe('A list of updated media paths.')),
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
        'isHidden?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by folders that are marked hidden, or not.'),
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
    .input(
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
    ),
  postLibraryMoviesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Movies/Updated',
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
    ),
  getLibraryPhysicalPaths: oc
    .route({
      method: 'GET',
      path: '/Library/PhysicalPaths',
      tags: ['Library'],
      summary: 'Gets a list of physical paths from virtual folders.',
      successDescription: 'Physical paths returned.',
    })
    .output(type('string[]')),
  getLibraryRefresh: oc.route({
    method: 'GET',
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
    .input(type({ 'tvdbId?': type('string | null').describe('The tvdbId.') })),
  postLibrarySeriesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Series/Updated',
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(type({ 'tvdbId?': type('string | null').describe('The tvdbId.') })),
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
        'name?': type('string | null').describe('The name of the virtual folder.'),
        'collectionType?': type('string | null').describe('The type of the collection.'),
        'paths?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The paths of the virtual folder.'),
        ),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
        'LibraryOptions?': LibraryOptionsSchema,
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
        'name?': type('string | null').describe('The name of the folder.'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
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
    .input(UpdateLibraryOptionsDtoSchema),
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
        'name?': type('string | null').describe('The name of the virtual folder.'),
        'newName?': type('string | null').describe('The new name.'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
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
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
        Name: type('string').describe('Gets or sets the name of the library.'),
        'Path?': type('string | null').describe('Gets or sets the path to add.'),
        'PathInfo?': MediaPathInfoSchema,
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
        'name?': type('string | null').describe('The name of the library.'),
        'path?': type('string | null').describe('The path to remove.'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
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
    .input(
      type({
        'name?': type('string | null').describe('The name of the library.'),
        'NetworkPath?': type('string | null'),
        'Path?': type('string | null'),
      }),
    ),
  postLiveStreamsClose: oc
    .route({
      method: 'POST',
      path: '/LiveStreams/Close',
      tags: ['MediaInfo'],
      summary: 'Closes a media source.',
      successStatus: 204,
      successDescription: 'Livestream closed.',
    })
    .input(type({ liveStreamId: type('string').describe('The livestream id.') })),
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
        'openToken?': type('string | null').describe('The open token.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum streaming bitrate.'),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('The start time in ticks.'),
        ),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The audio stream index.'),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The subtitle stream index.'),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum number of audio channels.'),
        ),
        'itemId?': type('string.uuid | null').describe('The item id.'),
        'enableDirectPlay?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable direct play. Default: true.'),
        ),
        'enableDirectStream?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable direct stream. Default: true.'),
        ),
        'AudioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the audio stream index.'),
        'DeviceProfile?': DeviceProfileSchema,
        'DirectPlayProtocols?': type(type(MediaProtocolSchema).array())
          .or('null')
          .describe('Gets or sets the device play protocols.'),
        'EnableDirectPlay?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable direct play.',
        ),
        'EnableDirectStream?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enale direct stream.',
        ),
        'ItemId?': type('string.uuid | null').describe('Gets or sets the item id.'),
        'MaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max audio channels.'),
        'MaxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max streaming bitrate.'),
        'OpenToken?': type('string | null').describe('Gets or sets the open token.'),
        'PlaySessionId?': type('string | null').describe('Gets or sets the play session id.'),
        'StartTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the start time in ticks.'),
        'SubtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the subtitle stream index.'),
        'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
      }),
    )
    .output(LiveStreamResponseSchema),
  getLiveTvChannelMappingOptions: oc
    .route({
      method: 'GET',
      path: '/LiveTv/ChannelMappingOptions',
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      successDescription: 'Channel mapping options returned.',
    })
    .input(type({ 'providerId?': type('string | null').describe('Provider id.') }))
    .output(ChannelMappingOptionsDtoSchema),
  postLiveTvChannelMappings: oc
    .route({
      method: 'POST',
      path: '/LiveTv/ChannelMappings',
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      successDescription: 'Created channel mapping returned.',
    })
    .input(SetChannelMappingDtoSchema)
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
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'isMovie?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for movies.'),
        ),
        'isSeries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for series.'),
        ),
        'isNews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for news.'),
        ),
        'isKids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for kids.'),
        ),
        'isSports?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for sports.'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that are favorites, or not.'),
        ),
        'isLiked?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that are liked, or not.'),
        ),
        'isDisliked?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that are disliked, or not.'),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('"Optional. The image types to include in the output.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'sortBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional. Key to sort by.'),
        ),
        'sortOrder?': SortOrderSchema,
        'enableFavoriteSorting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Incorporate favorite and like status into channel sorting.'),
        'addCurrentProgram?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Adds current program info to each channel.'),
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
    .input(
      type({
        channelId: type('string.uuid').describe('Channel id.'),
        'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
      }),
    )
    .output(BaseItemDtoSchema),
  getLiveTvGuideInfo: oc
    .route({
      method: 'GET',
      path: '/LiveTv/GuideInfo',
      tags: ['LiveTv'],
      summary: 'Get guid info.',
      successDescription: 'Guid info returned.',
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
        'pw?': type('string | null').describe('Password.'),
        'validateListings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Validate listings.'),
        'validateLogin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Validate login.'),
        'ChannelMappings?': type(type(NameValuePairSchema).array()).or('null'),
        'Country?': type('string | null'),
        'EnableAllTuners?': type('boolean'),
        'EnabledTuners?': type('string[] | null'),
        'Id?': type('string | null'),
        'KidsCategories?': type('string[] | null'),
        'ListingsId?': type('string | null'),
        'MovieCategories?': type('string[] | null'),
        'MoviePrefix?': type('string | null'),
        'NewsCategories?': type('string[] | null'),
        'Password?': type('string | null'),
        'Path?': type('string | null'),
        'PreferredLanguage?': type('string | null'),
        'SportsCategories?': type('string[] | null'),
        'Type?': type('string | null'),
        'UserAgent?': type('string | null'),
        'Username?': type('string | null'),
        'ZipCode?': type('string | null'),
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
    .input(type({ 'id?': type('string | null').describe('Listing provider id.') })),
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
        'id?': type('string | null').describe('Provider id.'),
        'type?': type('string | null').describe('Provider type.'),
        'location?': type('string | null').describe('Location.'),
        'country?': type('string | null').describe('Country.'),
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
    .input(type({ recordingId: type('string').describe('Recording id.') })),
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
        streamId: type('string').describe('Stream id.'),
        container: type('string').describe('Container type.'),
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
        'channelIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('The channels to return guide information for.'),
        ),
        'userId?': type('string.uuid | null').describe('Optional. Filter by user id.'),
        'minStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere start date.'),
        'hasAired?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by programs that have completed airing, or not.'),
        ),
        'isAiring?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by programs that are currently airing, or not.'),
        ),
        'maxStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere start date.'),
        'minEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere end date.'),
        'maxEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere end date.'),
        'isMovie?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for movies.'),
        ),
        'isSeries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for series.'),
        ),
        'isNews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for news.'),
        ),
        'isKids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for kids.'),
        ),
        'isSports?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for sports.'),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
        ),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'genres?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The genres to return guide information for.'),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('The genre ids to return guide information for.'),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'seriesTimerId?': type('string | null').describe('Optional. Filter by series timer id.'),
        'librarySeriesId?': type('string.uuid | null').describe(
          'Optional. Filter by library series id.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Retrieve total record count.'),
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
    .input(GetProgramsDtoSchema)
    .output(BaseItemDtoQueryResultSchema),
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
        'userId?': type('string.uuid | null').describe('Optional. filter by user id.'),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'isAiring?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by programs that are currently airing, or not.'),
        ),
        'hasAired?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by programs that have completed airing, or not.'),
        ),
        'isSeries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for series.'),
        ),
        'isMovie?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for movies.'),
        ),
        'isNews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for news.'),
        ),
        'isKids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for kids.'),
        ),
        'isSports?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for sports.'),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('The genres to return guide information for.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. include user data.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Retrieve total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvProgramsProgramId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Programs/{programId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      successDescription: 'Program returned.',
    })
    .input(
      type({
        programId: type('string').describe('Program id.'),
        'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
      }),
    )
    .output(BaseItemDtoSchema),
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
        'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'status?': RecordingStatusSchema,
        'isInProgress?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by recordings that are in progress, or not.'),
        ),
        'seriesTimerId?': type('string | null').describe(
          'Optional. Filter by recordings belonging to a series timer.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'isMovie?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for movies.'),
        ),
        'isSeries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for series.'),
        ),
        'isKids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for kids.'),
        ),
        'isSports?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for sports.'),
        ),
        'isNews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for news.'),
        ),
        'isLibraryItem?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter for is library item.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Return total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvRecordingsFolders: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/Folders',
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      successDescription: 'Recording folders returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvRecordingsGroups: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/Groups',
      tags: ['LiveTv'],
      summary: 'Gets live tv recording groups.',
      deprecated: true,
      successDescription: 'Recording groups returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getLiveTvRecordingsGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/Groups/{groupId}',
      tags: ['LiveTv'],
      summary: 'Get recording group.',
      deprecated: true,
    })
    .input(type({ groupId: type('string.uuid').describe('Group id.') })),
  getLiveTvRecordingsSeries: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Recordings/Series',
      tags: ['LiveTv'],
      summary: 'Gets live tv recording series.',
      deprecated: true,
      successDescription: 'Live tv recordings returned.',
    })
    .input(
      type({
        'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user and attach user data.',
        ),
        'groupId?': type('string | null').describe('Optional. Filter by recording group.'),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'status?': RecordingStatusSchema,
        'isInProgress?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by recordings that are in progress, or not.'),
        ),
        'seriesTimerId?': type('string | null').describe(
          'Optional. Filter by recordings belonging to a series timer.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Return total record count.'),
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
    .input(
      type({
        recordingId: type('string.uuid').describe('Recording id.'),
        'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
      }),
    )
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
    .input(type({ recordingId: type('string.uuid').describe('Recording id.') })),
  getLiveTvSeriesTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers',
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      successDescription: 'Timers returned.',
    })
    .input(
      type({
        'sortBy?': type('string | null').describe('Optional. Sort by SortName or Priority.'),
        'sortOrder?': SortOrderSchema,
      }),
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
    .input(SeriesTimerInfoDtoSchema),
  getLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      successDescription: 'Series timer returned.',
    })
    .input(type({ timerId: type('string').describe('Timer id.') }))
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
    .input(
      type({
        timerId: type('string').describe('Timer id.'),
        'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
        'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
        'ChannelPrimaryImageTag?': type('string | null'),
        'DayPattern?': DayPatternSchema,
        'Days?': type(type(DayOfWeekSchema).array()).or('null').describe('Gets or sets the days.'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date of the recording, in UTC.'),
        'ExternalChannelId?': type('string | null').describe(
          'Gets or sets the external channel identifier.',
        ),
        'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
        'ExternalProgramId?': type('string | null').describe(
          'Gets or sets the external program identifier.',
        ),
        'Id?': type('string | null').describe('Id of the recording.'),
        'ImageTags?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the image tags.'),
        'IsPostPaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is post padding required.',
        ),
        'IsPrePaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is pre padding required.',
        ),
        'KeepUntil?': KeepUntilSchema,
        'KeepUpTo?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Name?': type('string | null').describe('Name of the recording.'),
        'Overview?': type('string | null').describe('Description of the recording.'),
        'ParentBackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the parent backdrop image tags.',
        ),
        'ParentBackdropItemId?': type('string | null').describe(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
        'ParentPrimaryImageItemId?': type('string | null').describe(
          'Gets or sets the parent primary image item identifier.',
        ),
        'ParentPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the parent primary image tag.',
        ),
        'ParentThumbImageTag?': type('string | null').describe(
          'Gets or sets the parent thumb image tag.',
        ),
        'ParentThumbItemId?': type('string | null').describe(
          'Gets or sets the parent thumb item id.',
        ),
        'PostPaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the post padding seconds.'),
        'PrePaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the pre padding seconds.'),
        'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the priority.',
        ),
        'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
        'RecordAnyChannel?': type('boolean').describe(
          'Gets or sets a value indicating whether [record any channel].',
        ),
        'RecordAnyTime?': type('boolean').describe(
          'Gets or sets a value indicating whether [record any time].',
        ),
        'RecordNewOnly?': type('boolean').describe(
          'Gets or sets a value indicating whether [record new only].',
        ),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
        'SkipEpisodesInLibrary?': type('boolean'),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date of the recording, in UTC.'),
        'Type?': type('string | null'),
      }),
    ),
  deleteLiveTvSeriesTimersTimerId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/SeriesTimers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      successStatus: 204,
      successDescription: 'Timer cancelled.',
    })
    .input(type({ timerId: type('string').describe('Timer id.') })),
  getLiveTvTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers',
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
      successDescription: 'Success',
    })
    .input(
      type({
        'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
        'seriesTimerId?': type('string | null').describe(
          'Optional. Filter by timers belonging to a series timer.',
        ),
        'isActive?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by timers that are active.'),
        ),
        'isScheduled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by timers that are scheduled.'),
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
  getLiveTvTimersDefaults: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers/Defaults',
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      successDescription: 'Default values returned.',
    })
    .input(
      type({
        'programId?': type('string | null').describe(
          'Optional. To attach default values based on a program.',
        ),
      }),
    )
    .output(SeriesTimerInfoDtoSchema),
  getLiveTvTimersTimerId: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Gets a timer.',
      successDescription: 'Timer returned.',
    })
    .input(type({ timerId: type('string').describe('Timer id.') }))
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
    .input(
      type({
        timerId: type('string').describe('Timer id.'),
        'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
        'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
        'ChannelPrimaryImageTag?': type('string | null'),
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end date of the recording, in UTC.'),
        'ExternalChannelId?': type('string | null').describe(
          'Gets or sets the external channel identifier.',
        ),
        'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
        'ExternalProgramId?': type('string | null').describe(
          'Gets or sets the external program identifier.',
        ),
        'ExternalSeriesTimerId?': type('string | null').describe(
          'Gets or sets the external series timer identifier.',
        ),
        'Id?': type('string | null').describe('Id of the recording.'),
        'IsPostPaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is post padding required.',
        ),
        'IsPrePaddingRequired?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is pre padding required.',
        ),
        'KeepUntil?': KeepUntilSchema,
        'Name?': type('string | null').describe('Name of the recording.'),
        'Overview?': type('string | null').describe('Description of the recording.'),
        'ParentBackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the parent backdrop image tags.',
        ),
        'ParentBackdropItemId?': type('string | null').describe(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
        'PostPaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the post padding seconds.'),
        'PrePaddingSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the pre padding seconds.'),
        'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Gets or sets the priority.',
        ),
        'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
        'ProgramInfo?': BaseItemDtoSchema,
        'RunTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the run time ticks.'),
        'SeriesTimerId?': type('string | null').describe(
          'Gets or sets the series timer identifier.',
        ),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
        'StartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start date of the recording, in UTC.'),
        'Status?': RecordingStatusSchema,
        'Type?': type('string | null'),
      }),
    ),
  deleteLiveTvTimersTimerId: oc
    .route({
      method: 'DELETE',
      path: '/LiveTv/Timers/{timerId}',
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      successStatus: 204,
      successDescription: 'Timer deleted.',
    })
    .input(type({ timerId: type('string').describe('Timer id.') })),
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
    .input(type({ 'id?': type('string | null').describe('Tuner host id.') })),
  getLiveTvTunerHostsTypes: oc
    .route({
      method: 'GET',
      path: '/LiveTv/TunerHosts/Types',
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      successDescription: 'Tuner host types returned.',
    })
    .output(type(NameIdPairSchema).array()),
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
        'newDevicesOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Only discover new tuners.'),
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
        'newDevicesOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Only discover new tuners.'),
      }),
    )
    .output(type(TunerHostInfoSchema).array()),
  postLiveTvTunersTunerIdReset: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Tuners/{tunerId}/Reset',
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      successStatus: 204,
      successDescription: 'Tuner reset.',
    })
    .input(type({ tunerId: type('string').describe('Tuner id.') })),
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
  getMoviesRecommendations: oc
    .route({
      method: 'GET',
      path: '/Movies/Recommendations',
      tags: ['Movies'],
      summary: 'Gets movie recommendations.',
      successDescription: 'Movie recommendations returned.',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The fields to return.'),
        ),
        'categoryLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The max number of categories to return.'),
        'itemLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The max number of items to return per category.'),
      }),
    )
    .output(type(RecommendationDtoSchema).array()),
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
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Exclude artist ids.'),
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getMusicGenres: oc
    .route({
      method: 'GET',
      path: '/MusicGenres',
      tags: ['MusicGenres'],
      summary: 'Gets all music genres from a given item, folder, or the entire library.',
      deprecated: true,
      successDescription: 'Music genres returned.',
    })
    .input(
      type({
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'searchTerm?': type('string | null').describe('The search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered in based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Include total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getMusicGenresGenreName: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{genreName}',
      tags: ['MusicGenres'],
      summary: 'Gets a music genre, by name.',
      successDescription: 'Success',
    })
    .input(
      type({
        genreName: type('string').describe('The genre name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema),
  getMusicGenresIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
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
        name: type('string').describe('Music genre name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Image index.'),
        ),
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
        name: type('string').describe('Music genre name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
  getMusicGenresNameInstantMix: oc
    .route({
      method: 'GET',
      path: '/MusicGenres/{name}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        name: type('string').describe('The genre name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  postNotificationsAdmin: oc
    .route({
      method: 'POST',
      path: '/Notifications/Admin',
      tags: ['Notifications'],
      summary: 'Sends a notification to all admins.',
      successStatus: 204,
      successDescription: 'Notification sent.',
    })
    .input(
      type({
        'url?': type('string | null').describe('The URL of the notification.'),
        'level?': NotificationLevelSchema,
        'name?': type('string | null').describe('The name of the notification.'),
        'description?': type('string | null').describe('The description of the notification.'),
      }),
    ),
  getNotificationsServices: oc
    .route({
      method: 'GET',
      path: '/Notifications/Services',
      tags: ['Notifications'],
      summary: 'Gets notification services.',
      successDescription: 'All notification services returned.',
    })
    .output(type(NameIdPairSchema).array()),
  getNotificationsTypes: oc
    .route({
      method: 'GET',
      path: '/Notifications/Types',
      tags: ['Notifications'],
      summary: 'Gets notification types.',
      successDescription: 'All notification types returned.',
    })
    .output(type(NotificationTypeInfoSchema).array()),
  getNotificationsUserId: oc
    .route({
      method: 'GET',
      path: '/Notifications/{userId}',
      tags: ['Notifications'],
      summary: "Gets a user's notifications.",
      successDescription: 'Notifications returned.',
    })
    .input(type({ userId: type('string') }))
    .output(NotificationResultDtoSchema),
  postNotificationsUserIdRead: oc
    .route({
      method: 'POST',
      path: '/Notifications/{userId}/Read',
      tags: ['Notifications'],
      summary: 'Sets notifications as read.',
      successStatus: 204,
      successDescription: 'Notifications set as read.',
    })
    .input(type({ userId: type('string') })),
  getNotificationsUserIdSummary: oc
    .route({
      method: 'GET',
      path: '/Notifications/{userId}/Summary',
      tags: ['Notifications'],
      summary: "Gets a user's notification summary.",
      successDescription: "Summary of user's notifications returned.",
    })
    .input(type({ userId: type('string') }))
    .output(NotificationsSummaryDtoSchema),
  postNotificationsUserIdUnread: oc
    .route({
      method: 'POST',
      path: '/Notifications/{userId}/Unread',
      tags: ['Notifications'],
      summary: 'Sets notifications as unread.',
      successStatus: 204,
      successDescription: 'Notifications set as unread.',
    })
    .input(type({ userId: type('string') })),
  getPackages: oc
    .route({
      method: 'GET',
      path: '/Packages',
      tags: ['Package'],
      summary: 'Gets available packages.',
      successDescription: 'Available packages returned.',
    })
    .output(type(PackageInfoSchema).array()),
  postPackagesInstalledName: oc
    .route({
      method: 'POST',
      path: '/Packages/Installed/{name}',
      tags: ['Package'],
      summary: 'Installs a package.',
      successStatus: 204,
      successDescription: 'Package found.',
    })
    .input(
      type({
        name: type('string').describe('Package name.'),
        'assemblyGuid?': type('string.uuid | null').describe('GUID of the associated assembly.'),
        'version?': type('string | null').describe('Optional version. Defaults to latest version.'),
        'repositoryUrl?': type('string | null').describe(
          'Optional. Specify the repository to install from.',
        ),
      }),
    ),
  deletePackagesInstallingPackageId: oc
    .route({
      method: 'DELETE',
      path: '/Packages/Installing/{packageId}',
      tags: ['Package'],
      summary: 'Cancels a package installation.',
      successStatus: 204,
      successDescription: 'Installation cancelled.',
    })
    .input(type({ packageId: type('string.uuid').describe('Installation Id.') })),
  getPackagesName: oc
    .route({
      method: 'GET',
      path: '/Packages/{name}',
      tags: ['Package'],
      summary: 'Gets a package by name or assembly GUID.',
      successDescription: 'Package retrieved.',
    })
    .input(
      type({
        name: type('string').describe('The name of the package.'),
        'assemblyGuid?': type('string.uuid | null').describe(
          'The GUID of the associated assembly.',
        ),
      }),
    )
    .output(PackageInfoSchema),
  getPersons: oc
    .route({
      method: 'GET',
      path: '/Persons',
      tags: ['Persons'],
      summary: 'Gets all persons.',
      successDescription: 'Persons returned.',
    })
    .input(
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'searchTerm?': type('string | null').describe('The search term.'),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional filter by items that are marked as favorite, or not. userId is required.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'excludePersonTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'personTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'appearsInItemId?': type('string.uuid | null').describe(
          'Optional. If specified, person results will be filtered on items related to said persons.',
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getPersonsName: oc
    .route({
      method: 'GET',
      path: '/Persons/{name}',
      tags: ['Persons'],
      summary: 'Get person by name.',
      successDescription: 'Person returned.',
    })
    .input(
      type({
        name: type('string').describe('Person name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema),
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
        name: type('string').describe('Person name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Image index.'),
        ),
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
        name: type('string').describe('Person name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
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
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The bitrate. Defaults to 102400.'),
      }),
    ),
  postPlaylists: oc
    .route({
      method: 'POST',
      path: '/Playlists',
      tags: ['Playlists'],
      summary: 'Creates a new playlist.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.',
      successDescription: 'Success',
    })
    .input(
      type({
        'name?': type('string | null').describe('The playlist name.'),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('The item ids.'),
        ),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'mediaType?': type('string | null').describe('The media type.'),
        'Ids?': type('string.uuid[] | null').describe(
          'Gets or sets item ids to add to the playlist.',
        ),
        'MediaType?': type('string | null').describe('Gets or sets the media type.'),
        'Name?': type('string | null').describe('Gets or sets the name of the new playlist.'),
        'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
      }),
    )
    .output(PlaylistCreationResultSchema),
  getPlaylistsIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Playlists/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getPlaylistsPlaylistIdItems: oc
    .route({
      method: 'GET',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlists'],
      summary: 'Gets the original items of a playlist.',
      successDescription: 'Original playlist returned.',
    })
    .input(
      type({
        playlistId: type('string.uuid').describe('The playlist id.'),
        userId: type('string.uuid').describe('User id.'),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  postPlaylistsPlaylistIdItems: oc
    .route({
      method: 'POST',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlists'],
      summary: 'Adds items to a playlist.',
      successStatus: 204,
      successDescription: 'Items added to playlist.',
    })
    .input(
      type({
        playlistId: type('string.uuid').describe('The playlist id.'),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Item id, comma delimited.'),
        ),
        'userId?': type('string.uuid | null').describe('The userId.'),
      }),
    ),
  deletePlaylistsPlaylistIdItems: oc
    .route({
      method: 'DELETE',
      path: '/Playlists/{playlistId}/Items',
      tags: ['Playlists'],
      summary: 'Removes items from a playlist.',
      successStatus: 204,
      successDescription: 'Items removed.',
    })
    .input(
      type({
        playlistId: type('string').describe('The playlist id.'),
        'entryIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The item ids, comma delimited.'),
        ),
      }),
    ),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: oc
    .route({
      method: 'POST',
      path: '/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}',
      tags: ['Playlists'],
      summary: 'Moves a playlist item.',
      successStatus: 204,
      successDescription: 'Item moved to new index.',
    })
    .input(
      type({
        playlistId: type('string').describe('The playlist id.'),
        itemId: type('string').describe('The item id.'),
        newIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The new index.'),
      }),
    ),
  getPlugins: oc
    .route({
      method: 'GET',
      path: '/Plugins',
      tags: ['Plugins'],
      summary: 'Gets a list of currently installed plugins.',
      successDescription: 'Installed plugins returned.',
    })
    .output(type(PluginInfoSchema).array()),
  postPluginsSecurityInfo: oc
    .route({
      method: 'POST',
      path: '/Plugins/SecurityInfo',
      tags: ['Plugins'],
      summary: 'Updates plugin security info.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Plugin security info updated.',
    })
    .input(PluginSecurityInfoSchema),
  deletePluginsPluginId: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}',
      tags: ['Plugins'],
      summary: 'Uninstalls a plugin.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.') })),
  getPluginsPluginIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/Configuration',
      tags: ['Plugins'],
      summary: 'Gets plugin configuration.',
      successDescription: 'Plugin configuration returned.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.') }))
    .output(BasePluginConfigurationSchema),
  postPluginsPluginIdConfiguration: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/Configuration',
      tags: ['Plugins'],
      summary: 'Updates plugin configuration.',
      description: 'Accepts plugin configuration as JSON body.',
      successStatus: 204,
      successDescription: 'Plugin configuration updated.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.') })),
  postPluginsPluginIdManifest: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/Manifest',
      tags: ['Plugins'],
      summary: "Gets a plugin's manifest.",
      successStatus: 204,
      successDescription: 'Plugin manifest returned.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.') })),
  deletePluginsPluginIdVersion: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}/{version}',
      tags: ['Plugins'],
      summary: 'Uninstalls a plugin by version.',
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.'), version: VersionSchema })),
  postPluginsPluginIdVersionDisable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Disable',
      tags: ['Plugins'],
      summary: 'Disable a plugin.',
      successStatus: 204,
      successDescription: 'Plugin disabled.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.'), version: VersionSchema })),
  postPluginsPluginIdVersionEnable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Enable',
      tags: ['Plugins'],
      summary: 'Enables a disabled plugin.',
      successStatus: 204,
      successDescription: 'Plugin enabled.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.'), version: VersionSchema })),
  getPluginsPluginIdVersionImage: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/{version}/Image',
      tags: ['Plugins'],
      summary: "Gets a plugin's image.",
      successDescription: 'Plugin image returned.',
    })
    .input(type({ pluginId: type('string.uuid').describe('Plugin id.'), version: VersionSchema })),
  getProvidersSubtitlesSubtitlesId: oc
    .route({
      method: 'GET',
      path: '/Providers/Subtitles/Subtitles/{id}',
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      successDescription: 'File returned.',
    })
    .input(type({ id: type('string').describe('The item id.') })),
  postQuickConnectActivate: oc.route({
    method: 'POST',
    path: '/QuickConnect/Activate',
    tags: ['QuickConnect'],
    summary: 'Temporarily activates quick connect for five minutes.',
    successStatus: 204,
    successDescription: 'Quick connect has been temporarily activated.',
  }),
  postQuickConnectAuthorize: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Authorize',
      tags: ['QuickConnect'],
      summary: 'Authorizes a pending quick connect request.',
      successDescription: 'Quick connect result authorized successfully.',
    })
    .input(type({ code: type('string').describe('Quick connect code to authorize.') }))
    .output(type('boolean')),
  postQuickConnectAvailable: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Available',
      tags: ['QuickConnect'],
      summary: 'Enables or disables quick connect.',
      successStatus: 204,
      successDescription: 'Quick connect state set successfully.',
    })
    .input(type({ 'status?': QuickConnectStateSchema })),
  getQuickConnectConnect: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Connect',
      tags: ['QuickConnect'],
      summary: 'Attempts to retrieve authentication information.',
      successDescription: 'Quick connect result returned.',
    })
    .input(
      type({
        secret: type('string').describe('Secret previously returned from the Initiate endpoint.'),
      }),
    )
    .output(QuickConnectResultSchema),
  postQuickConnectDeauthorize: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Deauthorize',
      tags: ['QuickConnect'],
      summary: 'Deauthorize all quick connect devices for the current user.',
      successDescription: 'All quick connect devices were deleted.',
    })
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getQuickConnectInitiate: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Initiate',
      tags: ['QuickConnect'],
      summary: 'Initiate a new quick connect request.',
      successDescription: 'Quick connect request successfully created.',
    })
    .output(QuickConnectResultSchema),
  getQuickConnectStatus: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Status',
      tags: ['QuickConnect'],
      summary: 'Gets the current quick connect state.',
      successDescription: 'Quick connect state returned.',
    })
    .output(QuickConnectStateSchema),
  getRepositories: oc
    .route({
      method: 'GET',
      path: '/Repositories',
      tags: ['Package'],
      summary: 'Gets all package repositories.',
      successDescription: 'Package repositories returned.',
    })
    .output(type(RepositoryInfoSchema).array()),
  postRepositories: oc
    .route({
      method: 'POST',
      path: '/Repositories',
      tags: ['Package'],
      summary: 'Sets the enabled and existing package repositories.',
      successStatus: 204,
      successDescription: 'Package repositories saved.',
    })
    .input(
      type(type(RepositoryInfoSchema).array())
        .or('null')
        .describe('The list of package repositories.'),
    ),
  getScheduledTasks: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks',
      tags: ['ScheduledTasks'],
      summary: 'Get tasks.',
      successDescription: 'Scheduled tasks retrieved.',
    })
    .input(
      type({
        'isHidden?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter tasks that are hidden, or not.'),
        ),
        'isEnabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter tasks that are enabled, or not.'),
        ),
      }),
    )
    .output(type(TaskInfoSchema).array()),
  postScheduledTasksRunningTaskId: oc
    .route({
      method: 'POST',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTasks'],
      summary: 'Start specified task.',
      successStatus: 204,
      successDescription: 'Task started.',
    })
    .input(type({ taskId: type('string').describe('Task Id.') })),
  deleteScheduledTasksRunningTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTasks'],
      summary: 'Stop specified task.',
      successStatus: 204,
      successDescription: 'Task stopped.',
    })
    .input(type({ taskId: type('string').describe('Task Id.') })),
  getScheduledTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks/{taskId}',
      tags: ['ScheduledTasks'],
      summary: 'Get task by id.',
      successDescription: 'Task retrieved.',
    })
    .input(type({ taskId: type('string').describe('Task Id.') }))
    .output(TaskInfoSchema),
  postScheduledTasksTaskIdTriggers: oc
    .route({
      method: 'POST',
      path: '/ScheduledTasks/{taskId}/Triggers',
      tags: ['ScheduledTasks'],
      summary: 'Update specified task triggers.',
      successStatus: 204,
      successDescription: 'Task triggers updated.',
    })
    .input(type({ taskId: type('string').describe('Task Id.') })),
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
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'userId?': type('string.uuid | null').describe(
          "Optional. Supply a user id to search within a user's library or omit to search all.",
        ),
        searchTerm: type('string').describe('The search term to filter on.'),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
            ),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
            ),
        ),
        'parentId?': type('string.uuid | null').describe(
          'If specified, only children of the parent are returned.',
        ),
        'isMovie?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter for movies.'),
        ),
        'isSeries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter for series.'),
        ),
        'isNews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter for news.'),
        ),
        'isKids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter for kids.'),
        ),
        'isSports?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter for sports.'),
        ),
        'includePeople?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional filter whether to include people.'),
        'includeMedia?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional filter whether to include media.'),
        'includeGenres?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional filter whether to include genres.'),
        'includeStudios?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional filter whether to include studios.'),
        'includeArtists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional filter whether to include artists.'),
      }),
    )
    .output(SearchHintResultSchema),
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
        'controllableByUserId?': type('string.uuid | null').describe(
          'Filter by sessions that a given user is allowed to remote control.',
        ),
        'deviceId?': type('string | null').describe('Filter by device Id.'),
        'activeWithinSeconds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by sessions that were active in the last n seconds.'),
        ),
      }),
    )
    .output(type(SessionInfoSchema).array()),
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
        'id?': type('string | null').describe('The session id.'),
        'playableMediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            ),
        ),
        'supportedCommands?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(GeneralCommandTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('A list of supported remote control commands, comma delimited.'),
        ),
        'supportsMediaControl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines whether media can be played remotely..'),
        'supportsSync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines whether sync is supported.'),
        'supportsPersistentIdentifier?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines whether the device supports a unique identifier.'),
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
    .input(
      type({
        'id?': type('string | null').describe('The session id.'),
        'AppStoreUrl?': type('string | null').describe('Gets or sets the app store url.'),
        'DeviceProfile?': DeviceProfileSchema,
        'IconUrl?': type('string | null').describe('Gets or sets the icon url.'),
        'MessageCallbackUrl?': type('string | null').describe(
          'Gets or sets the message callback url.',
        ),
        'PlayableMediaTypes?': type('string[] | null').describe(
          'Gets or sets the list of playable media types.',
        ),
        'SupportedCommands?': type(type(GeneralCommandTypeSchema).array())
          .or('null')
          .describe('Gets or sets the list of supported commands.'),
        'SupportsContentUploading?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports content uploading.',
        ),
        'SupportsMediaControl?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports media control.',
        ),
        'SupportsPersistentIdentifier?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports a persistent identifier.',
        ),
        'SupportsSync?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports sync.',
        ),
      }),
    ),
  postSessionsLogout: oc.route({
    method: 'POST',
    path: '/Sessions/Logout',
    tags: ['Session'],
    summary: 'Reports that a session has ended.',
    successStatus: 204,
    successDescription: 'Session end reported to server.',
  }),
  postSessionsPlaying: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing',
      tags: ['Playstate'],
      summary: 'Reports playback has started within a session.',
      successStatus: 204,
      successDescription: 'Playback start recorded.',
    })
    .input(PlaybackStartInfoSchema),
  postSessionsPlayingPing: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Ping',
      tags: ['Playstate'],
      summary: 'Pings a playback session.',
      successStatus: 204,
      successDescription: 'Playback session pinged.',
    })
    .input(type({ 'playSessionId?': type('string | null').describe('Playback session id.') })),
  postSessionsPlayingProgress: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Progress',
      tags: ['Playstate'],
      summary: 'Reports playback progress within a session.',
      successStatus: 204,
      successDescription: 'Playback progress recorded.',
    })
    .input(PlaybackProgressInfoSchema),
  postSessionsPlayingStopped: oc
    .route({
      method: 'POST',
      path: '/Sessions/Playing/Stopped',
      tags: ['Playstate'],
      summary: 'Reports playback has stopped within a session.',
      successStatus: 204,
      successDescription: 'Playback stop recorded.',
    })
    .input(PlaybackStopInfoSchema),
  postSessionsViewing: oc
    .route({
      method: 'POST',
      path: '/Sessions/Viewing',
      tags: ['Session'],
      summary: 'Reports that a session is viewing an item.',
      successStatus: 204,
      successDescription: 'Session reported to server.',
    })
    .input(
      type({
        'sessionId?': type('string | null').describe('The session id.'),
        itemId: type('string').describe('The item id.'),
      }),
    ),
  postSessionsSessionIdCommand: oc
    .route({
      method: 'POST',
      path: '/Sessions/{sessionId}/Command',
      tags: ['Session'],
      summary: 'Issues a full general command to a client.',
      successStatus: 204,
      successDescription: 'Full general command sent to session.',
    })
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        'Arguments?': type(type({ '[string]': 'string' })).or('null'),
        'ControllingUserId?': type('string.uuid'),
        'Name?': GeneralCommandTypeSchema,
      }),
    ),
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
        sessionId: type('string').describe('The session id.'),
        command: GeneralCommandTypeSchema,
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
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        text: type('string').describe('The message test.'),
        'header?': type('string | null').describe('The message header.'),
        'timeoutMs?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe(
              'The message timeout. If omitted the user will have to confirm viewing the message.',
            ),
        ),
      }),
    ),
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
        sessionId: type('string').describe('The session id.'),
        playCommand: PlayCommandSchema,
        itemIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('The ids of the items to play, comma delimited.'),
        'startPositionTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('The starting position of the first item.'),
        ),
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
        sessionId: type('string').describe('The session id.'),
        command: PlaystateCommandSchema,
        'seekPositionTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('The optional position ticks.'),
        ),
        'controllingUserId?': type('string | null').describe('The optional controlling user id.'),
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
        sessionId: type('string').describe('The session id.'),
        command: GeneralCommandTypeSchema,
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
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    ),
  deleteSessionsSessionIdUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/Sessions/{sessionId}/User/{userId}',
      tags: ['Session'],
      summary: 'Removes an additional user from a session.',
      successStatus: 204,
      successDescription: 'User removed from session.',
    })
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    ),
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
        sessionId: type('string').describe('The session Id.'),
        itemType: type('string').describe('The type of item to browse to.'),
        itemId: type('string').describe('The Id of the item.'),
        itemName: type('string').describe('The name of the item.'),
      }),
    ),
  getShowsNextUp: oc
    .route({
      method: 'GET',
      path: '/Shows/NextUp',
      tags: ['TvShows'],
      summary: 'Gets a list of next up episodes.',
      successDescription: 'Success',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'The user id of the user to get the next up episodes for.',
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'seriesId?': type('string | null').describe('Optional. Filter by series id.'),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'enableImges?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to enable the total records count. Defaults to true.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsUpcoming: oc
    .route({
      method: 'GET',
      path: '/Shows/Upcoming',
      tags: ['TvShows'],
      summary: 'Gets a list of upcoming episodes.',
      successDescription: 'Success',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'The user id of the user to get the upcoming episodes for.',
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'enableImges?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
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
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Exclude artist ids.'),
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsSeriesIdEpisodes: oc
    .route({
      method: 'GET',
      path: '/Shows/{seriesId}/Episodes',
      tags: ['TvShows'],
      summary: 'Gets episodes for a tv season.',
      successDescription: 'Success',
    })
    .input(
      type({
        seriesId: type('string.uuid').describe('The series id.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
        'season?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional filter by season number.'),
        ),
        'seasonId?': type('string.uuid | null').describe('Optional. Filter by season id.'),
        'isMissing?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by items that are missing episodes or not.'),
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'startItemId?': type('string.uuid | null').describe(
          'Optional. Skip through the list until a given item is found.',
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getShowsSeriesIdSeasons: oc
    .route({
      method: 'GET',
      path: '/Shows/{seriesId}/Seasons',
      tags: ['TvShows'],
      summary: 'Gets seasons for a tv series.',
      successDescription: 'Success',
    })
    .input(
      type({
        seriesId: type('string.uuid').describe('The series id.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
        'isSpecialSeason?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by special season.'),
        ),
        'isMissing?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by items that are missing episodes or not.'),
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getSongsIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Songs/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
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
      successDescription: 'Initial startup wizard configuration retrieved.',
    })
    .output(StartupConfigurationDtoSchema),
  postStartupConfiguration: oc
    .route({
      method: 'POST',
      path: '/Startup/Configuration',
      tags: ['Startup'],
      summary: 'Sets the initial startup wizard configuration.',
      successStatus: 204,
      successDescription: 'Configuration saved.',
    })
    .input(StartupConfigurationDtoSchema),
  getStartupFirstUser: oc
    .route({
      method: 'GET',
      path: '/Startup/FirstUser',
      tags: ['Startup'],
      summary: 'Gets the first user.',
      successDescription: 'Initial user retrieved.',
    })
    .output(StartupUserDtoSchema),
  postStartupRemoteAccess: oc
    .route({
      method: 'POST',
      path: '/Startup/RemoteAccess',
      tags: ['Startup'],
      summary: 'Sets remote access and UPnP.',
      successStatus: 204,
      successDescription: 'Configuration saved.',
    })
    .input(StartupRemoteAccessDtoSchema),
  getStartupUser: oc
    .route({
      method: 'GET',
      path: '/Startup/User',
      tags: ['Startup'],
      summary: 'Gets the first user.',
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
    .input(StartupUserDtoSchema),
  getStudios: oc
    .route({
      method: 'GET',
      path: '/Studios',
      tags: ['Studios'],
      summary: 'Gets all studios from a given item, folder, or the entire library.',
      successDescription: 'Studios returned.',
    })
    .input(
      type({
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'searchTerm?': type('string | null').describe('Optional. Search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getStudiosName: oc
    .route({
      method: 'GET',
      path: '/Studios/{name}',
      tags: ['Studios'],
      summary: 'Gets a studio by name.',
      successDescription: 'Studio returned.',
    })
    .input(
      type({
        name: type('string').describe('Studio name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema),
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
        name: type('string').describe('Studio name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Image index.'),
        ),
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
        name: type('string').describe('Studio name.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
  postSyncPlayBuffering: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Buffering',
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is buffering.',
      successStatus: 204,
      successDescription: 'Group state update sent to all group members.',
    })
    .input(BufferRequestDtoSchema),
  postSyncPlayJoin: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Join',
      tags: ['SyncPlay'],
      summary: 'Join an existing SyncPlay group.',
      successStatus: 204,
      successDescription: 'Group join successful.',
    })
    .input(JoinGroupRequestDtoSchema),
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
    .input(MovePlaylistItemRequestDtoSchema),
  postSyncPlayNew: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/New',
      tags: ['SyncPlay'],
      summary: 'Create a new SyncPlay group.',
      successStatus: 204,
      successDescription: 'New group created.',
    })
    .input(NewGroupRequestDtoSchema),
  postSyncPlayNextItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/NextItem',
      tags: ['SyncPlay'],
      summary: 'Request next item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Next item update sent to all group members.',
    })
    .input(NextItemRequestDtoSchema),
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
    .input(PingRequestDtoSchema),
  postSyncPlayPreviousItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/PreviousItem',
      tags: ['SyncPlay'],
      summary: 'Request previous item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Previous item update sent to all group members.',
    })
    .input(PreviousItemRequestDtoSchema),
  postSyncPlayQueue: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Queue',
      tags: ['SyncPlay'],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(QueueRequestDtoSchema),
  postSyncPlayReady: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Ready',
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      successStatus: 204,
      successDescription: 'Group state update sent to all group members.',
    })
    .input(ReadyRequestDtoSchema),
  postSyncPlayRemoveFromPlaylist: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/RemoveFromPlaylist',
      tags: ['SyncPlay'],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(RemoveFromPlaylistRequestDtoSchema),
  postSyncPlaySeek: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/Seek',
      tags: ['SyncPlay'],
      summary: 'Request seek in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Seek update sent to all group members.',
    })
    .input(SeekRequestDtoSchema),
  postSyncPlaySetIgnoreWait: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetIgnoreWait',
      tags: ['SyncPlay'],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      successStatus: 204,
      successDescription: 'Member state updated.',
    })
    .input(IgnoreWaitRequestDtoSchema),
  postSyncPlaySetNewQueue: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetNewQueue',
      tags: ['SyncPlay'],
      summary: 'Request to set new playlist in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(PlayRequestDtoSchema),
  postSyncPlaySetPlaylistItem: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetPlaylistItem',
      tags: ['SyncPlay'],
      summary: 'Request to change playlist item in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Queue update sent to all group members.',
    })
    .input(SetPlaylistItemRequestDtoSchema),
  postSyncPlaySetRepeatMode: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetRepeatMode',
      tags: ['SyncPlay'],
      summary: 'Request to set repeat mode in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Play queue update sent to all group members.',
    })
    .input(SetRepeatModeRequestDtoSchema),
  postSyncPlaySetShuffleMode: oc
    .route({
      method: 'POST',
      path: '/SyncPlay/SetShuffleMode',
      tags: ['SyncPlay'],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      successStatus: 204,
      successDescription: 'Play queue update sent to all group members.',
    })
    .input(SetShuffleModeRequestDtoSchema),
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
  getSystemActivityLogEntries: oc
    .route({
      method: 'GET',
      path: '/System/ActivityLog/Entries',
      tags: ['ActivityLog'],
      summary: 'Gets activity log entries.',
      successDescription: 'Activity log returned.',
    })
    .input(
      type({
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'minDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum date. Format = ISO.'),
        'hasUserId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter log entries if it has user id, or not.'),
        ),
      }),
    )
    .output(ActivityLogEntryQueryResultSchema),
  getSystemConfiguration: oc
    .route({
      method: 'GET',
      path: '/System/Configuration',
      tags: ['Configuration'],
      summary: 'Gets application configuration.',
      successDescription: 'Application configuration returned.',
    })
    .output(ServerConfigurationSchema),
  postSystemConfiguration: oc
    .route({
      method: 'POST',
      path: '/System/Configuration',
      tags: ['Configuration'],
      summary: 'Updates application configuration.',
      successStatus: 204,
      successDescription: 'Configuration updated.',
    })
    .input(ServerConfigurationSchema),
  getSystemConfigurationMetadataOptionsDefault: oc
    .route({
      method: 'GET',
      path: '/System/Configuration/MetadataOptions/Default',
      tags: ['Configuration'],
      summary: 'Gets a default MetadataOptions object.',
      successDescription: 'Metadata options returned.',
    })
    .output(MetadataOptionsSchema),
  getSystemConfigurationKey: oc
    .route({
      method: 'GET',
      path: '/System/Configuration/{key}',
      tags: ['Configuration'],
      summary: 'Gets a named configuration.',
      successDescription: 'Configuration returned.',
    })
    .input(type({ key: type('string').describe('Configuration key.') }))
    .output(type('File')),
  postSystemConfigurationKey: oc
    .route({
      method: 'POST',
      path: '/System/Configuration/{key}',
      tags: ['Configuration'],
      summary: 'Updates named configuration.',
      successStatus: 204,
      successDescription: 'Named configuration updated.',
    })
    .input(type({ key: type('string').describe('Configuration key.') })),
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
    .input(type({ name: type('string').describe('The name of the log file to get.') })),
  postSystemMediaEncoderPath: oc
    .route({
      method: 'POST',
      path: '/System/MediaEncoder/Path',
      tags: ['Configuration'],
      summary: 'Updates the path to the media encoder.',
      successStatus: 204,
      successDescription: 'Media encoder path updated.',
    })
    .input(MediaEncoderPathDtoSchema),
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
  getSystemWakeOnLanInfo: oc
    .route({
      method: 'GET',
      path: '/System/WakeOnLanInfo',
      tags: ['System'],
      summary: 'Gets wake on lan information.',
      successDescription: 'Information retrieved.',
    })
    .output(type(WakeOnLanInfoSchema).array()),
  getTrailers: oc
    .route({
      method: 'GET',
      path: '/Trailers',
      tags: ['Trailers'],
      summary: 'Finds movies and trailers similar to a given trailer.',
      successDescription: 'Success',
    })
    .input(
      type({
        'userId?': type('string.uuid | null').describe('The user id.'),
        'maxOfficialRating?': type('string | null').describe(
          'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'hasThemeSong?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with theme songs.'),
        ),
        'hasThemeVideo?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with theme videos.'),
        ),
        'hasSubtitles?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with subtitles.'),
        ),
        'hasSpecialFeature?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with special features.'),
        ),
        'hasTrailer?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with trailers.'),
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'parentIndexNumber?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional filter by parent index number.'),
        ),
        'hasParentalRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have or do not have a parental rating.'),
        ),
        'isHd?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are HD or not.'),
        ),
        'is4K?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are 4K or not.'),
        ),
        'locationTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(LocationTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
            ),
        ),
        'excludeLocationTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(LocationTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
            ),
        ),
        'isMissing?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are missing episodes or not.'),
        ),
        'isUnaired?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are unaired episodes or not.'),
        ),
        'minCommunityRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum community rating.'),
        ),
        'minCriticRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum critic rating.'),
        ),
        'minPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere date. Format = ISO.'),
        'minDateLastSaved?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date. Format = ISO.'),
        'minDateLastSavedForUser?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date for the current user. Format = ISO.'),
        'maxPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere date. Format = ISO.'),
        'hasOverview?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have an overview or not.'),
        ),
        'hasImdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have an imdb id or not.'),
        ),
        'hasTmdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have a tmdb id or not.'),
        ),
        'hasTvdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have a tvdb id or not.'),
        ),
        'excludeItemIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
            ),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'recursive?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            ),
        ),
        'searchTerm?': type('string | null').describe('Optional. Filter based on a search term.'),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            ),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'imageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            ),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'isPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are played, or not.'),
        ),
        'genres?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            ),
        ),
        'officialRatings?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            ),
        ),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            ),
        ),
        'years?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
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
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            ),
        ),
        'personTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'studios?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            ),
        ),
        'artists?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
            ),
        ),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
            ),
        ),
        'artistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            ),
        ),
        'albumArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            ),
        ),
        'contributingArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            ),
        ),
        'albums?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
            ),
        ),
        'albumIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
            ),
        ),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            ),
        ),
        'videoTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
            ),
        ),
        'minOfficialRating?': type('string | null').describe(
          'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'isLocked?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are locked.'),
        ),
        'isPlaceHolder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are placeholders.'),
        ),
        'hasOfficialRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have official ratings.'),
        ),
        'collapseBoxSetItems?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to hide items behind their boxsets.'),
        ),
        'minWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the minimum width of the item.'),
        ),
        'minHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the minimum height of the item.'),
        ),
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the maximum width of the item.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the maximum height of the item.'),
        ),
        'is3D?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are 3D, or not.'),
        ),
        'seriesStatus?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SeriesStatusSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional filter by Series Status. Allows multiple, comma delimited.'),
        ),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'studioIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            ),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            ),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Enable the total record count.'),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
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
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Exclude artist ids.'),
        ),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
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
        'isHidden?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by IsHidden=true or false.'),
        ),
        'isDisabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by IsDisabled=true or false.'),
        ),
      }),
    )
    .output(type(UserDtoSchema).array()),
  postUsersAuthenticateByName: oc
    .route({
      method: 'POST',
      path: '/Users/AuthenticateByName',
      tags: ['User'],
      summary: 'Authenticates a user by name.',
      successDescription: 'User authenticated.',
    })
    .input(AuthenticateUserByNameSchema)
    .output(AuthenticationResultSchema),
  postUsersAuthenticateWithQuickConnect: oc
    .route({
      method: 'POST',
      path: '/Users/AuthenticateWithQuickConnect',
      tags: ['User'],
      summary: 'Authenticates a user with quick connect.',
      successDescription: 'User authenticated.',
    })
    .input(QuickConnectDtoSchema)
    .output(AuthenticationResultSchema),
  postUsersForgotPassword: oc
    .route({
      method: 'POST',
      path: '/Users/ForgotPassword',
      tags: ['User'],
      summary: 'Initiates the forgot password process for a local user.',
      successDescription: 'Password reset process started.',
    })
    .input(ForgotPasswordDtoSchema)
    .output(ForgotPasswordResultSchema),
  postUsersForgotPasswordPin: oc
    .route({
      method: 'POST',
      path: '/Users/ForgotPassword/Pin',
      tags: ['User'],
      summary: 'Redeems a forgot password pin.',
      successDescription: 'Pin reset process started.',
    })
    .input(type('string | null').describe('The pin.'))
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
    .input(CreateUserByNameSchema)
    .output(UserDtoSchema),
  getUsersPublic: oc
    .route({
      method: 'GET',
      path: '/Users/Public',
      tags: ['User'],
      summary: 'Gets a list of publicly visible users for display on a login screen.',
      successDescription: 'Public users returned.',
    })
    .output(type(UserDtoSchema).array()),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Gets a user by Id.',
      successDescription: 'User returned.',
    })
    .input(type({ userId: type('string.uuid').describe('The user id.') }))
    .output(UserDtoSchema),
  postUsersUserId: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Updates a user.',
      successStatus: 204,
      successDescription: 'User updated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'Configuration?': UserConfigurationSchema,
        'EnableAutoLogin?': type('boolean | null').describe(
          'Gets or sets whether async login is enabled or not.',
        ),
        'HasConfiguredEasyPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance has configured easy password.',
        ),
        'HasConfiguredPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance has configured password.',
        ),
        'HasPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance has password.',
        ),
        'Id?': type('string.uuid').describe('Gets or sets the id.'),
        'LastActivityDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the last activity date.'),
        'LastLoginDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the last login date.'),
        'Name?': type('string | null').describe('Gets or sets the name.'),
        'Policy?': UserPolicySchema,
        'PrimaryImageAspectRatio?': type('number | null').describe(
          'Gets or sets the primary image aspect ratio.',
        ),
        'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ServerName?': type('string | null').describe(
          'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
        ),
      }),
    ),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Deletes a user.',
      successStatus: 204,
      successDescription: 'User deleted.',
    })
    .input(type({ userId: type('string.uuid').describe('The user id.') })),
  postUsersUserIdAuthenticate: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Authenticate',
      tags: ['User'],
      summary: 'Authenticates a user.',
      successDescription: 'User authenticated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        pw: type('string').describe('The password as plain text.'),
        'password?': type('string | null').describe('The password sha1-hash.'),
      }),
    )
    .output(AuthenticationResultSchema),
  postUsersUserIdConfiguration: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Configuration',
      tags: ['User'],
      summary: 'Updates a user configuration.',
      successStatus: 204,
      successDescription: 'User configuration updated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'AudioLanguagePreference?': type('string | null').describe(
          'Gets or sets the audio language preference.',
        ),
        'DisplayCollectionsView?': type('boolean'),
        'DisplayMissingEpisodes?': type('boolean'),
        'EnableLocalPassword?': type('boolean'),
        'EnableNextEpisodeAutoPlay?': type('boolean'),
        'GroupedFolders?': type('string[] | null'),
        'HidePlayedInLatest?': type('boolean'),
        'LatestItemsExcludes?': type('string[] | null'),
        'MyMediaExcludes?': type('string[] | null'),
        'OrderedViews?': type('string[] | null'),
        'PlayDefaultAudioTrack?': type('boolean').describe(
          'Gets or sets a value indicating whether [play default audio track].',
        ),
        'RememberAudioSelections?': type('boolean'),
        'RememberSubtitleSelections?': type('boolean'),
        'SubtitleLanguagePreference?': type('string | null').describe(
          'Gets or sets the subtitle language preference.',
        ),
        'SubtitleMode?': SubtitlePlaybackModeSchema,
      }),
    ),
  postUsersUserIdEasyPassword: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/EasyPassword',
      tags: ['User'],
      summary: "Updates a user's easy password.",
      successStatus: 204,
      successDescription: 'Password successfully reset.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'NewPassword?': type('string | null').describe(
          'Gets or sets the new sha1-hashed password.',
        ),
        'NewPw?': type('string | null').describe('Gets or sets the new password.'),
        'ResetPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether to reset the password.',
        ),
      }),
    ),
  postUsersUserIdFavoriteItemsItemId: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/FavoriteItems/{itemId}',
      tags: ['UserLibrary'],
      summary: 'Marks an item as a favorite.',
      successDescription: 'Item marked as favorite.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema),
  deleteUsersUserIdFavoriteItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}/FavoriteItems/{itemId}',
      tags: ['UserLibrary'],
      summary: 'Unmarks item as a favorite.',
      successDescription: 'Item unmarked as favorite.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema),
  getUsersUserIdGroupingOptions: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/GroupingOptions',
      tags: ['UserViews'],
      summary: 'Get user view grouping options.',
      successDescription: 'User view grouping options returned.',
    })
    .input(type({ userId: type('string.uuid').describe('User id.') }))
    .output(type(SpecialViewOptionDtoSchema).array()),
  getUsersUserIdImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Get user profile image.',
      successDescription: 'Image stream returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Image index.'),
        ),
      }),
    ),
  postUsersUserIdImagesImageType: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Sets the user image.',
      successStatus: 204,
      successDescription: 'Image updated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        'index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('(Unused) Image index.'),
        ),
      }),
    ),
  deleteUsersUserIdImagesImageType: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}/Images/{imageType}',
      tags: ['Image'],
      summary: "Delete the user's image.",
      successStatus: 204,
      successDescription: 'Image deleted.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        'index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('(Unused) Image index.'),
        ),
      }),
    ),
  getUsersUserIdImagesImageTypeImageIndex: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Images/{imageType}/{imageIndex}',
      tags: ['Image'],
      summary: 'Get user profile image.',
      successDescription: 'Image stream returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Image index.'),
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image width to return.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum image height to return.'),
        ),
        'percentPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional. Percent to render for the percent played overlay.'),
        ),
        'unplayedCount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Unplayed count overlay to render.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image width to return.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The fixed image height to return.'),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
        ),
        'cropWhitespace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
        ),
        'addPlayedIndicator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Add a played indicator.'),
        ),
        'blur?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Blur image.'),
        ),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    ),
  postUsersUserIdImagesImageTypeIndex: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Images/{imageType}/{index}',
      tags: ['Image'],
      summary: 'Sets the user image.',
      successStatus: 204,
      successDescription: 'Image updated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('(Unused) Image index.'),
      }),
    ),
  deleteUsersUserIdImagesImageTypeIndex: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}/Images/{imageType}/{index}',
      tags: ['Image'],
      summary: "Delete the user's image.",
      successStatus: 204,
      successDescription: 'Image deleted.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User Id.'),
        imageType: ImageTypeSchema,
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('(Unused) Image index.'),
      }),
    ),
  getUsersUserIdItems: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items',
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      successDescription: 'Success',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id supplied as query parameter.'),
        'maxOfficialRating?': type('string | null').describe(
          'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'hasThemeSong?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with theme songs.'),
        ),
        'hasThemeVideo?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with theme videos.'),
        ),
        'hasSubtitles?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with subtitles.'),
        ),
        'hasSpecialFeature?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with special features.'),
        ),
        'hasTrailer?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items with trailers.'),
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'parentIndexNumber?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional filter by parent index number.'),
        ),
        'hasParentalRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have or do not have a parental rating.'),
        ),
        'isHd?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are HD or not.'),
        ),
        'is4K?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are 4K or not.'),
        ),
        'locationTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(LocationTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
            ),
        ),
        'excludeLocationTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(LocationTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
            ),
        ),
        'isMissing?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are missing episodes or not.'),
        ),
        'isUnaired?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are unaired episodes or not.'),
        ),
        'minCommunityRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum community rating.'),
        ),
        'minCriticRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          )
            .or('null')
            .describe('Optional filter by minimum critic rating.'),
        ),
        'minPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere date. Format = ISO.'),
        'minDateLastSaved?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date. Format = ISO.'),
        'minDateLastSavedForUser?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date for the current user. Format = ISO.'),
        'maxPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere date. Format = ISO.'),
        'hasOverview?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have an overview or not.'),
        ),
        'hasImdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have an imdb id or not.'),
        ),
        'hasTmdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have a tmdb id or not.'),
        ),
        'hasTvdbId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have a tvdb id or not.'),
        ),
        'excludeItemIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
            ),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'recursive?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            ),
        ),
        'searchTerm?': type('string | null').describe('Optional. Filter based on a search term.'),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
            ),
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            ),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are marked as favorite, or not.'),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'imageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            ),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'isPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are played, or not.'),
        ),
        'genres?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
            ),
        ),
        'officialRatings?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
            ),
        ),
        'tags?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
            ),
        ),
        'years?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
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
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
            ),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional, the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            ),
        ),
        'personTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
        ),
        'studios?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
            ),
        ),
        'artists?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
            ),
        ),
        'excludeArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
            ),
        ),
        'artistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            ),
        ),
        'albumArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            ),
        ),
        'contributingArtistIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            ),
        ),
        'albums?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
            ),
        ),
        'albumIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
            ),
        ),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            ),
        ),
        'videoTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(VideoTypeSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
            ),
        ),
        'minOfficialRating?': type('string | null').describe(
          'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'isLocked?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are locked.'),
        ),
        'isPlaceHolder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are placeholders.'),
        ),
        'hasOfficialRating?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that have official ratings.'),
        ),
        'collapseBoxSetItems?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to hide items behind their boxsets.'),
        ),
        'minWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the minimum width of the item.'),
        ),
        'minHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the minimum height of the item.'),
        ),
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the maximum width of the item.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Filter by the maximum height of the item.'),
        ),
        'is3D?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter by items that are 3D, or not.'),
        ),
        'seriesStatus?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(SeriesStatusSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional filter by Series Status. Allows multiple, comma delimeted.'),
        ),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'studioIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
            ),
        ),
        'genreIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
            ),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Enable the total record count.'),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional, include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getUsersUserIdItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/Latest',
      tags: ['UserLibrary'],
      summary: 'Gets latest media.',
      successDescription: 'Latest media returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'isPlayed?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Filter by items that are played, or not.'),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. include image information in output.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. the max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. include user data.'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Return item limit.'),
        'groupItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not to group items into a parent container.'),
      }),
    )
    .output(type(BaseItemDtoSchema).array()),
  getUsersUserIdItemsResume: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/Resume',
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      successDescription: 'Items returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The start index.'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The item limit.'),
        ),
        'searchTerm?': type('string | null').describe('The search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional. Filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            ),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Enable the total record count.'),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getUsersUserIdItemsRoot: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/Root',
      tags: ['UserLibrary'],
      summary: "Gets the root folder from a user's library.",
      successDescription: 'Root folder returned.',
    })
    .input(type({ userId: type('string.uuid').describe('User id.') }))
    .output(BaseItemDtoSchema),
  getUsersUserIdItemsItemId: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/{itemId}',
      tags: ['UserLibrary'],
      summary: "Gets an item from a user's library.",
      successDescription: 'Item returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(BaseItemDtoSchema),
  getUsersUserIdItemsItemIdIntros: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/{itemId}/Intros',
      tags: ['UserLibrary'],
      summary: 'Gets intros to play before the main media item plays.',
      successDescription: 'Intros returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getUsersUserIdItemsItemIdLocalTrailers: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/{itemId}/LocalTrailers',
      tags: ['UserLibrary'],
      summary: 'Gets local trailers for an item.',
      successDescription:
        "An Microsoft.AspNetCore.Mvc.OkResult containing the item's local trailers.",
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(type(BaseItemDtoSchema).array()),
  postUsersUserIdItemsItemIdRating: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Items/{itemId}/Rating',
      tags: ['UserLibrary'],
      summary: "Updates a user's rating for an item.",
      successDescription: 'Item rating updated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'likes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
            ),
        ),
      }),
    )
    .output(UserItemDataDtoSchema),
  deleteUsersUserIdItemsItemIdRating: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}/Items/{itemId}/Rating',
      tags: ['UserLibrary'],
      summary: "Deletes a user's saved personal rating for an item.",
      successDescription: 'Personal rating removed.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema),
  getUsersUserIdItemsItemIdSpecialFeatures: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/{itemId}/SpecialFeatures',
      tags: ['UserLibrary'],
      summary: 'Gets special features for an item.',
      successDescription: 'Special features returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(type(BaseItemDtoSchema).array()),
  postUsersUserIdPassword: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Password',
      tags: ['User'],
      summary: "Updates a user's password.",
      successStatus: 204,
      successDescription: 'Password successfully reset.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'CurrentPassword?': type('string | null').describe(
          'Gets or sets the current sha1-hashed password.',
        ),
        'CurrentPw?': type('string | null').describe(
          'Gets or sets the current plain text password.',
        ),
        'NewPw?': type('string | null').describe('Gets or sets the new plain text password.'),
        'ResetPassword?': type('boolean').describe(
          'Gets or sets a value indicating whether to reset the password.',
        ),
      }),
    ),
  postUsersUserIdPlayedItemsItemId: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/PlayedItems/{itemId}',
      tags: ['Playstate'],
      summary: 'Marks an item as played for user.',
      successDescription: 'Item marked as played.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'datePlayed?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The date the item was played.'),
      }),
    )
    .output(UserItemDataDtoSchema),
  deleteUsersUserIdPlayedItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}/PlayedItems/{itemId}',
      tags: ['Playstate'],
      summary: 'Marks an item as unplayed for user.',
      successDescription: 'Item marked as unplayed.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
      }),
    )
    .output(UserItemDataDtoSchema),
  postUsersUserIdPlayingItemsItemId: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/PlayingItems/{itemId}',
      tags: ['Playstate'],
      summary: 'Reports that a user has begun playing an item.',
      successStatus: 204,
      successDescription: 'Play start recorded.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The audio stream index.'),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The subtitle stream index.'),
        ),
        'playMethod?': PlayMethodSchema,
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'canSeek?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the client can seek.'),
      }),
    ),
  deleteUsersUserIdPlayingItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/Users/{userId}/PlayingItems/{itemId}',
      tags: ['Playstate'],
      summary: 'Reports that a user has stopped playing an item.',
      successStatus: 204,
      successDescription: 'Playback stop recorded.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
        'nextMediaType?': type('string | null').describe('The next media type that will play.'),
        'positionTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe(
              'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
            ),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
      }),
    ),
  postUsersUserIdPlayingItemsItemIdProgress: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/PlayingItems/{itemId}/Progress',
      tags: ['Playstate'],
      summary: "Reports a user's playback progress.",
      successStatus: 204,
      successDescription: 'Play progress recorded.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        itemId: type('string.uuid').describe('Item id.'),
        'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
        'positionTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. The current position, in ticks. 1 tick = 10000 ms.'),
        ),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The audio stream index.'),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The subtitle stream index.'),
        ),
        'volumeLevel?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Scale of 0-100.'),
        ),
        'playMethod?': PlayMethodSchema,
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'repeatMode?': RepeatModeSchema,
        'isPaused?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the player is paused.'),
        'isMuted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the player is muted.'),
      }),
    ),
  postUsersUserIdPolicy: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Policy',
      tags: ['User'],
      summary: 'Updates a user policy.',
      successStatus: 204,
      successDescription: 'User policy updated.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'AccessSchedules?': type(type(AccessScheduleSchema).array()).or('null'),
        'AuthenticationProviderId?': type('string | null'),
        'BlockUnratedItems?': type(type(UnratedItemSchema).array()).or('null'),
        'BlockedChannels?': type('string.uuid[] | null'),
        'BlockedMediaFolders?': type('string.uuid[] | null'),
        'BlockedTags?': type('string[] | null'),
        'EnableAllChannels?': type('boolean'),
        'EnableAllDevices?': type('boolean'),
        'EnableAllFolders?': type('boolean'),
        'EnableAudioPlaybackTranscoding?': type('boolean'),
        'EnableContentDeletion?': type('boolean'),
        'EnableContentDeletionFromFolders?': type('string[] | null'),
        'EnableContentDownloading?': type('boolean'),
        'EnableLiveTvAccess?': type('boolean'),
        'EnableLiveTvManagement?': type('boolean'),
        'EnableMediaConversion?': type('boolean'),
        'EnableMediaPlayback?': type('boolean'),
        'EnablePlaybackRemuxing?': type('boolean'),
        'EnablePublicSharing?': type('boolean'),
        'EnableRemoteAccess?': type('boolean'),
        'EnableRemoteControlOfOtherUsers?': type('boolean'),
        'EnableSharedDeviceControl?': type('boolean'),
        'EnableSyncTranscoding?': type('boolean').describe(
          'Gets or sets a value indicating whether [enable synchronize].',
        ),
        'EnableUserPreferenceAccess?': type('boolean'),
        'EnableVideoPlaybackTranscoding?': type('boolean'),
        'EnabledChannels?': type('string.uuid[] | null'),
        'EnabledDevices?': type('string[] | null'),
        'EnabledFolders?': type('string.uuid[] | null'),
        'ForceRemoteSourceTranscoding?': type('boolean'),
        'InvalidLoginAttemptCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'IsAdministrator?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is administrator.',
        ),
        'IsDisabled?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is disabled.',
        ),
        'IsHidden?': type('boolean').describe(
          'Gets or sets a value indicating whether this instance is hidden.',
        ),
        'LoginAttemptsBeforeLockout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'MaxActiveSessions?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'MaxParentalRating?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max parental rating.'),
        'PasswordResetProviderId?': type('string | null'),
        'RemoteClientBitrateLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'SyncPlayAccess?': SyncPlayUserAccessTypeSchema,
      }),
    ),
  getUsersUserIdSuggestions: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Suggestions',
      tags: ['Suggestions'],
      summary: 'Gets suggestions.',
      successDescription: 'Suggestions returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('The user id.'),
        'mediaType?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The media types.'),
        ),
        'type?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The type.'),
        ),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The start index.'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit.'),
        ),
        'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to enable the total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getUsersUserIdViews: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Views',
      tags: ['UserViews'],
      summary: 'Get user views.',
      successDescription: 'User views returned.',
    })
    .input(
      type({
        userId: type('string.uuid').describe('User id.'),
        'includeExternalContent?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to include external views such as channels or live tv.'),
        ),
        'presetViews?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Preset views.'),
        ),
        'includeHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not to include hidden content.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  deleteVideosActiveEncodings: oc
    .route({
      method: 'DELETE',
      path: '/Videos/ActiveEncodings',
      tags: ['HlsSegment'],
      summary: 'Stops an active encoding.',
      successStatus: 204,
      successDescription: 'Encoding stopped successfully.',
    })
    .input(
      type({
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
      }),
    ),
  postVideosMergeVersions: oc
    .route({
      method: 'POST',
      path: '/Videos/MergeVersions',
      tags: ['Videos'],
      summary: 'Merges videos into a single record.',
      successStatus: 204,
      successDescription: 'Videos merged.',
    })
    .input(
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item id list. This allows multiple, comma delimited.'),
      }),
    ),
  getVideosItemIdAdditionalParts: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/AdditionalParts',
      tags: ['Videos'],
      summary: 'Gets additional parts for a video.',
      successDescription: 'Additional parts returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  deleteVideosItemIdAlternateSources: oc
    .route({
      method: 'DELETE',
      path: '/Videos/{itemId}/AlternateSources',
      tags: ['Videos'],
      summary: 'Removes alternate video sources.',
      successStatus: 204,
      successDescription: 'Alternate sources deleted.',
    })
    .input(type({ itemId: type('string.uuid').describe('The item id.') })),
  postVideosItemIdSubtitles: oc
    .route({
      method: 'POST',
      path: '/Videos/{itemId}/Subtitles',
      tags: ['Subtitle'],
      summary: 'Upload an external subtitle file.',
      successStatus: 204,
      successDescription: 'Subtitle uploaded.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item the subtitle belongs to.'),
        Data: type('string').describe('Gets or sets the subtitle data.'),
        Format: type('string').describe('Gets or sets the subtitle format.'),
        IsForced: type('boolean').describe(
          'Gets or sets a value indicating whether the subtitle is forced.',
        ),
        Language: type('string').describe('Gets or sets the subtitle language.'),
      }),
    ),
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
        itemId: type('string.uuid').describe('The item id.'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The index of the subtitle file.'),
      }),
    ),
  getVideosItemIdHlsPlaylistIdStreamM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/hls/{playlistId}/stream.m3u8',
      tags: ['HlsSegment'],
      summary: 'Gets a hls video playlist.',
      successDescription: 'Hls video playlist returned.',
    })
    .input(
      type({
        itemId: type('string').describe('The video id.'),
        playlistId: type('string').describe('The playlist id.'),
      }),
    ),
  getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainer: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/hls/{playlistId}/{segmentId}.{segmentContainer}',
      tags: ['HlsSegment'],
      summary: 'Gets a hls video segment.',
      successDescription: 'Hls video segment returned.',
    })
    .input(
      type({
        itemId: type('string').describe('The item id.'),
        playlistId: type('string').describe('The playlist id.'),
        segmentId: type('string').describe('The segment id.'),
        segmentContainer: type('string').describe('The segment container.'),
      }),
    ),
  getVideosItemIdHls1PlaylistIdSegmentIdContainer: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/hls1/{playlistId}/{segmentId}.{container}',
      tags: ['DynamicHls'],
      summary: 'Gets a video stream using HTTP live streaming.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        playlistId: type('string').describe('The playlist id.'),
        segmentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The segment id.'),
        container: type('string').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment lenght.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getVideosItemIdLiveM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/live.m3u8',
      tags: ['VideoHls'],
      summary: 'Gets a hls live stream.',
      successDescription: 'Hls live stream retrieved.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('string | null').describe('The audio container.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment lenght.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
        'maxWidth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max width.'),
        ),
        'maxHeight?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max height.'),
        ),
        'enableSubtitlesInManifest?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable subtitles in the manifest.'),
        ),
      }),
    ),
  getVideosItemIdMainM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/main.m3u8',
      tags: ['DynamicHls'],
      summary: 'Gets a video stream using HTTP live streaming.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getVideosItemIdMasterM3u8: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/master.m3u8',
      tags: ['DynamicHls'],
      summary: 'Gets a video hls playlist stream.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        mediaSourceId: type('string').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
        'enableAdaptiveBitrateStreaming?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable adaptive bitrate streaming.'),
      }),
    ),
  getVideosItemIdStream: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/stream',
      tags: ['Videos'],
      summary: 'Gets a video stream.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'container?': type('string | null').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment length.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamorphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormat: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/Stream.{format}',
      tags: ['Subtitle'],
      summary: 'Gets subtitles in a specified format.',
      successDescription: 'File returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        mediaSourceId: type('string').describe('The media source id.'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The subtitle stream index.'),
        format: type('string').describe('The format of the returned subtitle.'),
        'endPositionTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. The end position of the subtitle in ticks.'),
        ),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Whether to copy the timestamps.'),
        'addVttTimeMap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Whether to add a VTT time map.'),
        'startPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Optional. The start position of the subtitle in ticks.'),
      }),
    ),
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
        itemId: type('string.uuid').describe('The item id.'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The subtitle stream index.'),
        mediaSourceId: type('string').describe('The media source id.'),
        segmentLength: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The subtitle segment length.'),
      }),
    ),
  getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormat: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/{startPositionTicks}/Stream.{format}',
      tags: ['Subtitle'],
      summary: 'Gets subtitles in a specified format.',
      successDescription: 'File returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        mediaSourceId: type('string').describe('The media source id.'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The subtitle stream index.'),
        startPositionTicks: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Optional. The start position of the subtitle in ticks.'),
        format: type('string').describe('The format of the returned subtitle.'),
        'endPositionTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. The end position of the subtitle in ticks.'),
        ),
        'copyTimestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Whether to copy the timestamps.'),
        'addVttTimeMap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Optional. Whether to add a VTT time map.'),
      }),
    ),
  getVideosItemIdStreamContainer: oc
    .route({
      method: 'GET',
      path: '/Videos/{itemId}/{stream}.{container}',
      tags: ['Videos'],
      summary: 'Gets a video stream.',
      successDescription: 'Video stream returned.',
    })
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        container: type('string').describe(
          'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        ),
        stream: type('string'),
        'static?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
            ),
        ),
        'params?': type('string | null').describe('The streaming parameters.'),
        'tag?': type('string | null').describe('The tag.'),
        'deviceProfileId?': type('string | null').describe(
          'Optional. The dlna device profile id to utilize.',
        ),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'segmentContainer?': type('string | null').describe('The segment container.'),
        'segmentLength?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The segment lenght.'),
        ),
        'minSegments?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The minimum number of segments.'),
        ),
        'mediaSourceId?': type('string | null').describe(
          'The media version id, if playing an alternate version.',
        ),
        'deviceId?': type('string | null').describe(
          'The device id of the client requesting. Used to stop encoding processes when needed.',
        ),
        'audioCodec?': type('string | null').describe(
          "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        ),
        'enableAutoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
            ),
        ),
        'allowVideoStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the video stream url.'),
        ),
        'allowAudioStreamCopy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether or not to allow copying of the audio stream url.'),
        ),
        'breakOnNonKeyFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to break on non key frames.'),
        ),
        'audioSampleRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a specific audio sample rate, e.g. 44100.'),
        ),
        'maxAudioBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum audio bit depth.'),
        ),
        'audioBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'audioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
            ),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. Specify a maximum number of audio channels to encode to, e.g. 2.'),
        ),
        'profile?': type('string | null').describe(
          'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        ),
        'level?': type('string | null').describe(
          'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        ),
        'framerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'maxFramerate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          )
            .or('null')
            .describe(
              'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
            ),
        ),
        'copyTimestamps?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
            ),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.'),
        ),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed horizontal resolution of the encoded video.'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The fixed vertical resolution of the encoded video.'),
        ),
        'videoBitRate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
            ),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
            ),
        ),
        'subtitleMethod?': SubtitleDeliveryMethodSchema,
        'maxRefFrames?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional.'),
        ),
        'maxVideoBitDepth?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum video bit depth.'),
        ),
        'requireAvc?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require avc.'),
        ),
        'deInterlace?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to deinterlace the video.'),
        ),
        'requireNonAnamorphic?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to require a non anamporphic stream.'),
        ),
        'transcodingMaxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of audio channels to transcode.'),
        ),
        'cpuCoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The limit of how many cpu cores to use.'),
        ),
        'liveStreamId?': type('string | null').describe('The live stream id.'),
        'enableMpegtsM2TsMode?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Whether to enable the MpegtsM2Ts mode.'),
        ),
        'videoCodec?': type('string | null').describe(
          "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        ),
        'subtitleCodec?': type('string | null').describe(
          'Optional. Specify a subtitle codec to encode to.',
        ),
        'transcodeReasons?': type('string | null').describe('Optional. The transcoding reason.'),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
            ),
        ),
        'videoStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
            ),
        ),
        'context?': EncodingContextSchema,
        'streamOptions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Optional. The streaming options.'),
        ),
      }),
    ),
  getVideosVideoIdMediaSourceIdAttachmentsIndex: oc
    .route({
      method: 'GET',
      path: '/Videos/{videoId}/{mediaSourceId}/Attachments/{index}',
      tags: ['VideoAttachments'],
      summary: 'Get video attachment.',
      successDescription: 'Attachment retrieved.',
    })
    .input(
      type({
        videoId: type('string.uuid').describe('Video ID.'),
        mediaSourceId: type('string').describe('Media Source ID.'),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Attachment Index.'),
      }),
    ),
  getYears: oc
    .route({
      method: 'GET',
      path: '/Years',
      tags: ['Years'],
      summary: 'Get years.',
      successDescription: 'Year query returned.',
    })
    .input(
      type({
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Skips over a given number of items within the results. Use for paging.'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be excluded based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'Optional. If specified, results will be included based on item type. This allows multiple, comma delimited.',
            ),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Optional. Filter by MediaType. Allows multiple, comma delimited.'),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
        'userId?': type('string.uuid | null').describe('User Id.'),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Search recursively.'),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema),
  getYearsYear: oc
    .route({
      method: 'GET',
      path: '/Years/{year}',
      tags: ['Years'],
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
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The year.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema),
  getWebConfigurationPage: oc
    .route({
      method: 'GET',
      path: '/web/ConfigurationPage',
      tags: ['Dashboard'],
      summary: 'Gets a dashboard configuration page.',
      successDescription: 'ConfigurationPage returned.',
    })
    .input(type({ 'name?': type('string | null').describe('The name of the page.') })),
  getWebConfigurationPages: oc
    .route({
      method: 'GET',
      path: '/web/ConfigurationPages',
      tags: ['Dashboard'],
      summary: 'Gets the configuration pages.',
      successDescription: 'ConfigurationPages returned.',
    })
    .input(
      type({
        'enableInMainMenu?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable in the main menu.'),
        ),
        'pageType?': ConfigurationPageTypeSchema,
      }),
    )
    .output(type(ConfigurationPageInfoSchema).array()),
}
