import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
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
      z.object({
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Search term.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({ description: 'Optional. Specify additional filters to apply.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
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
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Total record count.' })
          .exactOptional(),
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
      z.object({
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Search term.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({ description: 'Optional. Specify additional filters to apply.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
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
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Total record count.' })
          .exactOptional(),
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
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Studio name.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Artist name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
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
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The segment id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .meta({ description: 'The media version id, if playing an alternate version.' }),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
        enableAdaptiveBitrateStreaming: z
          .stringbool()
          .default(true)
          .meta({ description: 'Enable adaptive bitrate streaming.' })
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .nullable()
          .meta({ description: 'The audio container.' })
          .exactOptional(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z.string().meta({ description: 'The audio container.' }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Optional. The audio container.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'Optional. The user id.' }).exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The audio codec to transcode to.' })
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of audio channels.' }),
          )
          .exactOptional(),
        transcodingAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The number of how many audio channels to transcode to.',
              }),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        transcodingContainer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The container to transcode to.' })
          .exactOptional(),
        transcodingProtocol: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding protocol.' })
          .exactOptional(),
        maxAudioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio sample rate.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        enableRemoteMedia: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable remote media.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .stringbool()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        enableRedirection: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to enable redirection. Defaults to true.' })
          .exactOptional(),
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
    .input(
      z.object({
        app: z.string().meta({ description: 'Name of the app using the authentication key.' }),
      }),
    ),
  deleteAuthKeysKey: oc
    .route({
      method: 'DELETE',
      path: '/Auth/Keys/{key}',
      tags: ['ApiKey'],
      summary: 'Remove an api key.',
      successStatus: 204,
      successDescription: 'Api key deleted.',
    })
    .input(z.object({ key: z.string().meta({ description: 'The access token to delete.' }) })),
  getAuthPasswordResetProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/PasswordResetProviders',
      tags: ['Session'],
      summary: 'Get all password reset providers.',
      successDescription: 'Password reset providers retrieved.',
    })
    .output(z.array(NameIdPairSchema)),
  getAuthProviders: oc
    .route({
      method: 'GET',
      path: '/Auth/Providers',
      tags: ['Session'],
      summary: 'Get all auth providers.',
      successDescription: 'Auth providers retrieved.',
    })
    .output(z.array(NameIdPairSchema)),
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
      tags: ['Channels'],
      summary: 'Gets available channels.',
      successDescription: 'Channels returned.',
    })
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({
            description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.',
          })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        supportsLatestItems: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by channels that support getting latest items.',
              }),
          )
          .exactOptional(),
        supportsMediaDeletion: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that support media deletion.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are favorite.' }),
          )
          .exactOptional(),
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
    .output(z.array(ChannelFeaturesSchema)),
  getChannelsItemsLatest: oc
    .route({
      method: 'GET',
      path: '/Channels/Items/Latest',
      tags: ['Channels'],
      summary: 'Gets latest channel items.',
      successDescription: 'Latest channel items returned.',
    })
    .input(
      z.object({
        userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({ description: 'Optional. Specify additional filters to apply.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        channelIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description: "Optional. Specify one or more channel id's, comma delimited.",
              }),
          )
          .exactOptional(),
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
    .input(z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) }))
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
      z.object({
        channelId: z.uuid().meta({ description: 'Channel Id.' }),
        folderId: z.uuid().nullable().meta({ description: 'Optional. Folder Id.' }).exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Sort Order - Ascending,Descending.' })
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({ description: 'Optional. Specify additional filters to apply.' }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the collection.' })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Item Ids to add to the collection.' }),
          )
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Create the collection within a specific folder.' })
          .exactOptional(),
        isLocked: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether or not to lock the new collection.' })
          .exactOptional(),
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
        collectionId: z.uuid().meta({ description: 'The collection id.' }),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item ids, comma delimited.' }),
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
        collectionId: z.uuid().meta({ description: 'The collection id.' }),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item ids, comma delimited.' }),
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
      z.object({
        supportsSync: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Gets or sets a value indicating whether [supports synchronize].',
              }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the user identifier.' })
          .exactOptional(),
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
    .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) })),
  getDevicesInfo: oc
    .route({
      method: 'GET',
      path: '/Devices/Info',
      tags: ['Devices'],
      summary: 'Get info for a device.',
      successDescription: 'Device info retrieved.',
    })
    .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
    .output(DeviceInfoSchema),
  getDevicesOptions: oc
    .route({
      method: 'GET',
      path: '/Devices/Options',
      tags: ['Devices'],
      summary: 'Get options for a device.',
      successDescription: 'Device options retrieved.',
    })
    .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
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
      z.object({
        id: z.string().meta({ description: 'Device Id.' }),
        CustomName: z.string().nullable().exactOptional(),
      }),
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
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
        userId: z.uuid().meta({ description: 'User id.' }),
        client: z.string().meta({ description: 'Client.' }),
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
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
        userId: z.uuid().meta({ description: 'User Id.' }),
        client: z.string().meta({ description: 'Client.' }),
        Client: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the client.' })
          .exactOptional(),
        CustomPrefs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Gets or sets the custom prefs.' })
          .exactOptional(),
        Id: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the user id.' })
          .exactOptional(),
        IndexBy: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the index by.' })
          .exactOptional(),
        PrimaryImageHeight: z
          .int32()
          .meta({ description: 'Gets or sets the height of the primary image.' })
          .exactOptional(),
        PrimaryImageWidth: z
          .int32()
          .meta({ description: 'Gets or sets the width of the primary image.' })
          .exactOptional(),
        RememberIndexing: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [remember indexing].' })
          .exactOptional(),
        RememberSorting: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [remember sorting].' })
          .exactOptional(),
        ScrollDirection: ScrollDirectionSchema.exactOptional(),
        ShowBackdrop: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether to show backdrops on this item.',
          })
          .exactOptional(),
        ShowSidebar: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [show sidebar].' })
          .exactOptional(),
        SortBy: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the sort by.' })
          .exactOptional(),
        SortOrder: SortOrderSchema.exactOptional(),
        ViewType: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the type of the view.' })
          .exactOptional(),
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
    .output(z.array(DeviceProfileInfoSchema)),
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
    .input(z.object({ profileId: z.string().meta({ description: 'Profile Id.' }) }))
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
      z.object({
        profileId: z.string().meta({ description: 'Profile id.' }),
        AlbumArtPn: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the AlbumArtPn.' })
          .exactOptional(),
        CodecProfiles: z
          .array(CodecProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the CodecProfiles.' })
          .exactOptional(),
        ContainerProfiles: z
          .array(ContainerProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the ContainerProfiles.' })
          .exactOptional(),
        DirectPlayProfiles: z
          .array(DirectPlayProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the direct play profiles.' })
          .exactOptional(),
        EnableAlbumArtInDidl: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether EnableAlbumArtInDidl.' })
          .exactOptional(),
        EnableMSMediaReceiverRegistrar: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
          })
          .exactOptional(),
        EnableSingleAlbumArtLimit: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
          })
          .exactOptional(),
        EnableSingleSubtitleLimit: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
          })
          .exactOptional(),
        FriendlyName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the FriendlyName.' })
          .exactOptional(),
        Id: z.string().nullable().meta({ description: 'Gets or sets the Id.' }).exactOptional(),
        Identification: DeviceIdentificationSchema.exactOptional(),
        IgnoreTranscodeByteRangeRequests: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
          })
          .exactOptional(),
        Manufacturer: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the Manufacturer.' })
          .exactOptional(),
        ManufacturerUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ManufacturerUrl.' })
          .exactOptional(),
        MaxAlbumArtHeight: z
          .int32()
          .meta({ description: 'Gets or sets the MaxAlbumArtHeight.' })
          .exactOptional(),
        MaxAlbumArtWidth: z
          .int32()
          .meta({ description: 'Gets or sets the MaxAlbumArtWidth.' })
          .exactOptional(),
        MaxIconHeight: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxIconHeight.' })
          .exactOptional(),
        MaxIconWidth: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxIconWidth.' })
          .exactOptional(),
        MaxStaticBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxStaticBitrate.' })
          .exactOptional(),
        MaxStaticMusicBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxStaticMusicBitrate.' })
          .exactOptional(),
        MaxStreamingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MaxStreamingBitrate.' })
          .exactOptional(),
        ModelDescription: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelDescription.' })
          .exactOptional(),
        ModelName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelName.' })
          .exactOptional(),
        ModelNumber: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelNumber.' })
          .exactOptional(),
        ModelUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ModelUrl.' })
          .exactOptional(),
        MusicStreamingTranscodingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the MusicStreamingTranscodingBitrate.' })
          .exactOptional(),
        Name: z.string().nullable().meta({ description: 'Gets or sets the Name.' }).exactOptional(),
        ProtocolInfo: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the ProtocolInfo.' })
          .exactOptional(),
        RequiresPlainFolders: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether RequiresPlainFolders.' })
          .exactOptional(),
        RequiresPlainVideoItems: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether RequiresPlainVideoItems.' })
          .exactOptional(),
        ResponseProfiles: z
          .array(ResponseProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the ResponseProfiles.' })
          .exactOptional(),
        SerialNumber: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the SerialNumber.' })
          .exactOptional(),
        SonyAggregationFlags: z
          .string()
          .nullable()
          .meta({
            description:
              'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
          })
          .exactOptional(),
        SubtitleProfiles: z
          .array(SubtitleProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the SubtitleProfiles.' })
          .exactOptional(),
        SupportedMediaTypes: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the SupportedMediaTypes.' })
          .exactOptional(),
        TimelineOffsetSeconds: z
          .int32()
          .meta({ description: 'Gets or sets the TimelineOffsetSeconds.' })
          .exactOptional(),
        TranscodingProfiles: z
          .array(TranscodingProfileSchema)
          .nullable()
          .meta({ description: 'Gets or sets the transcoding profiles.' })
          .exactOptional(),
        UserId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the UserId.' })
          .exactOptional(),
        XmlRootAttributes: z
          .array(XmlAttributeSchema)
          .nullable()
          .meta({ description: 'Gets or sets the XmlRootAttributes.' })
          .exactOptional(),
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
    .input(z.object({ profileId: z.string().meta({ description: 'Profile id.' }) })),
  getDlnaIconsFileName: oc
    .route({
      method: 'GET',
      path: '/Dlna/icons/{fileName}',
      tags: ['DlnaServer'],
      summary: 'Gets a server icon.',
      successDescription: 'Request processed.',
    })
    .input(z.object({ fileName: z.string().meta({ description: 'The icon filename.' }) })),
  getDlnaServerIdConnectionManager: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ConnectionManager',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdConnectionManagerConnectionManager: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdConnectionManagerConnectionManagerXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ConnectionManager/ConnectionManager.xml',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  postDlnaServerIdConnectionManagerControl: oc
    .route({
      method: 'POST',
      path: '/Dlna/{serverId}/ConnectionManager/Control',
      tags: ['DlnaServer'],
      summary: 'Process a connection manager control request.',
      successDescription: 'Request processed.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdContentDirectory: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ContentDirectory',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      successDescription: 'Dlna content directory returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdContentDirectoryContentDirectory: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      successDescription: 'Dlna content directory returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdContentDirectoryContentDirectoryXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/ContentDirectory/ContentDirectory.xml',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna content directory xml.',
      successDescription: 'Dlna content directory returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  postDlnaServerIdContentDirectoryControl: oc
    .route({
      method: 'POST',
      path: '/Dlna/{serverId}/ContentDirectory/Control',
      tags: ['DlnaServer'],
      summary: 'Process a content directory control request.',
      successDescription: 'Request processed.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdMediaReceiverRegistrar: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  postDlnaServerIdMediaReceiverRegistrarControl: oc
    .route({
      method: 'POST',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar/Control',
      tags: ['DlnaServer'],
      summary: 'Process a media receiver registrar control request.',
      successDescription: 'Request processed.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
      tags: ['DlnaServer'],
      summary: 'Gets Dlna media receiver registrar xml.',
      successDescription: 'Dlna media receiver registrar xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdDescription: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/description',
      tags: ['DlnaServer'],
      summary: 'Get Description Xml.',
      successDescription: 'Description xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdDescriptionXml: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/description.xml',
      tags: ['DlnaServer'],
      summary: 'Get Description Xml.',
      successDescription: 'Description xml returned.',
    })
    .input(z.object({ serverId: z.string().meta({ description: 'Server UUID.' }) })),
  getDlnaServerIdIconsFileName: oc
    .route({
      method: 'GET',
      path: '/Dlna/{serverId}/icons/{fileName}',
      tags: ['DlnaServer'],
      summary: 'Gets a server icon.',
      successDescription: 'Request processed.',
    })
    .input(
      z.object({
        serverId: z.string().meta({ description: 'Server UUID.' }),
        fileName: z.string().meta({ description: 'The icon filename.' }),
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
        path: z.string().meta({ description: 'The path.' }),
        includeFiles: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude files from the results. true/false.',
          })
          .exactOptional(),
        includeDirectories: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude folders from the results. true/false.',
          })
          .exactOptional(),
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
  getEnvironmentNetworkShares: oc
    .route({
      method: 'GET',
      path: '/Environment/NetworkShares',
      tags: ['Environment'],
      summary: 'Gets network paths.',
      deprecated: true,
      successDescription: 'Empty array returned.',
    })
    .output(z.array(FileSystemEntryInfoSchema)),
  getEnvironmentParentPath: oc
    .route({
      method: 'GET',
      path: '/Environment/ParentPath',
      tags: ['Environment'],
      summary: 'Gets the parent path of a given path.',
      successDescription: 'Success',
    })
    .input(z.object({ path: z.string().meta({ description: 'The path.' }) }))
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
    .input(ValidatePathDtoSchema),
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
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the fallback font file to get.' }),
      }),
    ),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/Genres',
      tags: ['Genres'],
      summary: 'Gets all genres from a given item, folder, or the entire library.',
      successDescription: 'Genres returned.',
    })
    .input(
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered in based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Include total record count.' })
          .exactOptional(),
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
      z.object({
        genreName: z.string().meta({ description: 'The genre name.' }),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Genre name.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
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
        name: z.string().meta({ description: 'Genre name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
    .output(z.array(ImageByNameInfoSchema)),
  getImagesGeneralNameType: oc
    .route({
      method: 'GET',
      path: '/Images/General/{name}/{type}',
      tags: ['ImageByName'],
      summary: 'Get General Image.',
      successDescription: 'Image stream retrieved.',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the image.' }),
        type: z.string().meta({ description: 'Image Type (primary, backdrop, logo, etc).' }),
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
    .output(z.array(ImageByNameInfoSchema)),
  getImagesMediaInfoThemeName: oc
    .route({
      method: 'GET',
      path: '/Images/MediaInfo/{theme}/{name}',
      tags: ['ImageByName'],
      summary: 'Get media info image.',
      successDescription: 'Image stream retrieved.',
    })
    .input(
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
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
    .output(z.array(ImageByNameInfoSchema)),
  getImagesRatingsThemeName: oc
    .route({
      method: 'GET',
      path: '/Images/Ratings/{theme}/{name}',
      tags: ['ImageByName'],
      summary: 'Get rating image.',
      successDescription: 'Image stream retrieved.',
    })
    .input(
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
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
    .input(z.object({ imageUrl: z.url().meta({ description: 'The image url.' }) })),
  getItems: oc
    .route({
      method: 'GET',
      path: '/Items',
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id supplied as query parameter.' })
          .exactOptional(),
        maxOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        hasThemeSong: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme songs.' }),
          )
          .exactOptional(),
        hasThemeVideo: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme videos.' }),
          )
          .exactOptional(),
        hasSubtitles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with subtitles.' }),
          )
          .exactOptional(),
        hasSpecialFeature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with special features.' }),
          )
          .exactOptional(),
        hasTrailer: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with trailers.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by parent index number.' }),
          )
          .exactOptional(),
        hasParentalRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that have or do not have a parental rating.',
              }),
          )
          .exactOptional(),
        isHd: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are HD or not.' }),
          )
          .exactOptional(),
        is4K: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 4K or not.' }),
          )
          .exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        isUnaired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
          )
          .exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum critic rating.' }),
          )
          .exactOptional(),
        minPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
          .exactOptional(),
        minDateLastSaved: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
          .exactOptional(),
        minDateLastSavedForUser: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional. The minimum last saved date for the current user. Format = ISO.',
          })
          .exactOptional(),
        maxPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
          .exactOptional(),
        hasOverview: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an overview or not.' }),
          )
          .exactOptional(),
        hasImdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
          )
          .exactOptional(),
        hasTmdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
          )
          .exactOptional(),
        hasTvdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
          )
          .exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'When searching within folders, this determines whether or not the search will be recursive. true/false.',
              }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter based on a search term.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are played, or not.' }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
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
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person id.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
              }),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
              }),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
              }),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
              }),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        minOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        isLocked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are locked.' }),
          )
          .exactOptional(),
        isPlaceHolder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are placeholders.' }),
          )
          .exactOptional(),
        hasOfficialRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have official ratings.' }),
          )
          .exactOptional(),
        collapseBoxSetItems: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
          )
          .exactOptional(),
        minWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
          )
          .exactOptional(),
        is3D: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 3D, or not.' }),
          )
          .exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SeriesStatusSchema),
              )
              .nullable()
              .meta({
                description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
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
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The item ids.' }),
          )
          .exactOptional(),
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
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: "Optional. Get counts from a specific user's library." })
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Get counts of favorite items.' }),
          )
          .exactOptional(),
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
      z.object({
        userId: z.uuid().nullable().meta({ description: 'Optional. User id.' }).exactOptional(),
        parentId: z.uuid().nullable().meta({ description: 'Optional. Parent id.' }).exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
              }),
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
        userId: z.uuid().nullable().meta({ description: 'Optional. User id.' }).exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item airing.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item movie.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item sports.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item kids.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item news.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Is item series.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Search recursive.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        replaceAllImages: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Whether or not to replace all images. Default: True.' })
          .exactOptional(),
        AlbumArtist: RemoteSearchResultSchema.exactOptional(),
        Artists: z.array(RemoteSearchResultSchema).nullable().exactOptional(),
        ImageUrl: z.string().nullable().exactOptional(),
        IndexNumber: z.int32().nullable().exactOptional(),
        IndexNumberEnd: z.int32().nullable().exactOptional(),
        Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
        Overview: z.string().nullable().exactOptional(),
        ParentIndexNumber: z.int32().nullable().exactOptional(),
        PremiereDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        ProductionYear: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the year.' })
          .exactOptional(),
        ProviderIds: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Gets or sets the provider ids.' })
          .exactOptional(),
        SearchProviderName: z.string().nullable().exactOptional(),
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
  getItemsRemoteSearchImage: oc
    .route({
      method: 'GET',
      path: '/Items/RemoteSearch/Image',
      tags: ['ItemLookup'],
      summary: 'Gets a remote image.',
      successDescription: 'Remote image retrieved.',
    })
    .input(
      z.object({
        imageUrl: z.string().meta({ description: 'The image url.' }),
        providerName: z.string().meta({ description: 'The provider name.' }),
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
  getItemsIdInstantMix: oc
    .route({
      method: 'GET',
      path: '/Items/{id}/InstantMix',
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      successDescription: 'Instant playlist returned.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        AirDays: z
          .array(DayOfWeekSchema)
          .nullable()
          .meta({ description: 'Gets or sets the air days.' })
          .exactOptional(),
        AirTime: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the air time.' })
          .exactOptional(),
        AirsAfterSeasonNumber: z.int32().nullable().exactOptional(),
        AirsBeforeEpisodeNumber: z.int32().nullable().exactOptional(),
        AirsBeforeSeasonNumber: z.int32().nullable().exactOptional(),
        Album: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the album.' })
          .exactOptional(),
        AlbumArtist: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the album artist.' })
          .exactOptional(),
        AlbumArtists: z
          .array(NameGuidPairSchema)
          .nullable()
          .meta({ description: 'Gets or sets the album artists.' })
          .exactOptional(),
        AlbumCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the album count.' })
          .exactOptional(),
        AlbumId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the album id.' })
          .exactOptional(),
        AlbumPrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the album image tag.' })
          .exactOptional(),
        Altitude: z.number().nullable().exactOptional(),
        Aperture: z.number().nullable().exactOptional(),
        ArtistCount: z.int32().nullable().exactOptional(),
        ArtistItems: z
          .array(NameGuidPairSchema)
          .nullable()
          .meta({ description: 'Gets or sets the artist items.' })
          .exactOptional(),
        Artists: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the artists.' })
          .exactOptional(),
        AspectRatio: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the aspect ratio.' })
          .exactOptional(),
        Audio: ProgramAudioSchema.exactOptional(),
        BackdropImageTags: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the backdrop image tags.' })
          .exactOptional(),
        CameraMake: z.string().nullable().exactOptional(),
        CameraModel: z.string().nullable().exactOptional(),
        CanDelete: z.boolean().nullable().exactOptional(),
        CanDownload: z.boolean().nullable().exactOptional(),
        ChannelId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the channel identifier.' })
          .exactOptional(),
        ChannelName: z.string().nullable().exactOptional(),
        ChannelNumber: z.string().nullable().exactOptional(),
        ChannelPrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the channel primary image tag.' })
          .exactOptional(),
        ChannelType: ChannelTypeSchema.exactOptional(),
        Chapters: z
          .array(ChapterInfoSchema)
          .nullable()
          .meta({ description: 'Gets or sets the chapters.' })
          .exactOptional(),
        ChildCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the child count.' })
          .exactOptional(),
        CollectionType: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the type of the collection.' })
          .exactOptional(),
        CommunityRating: z
          .float32()
          .nullable()
          .meta({ description: 'Gets or sets the community rating.' })
          .exactOptional(),
        CompletionPercentage: z
          .number()
          .nullable()
          .meta({ description: 'Gets or sets the completion percentage.' })
          .exactOptional(),
        Container: z.string().nullable().exactOptional(),
        CriticRating: z
          .float32()
          .nullable()
          .meta({ description: 'Gets or sets the critic rating.' })
          .exactOptional(),
        CumulativeRunTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Gets or sets the cumulative run time ticks.' })
          .exactOptional(),
        CurrentProgram: BaseItemDtoSchema.exactOptional(),
        CustomRating: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the custom rating.' })
          .exactOptional(),
        DateCreated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the date created.' })
          .exactOptional(),
        DateLastMediaAdded: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        DisplayOrder: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the display order.' })
          .exactOptional(),
        DisplayPreferencesId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the display preferences id.' })
          .exactOptional(),
        EnableMediaSourceDisplay: z.boolean().nullable().exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the end date.' })
          .exactOptional(),
        EpisodeCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the episode count.' })
          .exactOptional(),
        EpisodeTitle: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the episode title.' })
          .exactOptional(),
        Etag: z.string().nullable().meta({ description: 'Gets or sets the etag.' }).exactOptional(),
        ExposureTime: z.number().nullable().exactOptional(),
        ExternalUrls: z
          .array(ExternalUrlSchema)
          .nullable()
          .meta({ description: 'Gets or sets the external urls.' })
          .exactOptional(),
        ExtraType: z.string().nullable().exactOptional(),
        FocalLength: z.number().nullable().exactOptional(),
        ForcedSortName: z.string().nullable().exactOptional(),
        GenreItems: z.array(NameGuidPairSchema).nullable().exactOptional(),
        Genres: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the genres.' })
          .exactOptional(),
        HasSubtitles: z.boolean().nullable().exactOptional(),
        Height: z.int32().nullable().exactOptional(),
        Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
        ImageBlurHashes: z
          .object({
            Art: z.record(z.string(), z.string()).exactOptional(),
            Backdrop: z.record(z.string(), z.string()).exactOptional(),
            Banner: z.record(z.string(), z.string()).exactOptional(),
            Box: z.record(z.string(), z.string()).exactOptional(),
            BoxRear: z.record(z.string(), z.string()).exactOptional(),
            Chapter: z.record(z.string(), z.string()).exactOptional(),
            Disc: z.record(z.string(), z.string()).exactOptional(),
            Logo: z.record(z.string(), z.string()).exactOptional(),
            Menu: z.record(z.string(), z.string()).exactOptional(),
            Primary: z.record(z.string(), z.string()).exactOptional(),
            Profile: z.record(z.string(), z.string()).exactOptional(),
            Screenshot: z.record(z.string(), z.string()).exactOptional(),
            Thumb: z.record(z.string(), z.string()).exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
          })
          .exactOptional(),
        ImageOrientation: ImageOrientationSchema.exactOptional(),
        ImageTags: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Gets or sets the image tags.' })
          .exactOptional(),
        IndexNumber: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the index number.' })
          .exactOptional(),
        IndexNumberEnd: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the index number end.' })
          .exactOptional(),
        IsFolder: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is folder.' })
          .exactOptional(),
        IsHD: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is HD.' })
          .exactOptional(),
        IsKids: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is kids.' })
          .exactOptional(),
        IsLive: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is live.' })
          .exactOptional(),
        IsMovie: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is movie.' })
          .exactOptional(),
        IsNews: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is news.' })
          .exactOptional(),
        IsPlaceHolder: z
          .boolean()
          .nullable()
          .meta({
            description: 'Gets or sets a value indicating whether this instance is place holder.',
          })
          .exactOptional(),
        IsPremiere: z
          .boolean()
          .nullable()
          .meta({
            description: 'Gets or sets a value indicating whether this instance is premiere.',
          })
          .exactOptional(),
        IsRepeat: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is repeat.' })
          .exactOptional(),
        IsSeries: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is series.' })
          .exactOptional(),
        IsSports: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether this instance is sports.' })
          .exactOptional(),
        IsoSpeedRating: z.int32().nullable().exactOptional(),
        IsoType: IsoTypeSchema.exactOptional(),
        Latitude: z.number().nullable().exactOptional(),
        LocalTrailerCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the local trailer count.' })
          .exactOptional(),
        LocationType: LocationTypeSchema.exactOptional(),
        LockData: z
          .boolean()
          .nullable()
          .meta({
            description: 'Gets or sets a value indicating whether [enable internet providers].',
          })
          .exactOptional(),
        LockedFields: z
          .array(MetadataFieldSchema)
          .nullable()
          .meta({ description: 'Gets or sets the locked fields.' })
          .exactOptional(),
        Longitude: z.number().nullable().exactOptional(),
        MediaSourceCount: z.int32().nullable().exactOptional(),
        MediaSources: z
          .array(MediaSourceInfoSchema)
          .nullable()
          .meta({ description: 'Gets or sets the media versions.' })
          .exactOptional(),
        MediaStreams: z
          .array(MediaStreamSchema)
          .nullable()
          .meta({ description: 'Gets or sets the media streams.' })
          .exactOptional(),
        MediaType: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the type of the media.' })
          .exactOptional(),
        MovieCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the movie count.' })
          .exactOptional(),
        MusicVideoCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the music video count.' })
          .exactOptional(),
        Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
        Number: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the number.' })
          .exactOptional(),
        OfficialRating: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the official rating.' })
          .exactOptional(),
        OriginalTitle: z.string().nullable().exactOptional(),
        Overview: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the overview.' })
          .exactOptional(),
        ParentArtImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent art image tag.' })
          .exactOptional(),
        ParentArtItemId: z
          .string()
          .nullable()
          .meta({
            description:
              'If the item does not have a art, this will hold the Id of the Parent that has one.',
          })
          .exactOptional(),
        ParentBackdropImageTags: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the parent backdrop image tags.' })
          .exactOptional(),
        ParentBackdropItemId: z
          .string()
          .nullable()
          .meta({
            description:
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          })
          .exactOptional(),
        ParentId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the parent id.' })
          .exactOptional(),
        ParentIndexNumber: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the parent index number.' })
          .exactOptional(),
        ParentLogoImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent logo image tag.' })
          .exactOptional(),
        ParentLogoItemId: z
          .string()
          .nullable()
          .meta({
            description:
              'If the item does not have a logo, this will hold the Id of the Parent that has one.',
          })
          .exactOptional(),
        ParentPrimaryImageItemId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent primary image item identifier.' })
          .exactOptional(),
        ParentPrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent primary image tag.' })
          .exactOptional(),
        ParentThumbImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent thumb image tag.' })
          .exactOptional(),
        ParentThumbItemId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent thumb item id.' })
          .exactOptional(),
        PartCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the part count.' })
          .exactOptional(),
        Path: z.string().nullable().meta({ description: 'Gets or sets the path.' }).exactOptional(),
        People: z
          .array(BaseItemPersonSchema)
          .nullable()
          .meta({ description: 'Gets or sets the people.' })
          .exactOptional(),
        PlayAccess: PlayAccessSchema.exactOptional(),
        PlaylistItemId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the playlist item identifier.' })
          .exactOptional(),
        PreferredMetadataCountryCode: z.string().nullable().exactOptional(),
        PreferredMetadataLanguage: z.string().nullable().exactOptional(),
        PremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the premiere date.' })
          .exactOptional(),
        PrimaryImageAspectRatio: z
          .number()
          .nullable()
          .meta({
            description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
          })
          .exactOptional(),
        ProductionLocations: z.array(z.string()).nullable().exactOptional(),
        ProductionYear: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the production year.' })
          .exactOptional(),
        ProgramCount: z.int32().nullable().exactOptional(),
        ProgramId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the program identifier.' })
          .exactOptional(),
        ProviderIds: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Gets or sets the provider ids.' })
          .exactOptional(),
        RecursiveItemCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the recursive item count.' })
          .exactOptional(),
        RemoteTrailers: z
          .array(MediaUrlSchema)
          .nullable()
          .meta({ description: 'Gets or sets the trailer urls.' })
          .exactOptional(),
        RunTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Gets or sets the run time ticks.' })
          .exactOptional(),
        ScreenshotImageTags: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the screenshot image tags.' })
          .exactOptional(),
        SeasonId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the season identifier.' })
          .exactOptional(),
        SeasonName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the name of the season.' })
          .exactOptional(),
        SeriesCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the series count.' })
          .exactOptional(),
        SeriesId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the series id.' })
          .exactOptional(),
        SeriesName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the name of the series.' })
          .exactOptional(),
        SeriesPrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the series primary image tag.' })
          .exactOptional(),
        SeriesStudio: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the series studio.' })
          .exactOptional(),
        SeriesThumbImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the series thumb image tag.' })
          .exactOptional(),
        SeriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the series timer identifier.' })
          .exactOptional(),
        ServerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the server identifier.' })
          .exactOptional(),
        ShutterSpeed: z.number().nullable().exactOptional(),
        Software: z.string().nullable().exactOptional(),
        SongCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the song count.' })
          .exactOptional(),
        SortName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the name of the sort.' })
          .exactOptional(),
        SourceType: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the type of the source.' })
          .exactOptional(),
        SpecialFeatureCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the special feature count.' })
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'The start date of the recording, in UTC.' })
          .exactOptional(),
        Status: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the status.' })
          .exactOptional(),
        Studios: z
          .array(NameGuidPairSchema)
          .nullable()
          .meta({ description: 'Gets or sets the studios.' })
          .exactOptional(),
        SupportsSync: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether [supports synchronize].' })
          .exactOptional(),
        Taglines: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the taglines.' })
          .exactOptional(),
        Tags: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the tags.' })
          .exactOptional(),
        TimerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the timer identifier.' })
          .exactOptional(),
        TrailerCount: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the trailer count.' })
          .exactOptional(),
        Type: z.string().nullable().meta({ description: 'Gets or sets the type.' }).exactOptional(),
        UserData: UserItemDataDtoSchema.exactOptional(),
        Video3DFormat: Video3DFormatSchema.exactOptional(),
        VideoType: VideoTypeSchema.exactOptional(),
        Width: z.int32().nullable().exactOptional(),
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
    .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
  getItemsItemIdAncestors: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Ancestors',
      tags: ['Library'],
      summary: 'Gets all parents of an item.',
      successDescription: 'Item parents returned.',
    })
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    )
    .output(z.array(BaseItemDtoSchema)),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        contentType: z
          .string()
          .nullable()
          .meta({ description: 'The content type of the item.' })
          .exactOptional(),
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
    .input(z.object({ itemId: z.string() }))
    .output(BaseItemDtoQueryResultSchema),
  getItemsItemIdDownload: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Download',
      tags: ['Library'],
      summary: 'Downloads item media.',
      successDescription: 'Media downloaded.',
    })
    .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
  getItemsItemIdExternalIdInfos: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/ExternalIdInfos',
      tags: ['ItemLookup'],
      summary: "Get the item's external id info.",
      successDescription: 'External id info retrieved.',
    })
    .input(z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }))
    .output(z.array(ExternalIdInfoSchema)),
  getItemsItemIdFile: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/File',
      tags: ['Library'],
      summary: 'Get the original file of an item.',
      successDescription: 'File stream returned.',
    })
    .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
  getItemsItemIdImages: oc
    .route({
      method: 'GET',
      path: '/Items/{itemId}/Images',
      tags: ['Image'],
      summary: 'Get item image infos.',
      successDescription: 'Item images returned.',
    })
    .input(z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }))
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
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
      z.object({ itemId: z.uuid().meta({ description: 'Item id.' }), imageType: ImageTypeSchema }),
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The image index.' }),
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: '(Unused) Image index.' }),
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The image index.' }),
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Old image index.' }),
        newIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'New image index.' })
          .exactOptional(),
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
        itemId: z.uuid().meta({ description: 'Item id.' }),
        imageType: ImageTypeSchema,
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The maximum image width to return.' }),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The maximum image height to return.' }),
        tag: z
          .string()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          }),
        format: ImageFormatSchema,
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Optional. Unplayed count overlay to render.' }),
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
    .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }))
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The start time in ticks.' }),
          )
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum number of audio channels.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media source id.' })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The livestream id.' })
          .exactOptional(),
        autoOpenLiveStream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to auto open the livestream.' }),
          )
          .exactOptional(),
        enableDirectPlay: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct play. Default: true.' }),
          )
          .exactOptional(),
        enableDirectStream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct stream. Default: true.' }),
          )
          .exactOptional(),
        enableTranscoding: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable transcoding. Default: true.' }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to allow to copy the video stream. Default: true.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to allow to copy the audio stream. Default: true.' }),
          )
          .exactOptional(),
        AllowAudioStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description: 'Gets or sets a value indicating whether to allow audio stream copy.',
          })
          .exactOptional(),
        AllowVideoStreamCopy: z
          .boolean()
          .nullable()
          .meta({
            description: 'Gets or sets a value indicating whether to enable video stream copy.',
          })
          .exactOptional(),
        AudioStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the audio stream index.' })
          .exactOptional(),
        AutoOpenLiveStream: z
          .boolean()
          .nullable()
          .meta({
            description: 'Gets or sets a value indicating whether to auto open the live stream.',
          })
          .exactOptional(),
        DeviceProfile: DeviceProfileSchema.exactOptional(),
        EnableDirectPlay: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enable direct play.' })
          .exactOptional(),
        EnableDirectStream: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enable direct stream.' })
          .exactOptional(),
        EnableTranscoding: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enable transcoding.' })
          .exactOptional(),
        LiveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the live stream id.' })
          .exactOptional(),
        MaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max audio channels.' })
          .exactOptional(),
        MaxStreamingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max streaming bitrate.' })
          .exactOptional(),
        MediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the media source id.' })
          .exactOptional(),
        StartTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Gets or sets the start time in ticks.' })
          .exactOptional(),
        SubtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the subtitle stream index.' })
          .exactOptional(),
        UserId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the playback userId.' })
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'Item id.' }),
        metadataRefreshMode: MetadataRefreshModeSchema.exactOptional(),
        imageRefreshMode: MetadataRefreshModeSchema.exactOptional(),
        replaceAllMetadata: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
          })
          .exactOptional(),
        replaceAllImages: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
          })
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'Item Id.' }),
        type: ImageTypeSchema.exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        providerName: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The image provider to use.' })
          .exactOptional(),
        includeAllLanguages: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Include all languages.' })
          .exactOptional(),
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
        itemId: z.uuid().meta({ description: 'Item Id.' }),
        type: ImageTypeSchema,
        imageUrl: z.string().nullable().meta({ description: 'The image url.' }).exactOptional(),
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
    .input(z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) }))
    .output(z.array(ImageProviderInfoSchema)),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        language: z.string().meta({ description: 'The language of the subtitles.' }),
        isPerfectMatch: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Only show subtitles which are a perfect match.' }),
          )
          .exactOptional(),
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
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        subtitleId: z.string().meta({ description: 'The subtitle id.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        inheritFromParent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          })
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        inheritFromParent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          })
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        inheritFromParent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          })
          .exactOptional(),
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
      z.object({
        libraryContentType: z
          .string()
          .nullable()
          .meta({ description: 'Library content type.' })
          .exactOptional(),
        isNewLibrary: z
          .stringbool()
          .meta({ description: 'Whether this is a new library.' })
          .exactOptional(),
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
    .input(
      z.array(MediaUpdateInfoDtoSchema).meta({ description: 'A list of updated media paths.' }),
    ),
  getLibraryMediaFolders: oc
    .route({
      method: 'GET',
      path: '/Library/MediaFolders',
      tags: ['Library'],
      summary: 'Gets all user media folders.',
      successDescription: 'Media folders returned.',
    })
    .input(
      z.object({
        isHidden: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by folders that are marked hidden, or not.' }),
          )
          .exactOptional(),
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
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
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
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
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
    .output(z.array(z.string())),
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
    .input(
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
    ),
  postLibrarySeriesUpdated: oc
    .route({
      method: 'POST',
      path: '/Library/Series/Updated',
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      successStatus: 204,
      successDescription: 'Report success.',
    })
    .input(
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
    ),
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
          .nullable()
          .meta({ description: 'The name of the virtual folder.' })
          .exactOptional(),
        collectionType: z
          .string()
          .nullable()
          .meta({ description: 'The type of the collection.' })
          .exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The paths of the virtual folder.' }),
          )
          .exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
        LibraryOptions: LibraryOptionsSchema.exactOptional(),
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
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the folder.' })
          .exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the virtual folder.' })
          .exactOptional(),
        newName: z.string().nullable().meta({ description: 'The new name.' }).exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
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
      z.object({
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Gets or sets the name of the library.' }),
        Path: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the path to add.' })
          .exactOptional(),
        PathInfo: MediaPathInfoSchema.exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
        path: z.string().nullable().meta({ description: 'The path to remove.' }).exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
        NetworkPath: z.string().nullable().exactOptional(),
        Path: z.string().nullable().exactOptional(),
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
    .input(z.object({ liveStreamId: z.string().meta({ description: 'The livestream id.' }) })),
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
        openToken: z.string().nullable().meta({ description: 'The open token.' }).exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The start time in ticks.' }),
          )
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum number of audio channels.' }),
          )
          .exactOptional(),
        itemId: z.uuid().nullable().meta({ description: 'The item id.' }).exactOptional(),
        enableDirectPlay: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct play. Default: true.' }),
          )
          .exactOptional(),
        enableDirectStream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct stream. Default: true.' }),
          )
          .exactOptional(),
        AudioStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the audio stream index.' })
          .exactOptional(),
        DeviceProfile: DeviceProfileSchema.exactOptional(),
        DirectPlayProtocols: z
          .array(MediaProtocolSchema)
          .nullable()
          .meta({ description: 'Gets or sets the device play protocols.' })
          .exactOptional(),
        EnableDirectPlay: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enable direct play.' })
          .exactOptional(),
        EnableDirectStream: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enale direct stream.' })
          .exactOptional(),
        ItemId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the item id.' })
          .exactOptional(),
        MaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max audio channels.' })
          .exactOptional(),
        MaxStreamingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max streaming bitrate.' })
          .exactOptional(),
        OpenToken: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the open token.' })
          .exactOptional(),
        PlaySessionId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the play session id.' })
          .exactOptional(),
        StartTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Gets or sets the start time in ticks.' })
          .exactOptional(),
        SubtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the subtitle stream index.' })
          .exactOptional(),
        UserId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the user id.' })
          .exactOptional(),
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
    .input(
      z.object({
        providerId: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
      }),
    )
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
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are favorites, or not.' }),
          )
          .exactOptional(),
        isLiked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are liked, or not.' }),
          )
          .exactOptional(),
        isDisliked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are disliked, or not.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: '"Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Optional. Key to sort by.' }),
          )
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Optional. Incorporate favorite and like status into channel sorting.',
          })
          .exactOptional(),
        addCurrentProgram: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Adds current program info to each channel.' })
          .exactOptional(),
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
      z.object({
        channelId: z.uuid().meta({ description: 'Channel id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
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
      z.object({
        pw: z.string().nullable().meta({ description: 'Password.' }).exactOptional(),
        validateListings: z
          .stringbool()
          .default(false)
          .meta({ description: 'Validate listings.' })
          .exactOptional(),
        validateLogin: z
          .stringbool()
          .default(false)
          .meta({ description: 'Validate login.' })
          .exactOptional(),
        ChannelMappings: z.array(NameValuePairSchema).nullable().exactOptional(),
        Country: z.string().nullable().exactOptional(),
        EnableAllTuners: z.boolean().exactOptional(),
        EnabledTuners: z.array(z.string()).nullable().exactOptional(),
        Id: z.string().nullable().exactOptional(),
        KidsCategories: z.array(z.string()).nullable().exactOptional(),
        ListingsId: z.string().nullable().exactOptional(),
        MovieCategories: z.array(z.string()).nullable().exactOptional(),
        MoviePrefix: z.string().nullable().exactOptional(),
        NewsCategories: z.array(z.string()).nullable().exactOptional(),
        Password: z.string().nullable().exactOptional(),
        Path: z.string().nullable().exactOptional(),
        PreferredLanguage: z.string().nullable().exactOptional(),
        SportsCategories: z.array(z.string()).nullable().exactOptional(),
        Type: z.string().nullable().exactOptional(),
        UserAgent: z.string().nullable().exactOptional(),
        Username: z.string().nullable().exactOptional(),
        ZipCode: z.string().nullable().exactOptional(),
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
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Listing provider id.' }).exactOptional(),
      }),
    ),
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
        id: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
        type: z.string().nullable().meta({ description: 'Provider type.' }).exactOptional(),
        location: z.string().nullable().meta({ description: 'Location.' }).exactOptional(),
        country: z.string().nullable().meta({ description: 'Country.' }).exactOptional(),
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
    .input(z.object({ recordingId: z.string().meta({ description: 'Recording id.' }) })),
  getLiveTvLiveStreamFilesStreamIdStreamContainer: oc
    .route({
      method: 'GET',
      path: '/LiveTv/LiveStreamFiles/{streamId}/stream.{container}',
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      successDescription: 'Stream returned.',
    })
    .input(
      z.object({
        streamId: z.string().meta({ description: 'Stream id.' }),
        container: z.string().meta({ description: 'Container type.' }),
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
      z.object({
        channelIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The channels to return guide information for.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id.' })
          .exactOptional(),
        minStartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere start date.' })
          .exactOptional(),
        hasAired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
          )
          .exactOptional(),
        maxStartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere start date.' })
          .exactOptional(),
        minEndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere end date.' })
          .exactOptional(),
        maxEndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere end date.' })
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
          })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The genres to return guide information for.' }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The genre ids to return guide information for.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by series timer id.' })
          .exactOptional(),
        librarySeriesId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by library series id.' })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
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
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. filter by user id.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
          )
          .exactOptional(),
        hasAired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The genres to return guide information for.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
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
      z.object({
        programId: z.string().meta({ description: 'Program id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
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
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isLibraryItem: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter for is library item.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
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
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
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
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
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
    .input(z.object({ groupId: z.uuid().meta({ description: 'Group id.' }) })),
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
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        groupId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recording group.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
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
      z.object({
        recordingId: z.uuid().meta({ description: 'Recording id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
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
    .input(z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) })),
  getLiveTvSeriesTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/SeriesTimers',
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      successDescription: 'Timers returned.',
    })
    .input(
      z.object({
        sortBy: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Sort by SortName or Priority.' })
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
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
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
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
      z.object({
        timerId: z.string().meta({ description: 'Timer id.' }),
        ChannelId: z.uuid().meta({ description: 'ChannelId of the recording.' }).exactOptional(),
        ChannelName: z
          .string()
          .nullable()
          .meta({ description: 'ChannelName of the recording.' })
          .exactOptional(),
        ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
        DayPattern: DayPatternSchema.exactOptional(),
        Days: z
          .array(DayOfWeekSchema)
          .nullable()
          .meta({ description: 'Gets or sets the days.' })
          .exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end date of the recording, in UTC.' })
          .exactOptional(),
        ExternalChannelId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external channel identifier.' })
          .exactOptional(),
        ExternalId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external identifier.' })
          .exactOptional(),
        ExternalProgramId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external program identifier.' })
          .exactOptional(),
        Id: z.string().nullable().meta({ description: 'Id of the recording.' }).exactOptional(),
        ImageTags: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Gets or sets the image tags.' })
          .exactOptional(),
        IsPostPaddingRequired: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance is post padding required.',
          })
          .exactOptional(),
        IsPrePaddingRequired: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance is pre padding required.',
          })
          .exactOptional(),
        KeepUntil: KeepUntilSchema.exactOptional(),
        KeepUpTo: z.int32().exactOptional(),
        Name: z.string().nullable().meta({ description: 'Name of the recording.' }).exactOptional(),
        Overview: z
          .string()
          .nullable()
          .meta({ description: 'Description of the recording.' })
          .exactOptional(),
        ParentBackdropImageTags: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the parent backdrop image tags.' })
          .exactOptional(),
        ParentBackdropItemId: z
          .string()
          .nullable()
          .meta({
            description:
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          })
          .exactOptional(),
        ParentPrimaryImageItemId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent primary image item identifier.' })
          .exactOptional(),
        ParentPrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent primary image tag.' })
          .exactOptional(),
        ParentThumbImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent thumb image tag.' })
          .exactOptional(),
        ParentThumbItemId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the parent thumb item id.' })
          .exactOptional(),
        PostPaddingSeconds: z
          .int32()
          .meta({ description: 'Gets or sets the post padding seconds.' })
          .exactOptional(),
        PrePaddingSeconds: z
          .int32()
          .meta({ description: 'Gets or sets the pre padding seconds.' })
          .exactOptional(),
        Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
        ProgramId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the program identifier.' })
          .exactOptional(),
        RecordAnyChannel: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [record any channel].' })
          .exactOptional(),
        RecordAnyTime: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [record any time].' })
          .exactOptional(),
        RecordNewOnly: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [record new only].' })
          .exactOptional(),
        ServerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the server identifier.' })
          .exactOptional(),
        ServiceName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the name of the service.' })
          .exactOptional(),
        SkipEpisodesInLibrary: z.boolean().exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start date of the recording, in UTC.' })
          .exactOptional(),
        Type: z.string().nullable().exactOptional(),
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
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
  getLiveTvTimers: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Timers',
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by timers belonging to a series timer.' })
          .exactOptional(),
        isActive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by timers that are active.' }),
          )
          .exactOptional(),
        isScheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by timers that are scheduled.' }),
          )
          .exactOptional(),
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
      z.object({
        programId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. To attach default values based on a program.' })
          .exactOptional(),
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
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) }))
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
      z.object({
        timerId: z.string().meta({ description: 'Timer id.' }),
        ChannelId: z.uuid().meta({ description: 'ChannelId of the recording.' }).exactOptional(),
        ChannelName: z
          .string()
          .nullable()
          .meta({ description: 'ChannelName of the recording.' })
          .exactOptional(),
        ChannelPrimaryImageTag: z.string().nullable().exactOptional(),
        EndDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end date of the recording, in UTC.' })
          .exactOptional(),
        ExternalChannelId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external channel identifier.' })
          .exactOptional(),
        ExternalId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external identifier.' })
          .exactOptional(),
        ExternalProgramId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external program identifier.' })
          .exactOptional(),
        ExternalSeriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the external series timer identifier.' })
          .exactOptional(),
        Id: z.string().nullable().meta({ description: 'Id of the recording.' }).exactOptional(),
        IsPostPaddingRequired: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance is post padding required.',
          })
          .exactOptional(),
        IsPrePaddingRequired: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance is pre padding required.',
          })
          .exactOptional(),
        KeepUntil: KeepUntilSchema.exactOptional(),
        Name: z.string().nullable().meta({ description: 'Name of the recording.' }).exactOptional(),
        Overview: z
          .string()
          .nullable()
          .meta({ description: 'Description of the recording.' })
          .exactOptional(),
        ParentBackdropImageTags: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the parent backdrop image tags.' })
          .exactOptional(),
        ParentBackdropItemId: z
          .string()
          .nullable()
          .meta({
            description:
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          })
          .exactOptional(),
        PostPaddingSeconds: z
          .int32()
          .meta({ description: 'Gets or sets the post padding seconds.' })
          .exactOptional(),
        PrePaddingSeconds: z
          .int32()
          .meta({ description: 'Gets or sets the pre padding seconds.' })
          .exactOptional(),
        Priority: z.int32().meta({ description: 'Gets or sets the priority.' }).exactOptional(),
        ProgramId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the program identifier.' })
          .exactOptional(),
        ProgramInfo: BaseItemDtoSchema.exactOptional(),
        RunTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Gets or sets the run time ticks.' })
          .exactOptional(),
        SeriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the series timer identifier.' })
          .exactOptional(),
        ServerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the server identifier.' })
          .exactOptional(),
        ServiceName: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the name of the service.' })
          .exactOptional(),
        StartDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start date of the recording, in UTC.' })
          .exactOptional(),
        Status: RecordingStatusSchema.exactOptional(),
        Type: z.string().nullable().exactOptional(),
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
    .input(z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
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
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Tuner host id.' }).exactOptional(),
      }),
    ),
  getLiveTvTunerHostsTypes: oc
    .route({
      method: 'GET',
      path: '/LiveTv/TunerHosts/Types',
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      successDescription: 'Tuner host types returned.',
    })
    .output(z.array(NameIdPairSchema)),
  getLiveTvTunersDiscover: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Tuners/Discover',
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      successDescription: 'Tuners returned.',
    })
    .input(
      z.object({
        newDevicesOnly: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    )
    .output(z.array(TunerHostInfoSchema)),
  getLiveTvTunersDiscvover: oc
    .route({
      method: 'GET',
      path: '/LiveTv/Tuners/Discvover',
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      successDescription: 'Tuners returned.',
    })
    .input(
      z.object({
        newDevicesOnly: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    )
    .output(z.array(TunerHostInfoSchema)),
  postLiveTvTunersTunerIdReset: oc
    .route({
      method: 'POST',
      path: '/LiveTv/Tuners/{tunerId}/Reset',
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      successStatus: 204,
      successDescription: 'Tuner reset.',
    })
    .input(z.object({ tunerId: z.string().meta({ description: 'Tuner id.' }) })),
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
  getMoviesRecommendations: oc
    .route({
      method: 'GET',
      path: '/Movies/Recommendations',
      tags: ['Movies'],
      summary: 'Gets movie recommendations.',
      successDescription: 'Movie recommendations returned.',
    })
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The fields to return.' }),
          )
          .exactOptional(),
        categoryLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .meta({ description: 'The max number of categories to return.' })
          .exactOptional(),
        itemLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(8)
          .meta({ description: 'The max number of items to return per category.' })
          .exactOptional(),
      }),
    )
    .output(z.array(RecommendationDtoSchema)),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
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
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered in based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Include total record count.' })
          .exactOptional(),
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
      z.object({
        genreName: z.string().meta({ description: 'The genre name.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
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
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Music genre name.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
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
        name: z.string().meta({ description: 'Music genre name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'The genre name.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        url: z
          .string()
          .nullable()
          .meta({ description: 'The URL of the notification.' })
          .exactOptional(),
        level: NotificationLevelSchema.exactOptional(),
        name: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'The name of the notification.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'The description of the notification.' })
          .exactOptional(),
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
    .output(z.array(NameIdPairSchema)),
  getNotificationsTypes: oc
    .route({
      method: 'GET',
      path: '/Notifications/Types',
      tags: ['Notifications'],
      summary: 'Gets notification types.',
      successDescription: 'All notification types returned.',
    })
    .output(z.array(NotificationTypeInfoSchema)),
  getNotificationsUserId: oc
    .route({
      method: 'GET',
      path: '/Notifications/{userId}',
      tags: ['Notifications'],
      summary: "Gets a user's notifications.",
      successDescription: 'Notifications returned.',
    })
    .input(z.object({ userId: z.string() }))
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
    .input(z.object({ userId: z.string() })),
  getNotificationsUserIdSummary: oc
    .route({
      method: 'GET',
      path: '/Notifications/{userId}/Summary',
      tags: ['Notifications'],
      summary: "Gets a user's notification summary.",
      successDescription: "Summary of user's notifications returned.",
    })
    .input(z.object({ userId: z.string() }))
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
    .input(z.object({ userId: z.string() })),
  getPackages: oc
    .route({
      method: 'GET',
      path: '/Packages',
      tags: ['Package'],
      summary: 'Gets available packages.',
      successDescription: 'Available packages returned.',
    })
    .output(z.array(PackageInfoSchema)),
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
      z.object({
        name: z.string().meta({ description: 'Package name.' }),
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'GUID of the associated assembly.' })
          .exactOptional(),
        version: z
          .string()
          .nullable()
          .meta({ description: 'Optional version. Defaults to latest version.' })
          .exactOptional(),
        repositoryUrl: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify the repository to install from.' })
          .exactOptional(),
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
    .input(z.object({ packageId: z.uuid().meta({ description: 'Installation Id.' }) })),
  getPackagesName: oc
    .route({
      method: 'GET',
      path: '/Packages/{name}',
      tags: ['Package'],
      summary: 'Gets a package by name or assembly GUID.',
      successDescription: 'Package retrieved.',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the package.' }),
        assemblyGuid: z
          .uuid()
          .nullable()
          .meta({ description: 'The GUID of the associated assembly.' })
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({ description: 'Optional. Specify additional filters to apply.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional filter by items that are marked as favorite, or not. userId is required.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        excludePersonTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        appearsInItemId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. If specified, person results will be filtered on items related to said persons.',
          })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Person name.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Person name.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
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
        name: z.string().meta({ description: 'Person name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(102400)
          .meta({ description: 'The bitrate. Defaults to 102400.' })
          .exactOptional(),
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
      z.object({
        name: z.string().nullable().meta({ description: 'The playlist name.' }).exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The item ids.' }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        mediaType: z.string().nullable().meta({ description: 'The media type.' }).exactOptional(),
        Ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'Gets or sets item ids to add to the playlist.' })
          .exactOptional(),
        MediaType: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the media type.' })
          .exactOptional(),
        Name: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the name of the new playlist.' })
          .exactOptional(),
        UserId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the user id.' })
          .exactOptional(),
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
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        playlistId: z.uuid().meta({ description: 'The playlist id.' }),
        userId: z.uuid().meta({ description: 'User id.' }),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        playlistId: z.uuid().meta({ description: 'The playlist id.' }),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Item id, comma delimited.' }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'The userId.' }).exactOptional(),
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
      z.object({
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        entryIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The item ids, comma delimited.' }),
          )
          .exactOptional(),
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
      z.object({
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        itemId: z.string().meta({ description: 'The item id.' }),
        newIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The new index.' }),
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
    .output(z.array(PluginInfoSchema)),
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
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
  getPluginsPluginIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/Configuration',
      tags: ['Plugins'],
      summary: 'Gets plugin configuration.',
      successDescription: 'Plugin configuration returned.',
    })
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) }))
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
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
  postPluginsPluginIdManifest: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/Manifest',
      tags: ['Plugins'],
      summary: "Gets a plugin's manifest.",
      successStatus: 204,
      successDescription: 'Plugin manifest returned.',
    })
    .input(z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }) })),
  deletePluginsPluginIdVersion: oc
    .route({
      method: 'DELETE',
      path: '/Plugins/{pluginId}/{version}',
      tags: ['Plugins'],
      summary: 'Uninstalls a plugin by version.',
      successStatus: 204,
      successDescription: 'Plugin uninstalled.',
    })
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    ),
  postPluginsPluginIdVersionDisable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Disable',
      tags: ['Plugins'],
      summary: 'Disable a plugin.',
      successStatus: 204,
      successDescription: 'Plugin disabled.',
    })
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    ),
  postPluginsPluginIdVersionEnable: oc
    .route({
      method: 'POST',
      path: '/Plugins/{pluginId}/{version}/Enable',
      tags: ['Plugins'],
      summary: 'Enables a disabled plugin.',
      successStatus: 204,
      successDescription: 'Plugin enabled.',
    })
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    ),
  getPluginsPluginIdVersionImage: oc
    .route({
      method: 'GET',
      path: '/Plugins/{pluginId}/{version}/Image',
      tags: ['Plugins'],
      summary: "Gets a plugin's image.",
      successDescription: 'Plugin image returned.',
    })
    .input(
      z.object({ pluginId: z.uuid().meta({ description: 'Plugin id.' }), version: VersionSchema }),
    ),
  getProvidersSubtitlesSubtitlesId: oc
    .route({
      method: 'GET',
      path: '/Providers/Subtitles/Subtitles/{id}',
      tags: ['Subtitle'],
      summary: 'Gets the remote subtitles.',
      successDescription: 'File returned.',
    })
    .input(z.object({ id: z.string().meta({ description: 'The item id.' }) })),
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
    .input(z.object({ code: z.string().meta({ description: 'Quick connect code to authorize.' }) }))
    .output(z.boolean()),
  postQuickConnectAvailable: oc
    .route({
      method: 'POST',
      path: '/QuickConnect/Available',
      tags: ['QuickConnect'],
      summary: 'Enables or disables quick connect.',
      successStatus: 204,
      successDescription: 'Quick connect state set successfully.',
    })
    .input(z.object({ status: QuickConnectStateSchema.exactOptional() })),
  getQuickConnectConnect: oc
    .route({
      method: 'GET',
      path: '/QuickConnect/Connect',
      tags: ['QuickConnect'],
      summary: 'Attempts to retrieve authentication information.',
      successDescription: 'Quick connect result returned.',
    })
    .input(
      z.object({
        secret: z
          .string()
          .meta({ description: 'Secret previously returned from the Initiate endpoint.' }),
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
    .output(z.int32()),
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
    .output(z.array(RepositoryInfoSchema)),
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
      z
        .array(RepositoryInfoSchema)
        .nullable()
        .meta({ description: 'The list of package repositories.' }),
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
      z.object({
        isHidden: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter tasks that are hidden, or not.' }),
          )
          .exactOptional(),
        isEnabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter tasks that are enabled, or not.' }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TaskInfoSchema)),
  postScheduledTasksRunningTaskId: oc
    .route({
      method: 'POST',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTasks'],
      summary: 'Start specified task.',
      successStatus: 204,
      successDescription: 'Task started.',
    })
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
  deleteScheduledTasksRunningTaskId: oc
    .route({
      method: 'DELETE',
      path: '/ScheduledTasks/Running/{taskId}',
      tags: ['ScheduledTasks'],
      summary: 'Stop specified task.',
      successStatus: 204,
      successDescription: 'Task stopped.',
    })
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
  getScheduledTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/ScheduledTasks/{taskId}',
      tags: ['ScheduledTasks'],
      summary: 'Get task by id.',
      successDescription: 'Task retrieved.',
    })
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) }))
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
    .input(z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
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
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Optional. Supply a user id to search within a user's library or omit to search all.",
          })
          .exactOptional(),
        searchTerm: z.string().meta({ description: 'The search term to filter on.' }),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({ description: 'If specified, only children of the parent are returned.' })
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional filter for sports.' }),
          )
          .exactOptional(),
        includePeople: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional filter whether to include people.' })
          .exactOptional(),
        includeMedia: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional filter whether to include media.' })
          .exactOptional(),
        includeGenres: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional filter whether to include genres.' })
          .exactOptional(),
        includeStudios: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional filter whether to include studios.' })
          .exactOptional(),
        includeArtists: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional filter whether to include artists.' })
          .exactOptional(),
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
      z.object({
        controllableByUserId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Filter by sessions that a given user is allowed to remote control.',
          })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({ description: 'Filter by device Id.' })
          .exactOptional(),
        activeWithinSeconds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by sessions that were active in the last n seconds.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SessionInfoSchema)),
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
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        playableMediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
              }),
          )
          .exactOptional(),
        supportedCommands: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(GeneralCommandTypeSchema),
              )
              .nullable()
              .meta({
                description: 'A list of supported remote control commands, comma delimited.',
              }),
          )
          .exactOptional(),
        supportsMediaControl: z
          .stringbool()
          .default(false)
          .meta({ description: 'Determines whether media can be played remotely..' })
          .exactOptional(),
        supportsSync: z
          .stringbool()
          .default(false)
          .meta({ description: 'Determines whether sync is supported.' })
          .exactOptional(),
        supportsPersistentIdentifier: z
          .stringbool()
          .default(true)
          .meta({ description: 'Determines whether the device supports a unique identifier.' })
          .exactOptional(),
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
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        AppStoreUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the app store url.' })
          .exactOptional(),
        DeviceProfile: DeviceProfileSchema.exactOptional(),
        IconUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the icon url.' })
          .exactOptional(),
        MessageCallbackUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the message callback url.' })
          .exactOptional(),
        PlayableMediaTypes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the list of playable media types.' })
          .exactOptional(),
        SupportedCommands: z
          .array(GeneralCommandTypeSchema)
          .nullable()
          .meta({ description: 'Gets or sets the list of supported commands.' })
          .exactOptional(),
        SupportsContentUploading: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether session supports content uploading.',
          })
          .exactOptional(),
        SupportsMediaControl: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether session supports media control.',
          })
          .exactOptional(),
        SupportsPersistentIdentifier: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether session supports a persistent identifier.',
          })
          .exactOptional(),
        SupportsSync: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether session supports sync.' })
          .exactOptional(),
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
    .input(
      z.object({
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'Playback session id.' })
          .exactOptional(),
      }),
    ),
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
      z.object({
        sessionId: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        itemId: z.string().meta({ description: 'The item id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        Arguments: z.record(z.string(), z.string()).nullable().exactOptional(),
        ControllingUserId: z.uuid().exactOptional(),
        Name: GeneralCommandTypeSchema.exactOptional(),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        text: z.string().meta({ description: 'The message test.' }),
        header: z.string().nullable().meta({ description: 'The message header.' }).exactOptional(),
        timeoutMs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description:
                  'The message timeout. If omitted the user will have to confirm viewing the message.',
              }),
          )
          .exactOptional(),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        playCommand: PlayCommandSchema,
        itemIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'The ids of the items to play, comma delimited.' }),
        startPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The starting position of the first item.' }),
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
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: PlaystateCommandSchema,
        seekPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The optional position ticks.' }),
          )
          .exactOptional(),
        controllingUserId: z
          .string()
          .nullable()
          .meta({ description: 'The optional controlling user id.' })
          .exactOptional(),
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
        sessionId: z.string().meta({ description: 'The session id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session Id.' }),
        itemType: z.string().meta({ description: 'The type of item to browse to.' }),
        itemId: z.string().meta({ description: 'The Id of the item.' }),
        itemName: z.string().meta({ description: 'The name of the item.' }),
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
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id of the user to get the next up episodes for.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        seriesId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by series id.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        enableImges: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to enable the total records count. Defaults to true.' })
          .exactOptional(),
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
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id of the user to get the upcoming episodes for.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        enableImges: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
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
      z.object({
        seriesId: z.uuid().meta({ description: 'The series id.' }),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by season number.' }),
          )
          .exactOptional(),
        seasonId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by season id.' })
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        startItemId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Skip through the list until a given item is found.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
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
      z.object({
        seriesId: z.uuid().meta({ description: 'The series id.' }),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
        isSpecialSeason: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter by special season.' }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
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
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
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
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Search term.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Total record count.' })
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Studio name.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'Studio name.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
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
        name: z.string().meta({ description: 'Studio name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum date. Format = ISO.' })
          .exactOptional(),
        hasUserId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter log entries if it has user id, or not.' }),
          )
          .exactOptional(),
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
    .input(z.object({ key: z.string().meta({ description: 'Configuration key.' }) }))
    .output(z.file()),
  postSystemConfigurationKey: oc
    .route({
      method: 'POST',
      path: '/System/Configuration/{key}',
      tags: ['Configuration'],
      summary: 'Updates named configuration.',
      successStatus: 204,
      successDescription: 'Named configuration updated.',
    })
    .input(z.object({ key: z.string().meta({ description: 'Configuration key.' }) })),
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
    .output(z.array(LogFileSchema)),
  getSystemLogsLog: oc
    .route({
      method: 'GET',
      path: '/System/Logs/Log',
      tags: ['System'],
      summary: 'Gets a log file.',
      successDescription: 'Log file retrieved.',
    })
    .input(
      z.object({ name: z.string().meta({ description: 'The name of the log file to get.' }) }),
    ),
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
  getSystemWakeOnLanInfo: oc
    .route({
      method: 'GET',
      path: '/System/WakeOnLanInfo',
      tags: ['System'],
      summary: 'Gets wake on lan information.',
      successDescription: 'Information retrieved.',
    })
    .output(z.array(WakeOnLanInfoSchema)),
  getTrailers: oc
    .route({
      method: 'GET',
      path: '/Trailers',
      tags: ['Trailers'],
      summary: 'Finds movies and trailers similar to a given trailer.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        maxOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        hasThemeSong: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme songs.' }),
          )
          .exactOptional(),
        hasThemeVideo: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme videos.' }),
          )
          .exactOptional(),
        hasSubtitles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with subtitles.' }),
          )
          .exactOptional(),
        hasSpecialFeature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with special features.' }),
          )
          .exactOptional(),
        hasTrailer: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with trailers.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by parent index number.' }),
          )
          .exactOptional(),
        hasParentalRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that have or do not have a parental rating.',
              }),
          )
          .exactOptional(),
        isHd: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are HD or not.' }),
          )
          .exactOptional(),
        is4K: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 4K or not.' }),
          )
          .exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        isUnaired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
          )
          .exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum critic rating.' }),
          )
          .exactOptional(),
        minPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
          .exactOptional(),
        minDateLastSaved: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
          .exactOptional(),
        minDateLastSavedForUser: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional. The minimum last saved date for the current user. Format = ISO.',
          })
          .exactOptional(),
        maxPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
          .exactOptional(),
        hasOverview: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an overview or not.' }),
          )
          .exactOptional(),
        hasImdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
          )
          .exactOptional(),
        hasTmdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
          )
          .exactOptional(),
        hasTvdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
          )
          .exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'When searching within folders, this determines whether or not the search will be recursive. true/false.',
              }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter based on a search term.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are played, or not.' }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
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
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person id.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
              }),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
              }),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
              }),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
              }),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        minOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        isLocked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are locked.' }),
          )
          .exactOptional(),
        isPlaceHolder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are placeholders.' }),
          )
          .exactOptional(),
        hasOfficialRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have official ratings.' }),
          )
          .exactOptional(),
        collapseBoxSetItems: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
          )
          .exactOptional(),
        minWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
          )
          .exactOptional(),
        is3D: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 3D, or not.' }),
          )
          .exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SeriesStatusSchema),
              )
              .nullable()
              .meta({
                description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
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
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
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
      z.object({
        isHidden: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by IsHidden=true or false.' }),
          )
          .exactOptional(),
        isDisabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by IsDisabled=true or false.' }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(UserDtoSchema)),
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
    .input(z.string().nullable().meta({ description: 'The pin.' }))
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
    .output(z.array(UserDtoSchema)),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}',
      tags: ['User'],
      summary: 'Gets a user by Id.',
      successDescription: 'User returned.',
    })
    .input(z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }))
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        Configuration: UserConfigurationSchema.exactOptional(),
        EnableAutoLogin: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets whether async login is enabled or not.' })
          .exactOptional(),
        HasConfiguredEasyPassword: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance has configured easy password.',
          })
          .exactOptional(),
        HasConfiguredPassword: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance has configured password.',
          })
          .exactOptional(),
        HasPassword: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether this instance has password.',
          })
          .exactOptional(),
        Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
        LastActivityDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the last activity date.' })
          .exactOptional(),
        LastLoginDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the last login date.' })
          .exactOptional(),
        Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
        Policy: UserPolicySchema.exactOptional(),
        PrimaryImageAspectRatio: z
          .number()
          .nullable()
          .meta({ description: 'Gets or sets the primary image aspect ratio.' })
          .exactOptional(),
        PrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the primary image tag.' })
          .exactOptional(),
        ServerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the server identifier.' })
          .exactOptional(),
        ServerName: z
          .string()
          .nullable()
          .meta({
            description:
              'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
          })
          .exactOptional(),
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
    .input(z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
  postUsersUserIdAuthenticate: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Authenticate',
      tags: ['User'],
      summary: 'Authenticates a user.',
      successDescription: 'User authenticated.',
    })
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        pw: z.string().meta({ description: 'The password as plain text.' }),
        password: z
          .string()
          .nullable()
          .meta({ description: 'The password sha1-hash.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        AudioLanguagePreference: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the audio language preference.' })
          .exactOptional(),
        DisplayCollectionsView: z.boolean().exactOptional(),
        DisplayMissingEpisodes: z.boolean().exactOptional(),
        EnableLocalPassword: z.boolean().exactOptional(),
        EnableNextEpisodeAutoPlay: z.boolean().exactOptional(),
        GroupedFolders: z.array(z.string()).nullable().exactOptional(),
        HidePlayedInLatest: z.boolean().exactOptional(),
        LatestItemsExcludes: z.array(z.string()).nullable().exactOptional(),
        MyMediaExcludes: z.array(z.string()).nullable().exactOptional(),
        OrderedViews: z.array(z.string()).nullable().exactOptional(),
        PlayDefaultAudioTrack: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether [play default audio track].',
          })
          .exactOptional(),
        RememberAudioSelections: z.boolean().exactOptional(),
        RememberSubtitleSelections: z.boolean().exactOptional(),
        SubtitleLanguagePreference: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the subtitle language preference.' })
          .exactOptional(),
        SubtitleMode: SubtitlePlaybackModeSchema.exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        NewPassword: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the new sha1-hashed password.' })
          .exactOptional(),
        NewPw: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the new password.' })
          .exactOptional(),
        ResetPassword: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether to reset the password.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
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
    .input(z.object({ userId: z.uuid().meta({ description: 'User id.' }) }))
    .output(z.array(SpecialViewOptionDtoSchema)),
  getUsersUserIdImagesImageType: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Images/{imageType}',
      tags: ['Image'],
      summary: 'Get user profile image.',
      successDescription: 'Image stream returned.',
    })
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: '(Unused) Image index.' }),
          )
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: '(Unused) Image index.' }),
          )
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: '(Unused) Image index.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: '(Unused) Image index.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id supplied as query parameter.' }),
        maxOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        hasThemeSong: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme songs.' }),
          )
          .exactOptional(),
        hasThemeVideo: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme videos.' }),
          )
          .exactOptional(),
        hasSubtitles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with subtitles.' }),
          )
          .exactOptional(),
        hasSpecialFeature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with special features.' }),
          )
          .exactOptional(),
        hasTrailer: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with trailers.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by parent index number.' }),
          )
          .exactOptional(),
        hasParentalRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that have or do not have a parental rating.',
              }),
          )
          .exactOptional(),
        isHd: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are HD or not.' }),
          )
          .exactOptional(),
        is4K: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 4K or not.' }),
          )
          .exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        isUnaired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
          )
          .exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum critic rating.' }),
          )
          .exactOptional(),
        minPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
          .exactOptional(),
        minDateLastSaved: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
          .exactOptional(),
        minDateLastSavedForUser: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional. The minimum last saved date for the current user. Format = ISO.',
          })
          .exactOptional(),
        maxPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
          .exactOptional(),
        hasOverview: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an overview or not.' }),
          )
          .exactOptional(),
        hasImdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
          )
          .exactOptional(),
        hasTmdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
          )
          .exactOptional(),
        hasTvdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
          )
          .exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'When searching within folders, this determines whether or not the search will be recursive. true/false.',
              }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter based on a search term.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are played, or not.' }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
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
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person id.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
              }),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
              }),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
              }),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
              }),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        minOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        isLocked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are locked.' }),
          )
          .exactOptional(),
        isPlaceHolder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are placeholders.' }),
          )
          .exactOptional(),
        hasOfficialRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have official ratings.' }),
          )
          .exactOptional(),
        collapseBoxSetItems: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
          )
          .exactOptional(),
        minWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
          )
          .exactOptional(),
        is3D: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 3D, or not.' }),
          )
          .exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SeriesStatusSchema),
              )
              .nullable()
              .meta({
                description: 'Optional filter by Series Status. Allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Filter by items that are played, or not.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .meta({ description: 'Return item limit.' })
          .exactOptional(),
        groupItems: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether or not to group items into a parent container.' })
          .exactOptional(),
      }),
    )
    .output(z.array(BaseItemDtoSchema)),
  getUsersUserIdItemsResume: oc
    .route({
      method: 'GET',
      path: '/Users/{userId}/Items/Resume',
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      successDescription: 'Items returned.',
    })
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The start index.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The item limit.' }),
          )
          .exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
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
    .input(z.object({ userId: z.uuid().meta({ description: 'User id.' }) }))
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(z.array(BaseItemDtoSchema)),
  postUsersUserIdItemsItemIdRating: oc
    .route({
      method: 'POST',
      path: '/Users/{userId}/Items/{itemId}/Rating',
      tags: ['UserLibrary'],
      summary: "Updates a user's rating for an item.",
      successDescription: 'Item rating updated.',
    })
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        likes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
              }),
          )
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(z.array(BaseItemDtoSchema)),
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        CurrentPassword: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the current sha1-hashed password.' })
          .exactOptional(),
        CurrentPw: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the current plain text password.' })
          .exactOptional(),
        NewPw: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the new plain text password.' })
          .exactOptional(),
        ResetPassword: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether to reset the password.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        datePlayed: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The date the item was played.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        playMethod: PlayMethodSchema.exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        canSeek: z
          .stringbool()
          .default(false)
          .meta({ description: 'Indicates if the client can seek.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        nextMediaType: z
          .string()
          .nullable()
          .meta({ description: 'The next media type that will play.' })
          .exactOptional(),
        positionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description:
                  'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        positionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. The current position, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        volumeLevel: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Scale of 0-100.' }),
          )
          .exactOptional(),
        playMethod: PlayMethodSchema.exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        repeatMode: RepeatModeSchema.exactOptional(),
        isPaused: z
          .stringbool()
          .default(false)
          .meta({ description: 'Indicates if the player is paused.' })
          .exactOptional(),
        isMuted: z
          .stringbool()
          .default(false)
          .meta({ description: 'Indicates if the player is muted.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        AccessSchedules: z.array(AccessScheduleSchema).nullable().exactOptional(),
        AuthenticationProviderId: z.string().nullable().exactOptional(),
        BlockUnratedItems: z.array(UnratedItemSchema).nullable().exactOptional(),
        BlockedChannels: z.array(z.uuid()).nullable().exactOptional(),
        BlockedMediaFolders: z.array(z.uuid()).nullable().exactOptional(),
        BlockedTags: z.array(z.string()).nullable().exactOptional(),
        EnableAllChannels: z.boolean().exactOptional(),
        EnableAllDevices: z.boolean().exactOptional(),
        EnableAllFolders: z.boolean().exactOptional(),
        EnableAudioPlaybackTranscoding: z.boolean().exactOptional(),
        EnableContentDeletion: z.boolean().exactOptional(),
        EnableContentDeletionFromFolders: z.array(z.string()).nullable().exactOptional(),
        EnableContentDownloading: z.boolean().exactOptional(),
        EnableLiveTvAccess: z.boolean().exactOptional(),
        EnableLiveTvManagement: z.boolean().exactOptional(),
        EnableMediaConversion: z.boolean().exactOptional(),
        EnableMediaPlayback: z.boolean().exactOptional(),
        EnablePlaybackRemuxing: z.boolean().exactOptional(),
        EnablePublicSharing: z.boolean().exactOptional(),
        EnableRemoteAccess: z.boolean().exactOptional(),
        EnableRemoteControlOfOtherUsers: z.boolean().exactOptional(),
        EnableSharedDeviceControl: z.boolean().exactOptional(),
        EnableSyncTranscoding: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [enable synchronize].' })
          .exactOptional(),
        EnableUserPreferenceAccess: z.boolean().exactOptional(),
        EnableVideoPlaybackTranscoding: z.boolean().exactOptional(),
        EnabledChannels: z.array(z.uuid()).nullable().exactOptional(),
        EnabledDevices: z.array(z.string()).nullable().exactOptional(),
        EnabledFolders: z.array(z.uuid()).nullable().exactOptional(),
        ForceRemoteSourceTranscoding: z.boolean().exactOptional(),
        InvalidLoginAttemptCount: z.int32().exactOptional(),
        IsAdministrator: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether this instance is administrator.',
          })
          .exactOptional(),
        IsDisabled: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether this instance is disabled.',
          })
          .exactOptional(),
        IsHidden: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether this instance is hidden.' })
          .exactOptional(),
        LoginAttemptsBeforeLockout: z.int32().exactOptional(),
        MaxActiveSessions: z.int32().exactOptional(),
        MaxParentalRating: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max parental rating.' })
          .exactOptional(),
        PasswordResetProviderId: z.string().nullable().exactOptional(),
        RemoteClientBitrateLimit: z.int32().exactOptional(),
        SyncPlayAccess: SyncPlayUserAccessTypeSchema.exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        mediaType: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The media types.' }),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The type.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The start index.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to enable the total record count.' })
          .exactOptional(),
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
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        includeExternalContent: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to include external views such as channels or live tv.',
              }),
          )
          .exactOptional(),
        presetViews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Preset views.' }),
          )
          .exactOptional(),
        includeHidden: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether or not to include hidden content.' })
          .exactOptional(),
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
      z.object({
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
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
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item id list. This allows multiple, comma delimited.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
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
    .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item the subtitle belongs to.' }),
        Data: z.string().meta({ description: 'Gets or sets the subtitle data.' }),
        Format: z.string().meta({ description: 'Gets or sets the subtitle format.' }),
        IsForced: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether the subtitle is forced.' }),
        Language: z.string().meta({ description: 'Gets or sets the subtitle language.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The index of the subtitle file.' }),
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
      z.object({
        itemId: z.string().meta({ description: 'The video id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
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
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
        segmentContainer: z.string().meta({ description: 'The segment container.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The segment id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .nullable()
          .meta({ description: 'The audio container.' })
          .exactOptional(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The max width.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The max height.' }),
          )
          .exactOptional(),
        enableSubtitlesInManifest: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable subtitles in the manifest.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .meta({ description: 'The media version id, if playing an alternate version.' }),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
        enableAdaptiveBitrateStreaming: z
          .stringbool()
          .default(true)
          .meta({ description: 'Enable adaptive bitrate streaming.' })
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .nullable()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          })
          .exactOptional(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle stream index.' }),
        format: z.string().meta({ description: 'The format of the returned subtitle.' }),
        endPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Optional. The end position of the subtitle in ticks.' }),
          )
          .exactOptional(),
        copyTimestamps: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to copy the timestamps.' })
          .exactOptional(),
        addVttTimeMap: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to add a VTT time map.' })
          .exactOptional(),
        startPositionTicks: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Optional. The start position of the subtitle in ticks.' })
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle stream index.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle segment length.' }),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle stream index.' }),
        startPositionTicks: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Optional. The start position of the subtitle in ticks.' }),
        format: z.string().meta({ description: 'The format of the returned subtitle.' }),
        endPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Optional. The end position of the subtitle in ticks.' }),
          )
          .exactOptional(),
        copyTimestamps: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to copy the timestamps.' })
          .exactOptional(),
        addVttTimeMap: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to add a VTT time map.' })
          .exactOptional(),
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
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        stream: z.string(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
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
      z.object({
        videoId: z.uuid().meta({ description: 'Video ID.' }),
        mediaSourceId: z.string().meta({ description: 'Media Source ID.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Attachment Index.' }),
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
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Skips over a given number of items within the results. Use for paging.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be excluded based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be included based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User Id.' }).exactOptional(),
        recursive: z
          .stringbool()
          .default(true)
          .meta({ description: 'Search recursively.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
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
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The year.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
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
    .input(
      z.object({
        name: z.string().nullable().meta({ description: 'The name of the page.' }).exactOptional(),
      }),
    ),
  getWebConfigurationPages: oc
    .route({
      method: 'GET',
      path: '/web/ConfigurationPages',
      tags: ['Dashboard'],
      summary: 'Gets the configuration pages.',
      successDescription: 'ConfigurationPages returned.',
    })
    .input(
      z.object({
        enableInMainMenu: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to enable in the main menu.' }),
          )
          .exactOptional(),
        pageType: ConfigurationPageTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(ConfigurationPageInfoSchema)),
}
