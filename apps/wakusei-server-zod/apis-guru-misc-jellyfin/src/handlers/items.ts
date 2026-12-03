import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemPersonSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  DayOfWeekSchema,
  DeviceProfileSchema,
  ExternalIdInfoSchema,
  ExternalUrlSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageOrientationSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  MediaSourceInfoSchema,
  MediaStreamSchema,
  MediaUrlSchema,
  MetadataEditorInfoSchema,
  MetadataFieldSchema,
  MetadataRefreshModeSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  NameGuidPairSchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PlayAccessSchema,
  PlaybackInfoResponseSchema,
  ProgramAudioSchema,
  QueryFiltersLegacySchema,
  QueryFiltersSchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  ThemeMediaResultSchema,
  TrailerInfoRemoteSearchQuerySchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../components'

export const getItems = os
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
          description: 'Optional. The minimum last saved date for the current user. Format = ISO.',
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
            .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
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
            .meta({ description: 'Optional, the max number of images to return, per image type.' }),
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItems = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsCounts = os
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
  .output(ItemCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsFilters = os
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
  .output(QueryFiltersLegacySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsFilters2 = os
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
  .output(QueryFiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchApplyItemId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchBook = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Book',
    tags: ['ItemLookup'],
    summary: 'Get book remote search.',
    successDescription: 'Book remote search executed.',
  })
  .input(BookInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchBoxSet = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/BoxSet',
    tags: ['ItemLookup'],
    summary: 'Get box set remote search.',
    successDescription: 'Box set remote search executed.',
  })
  .input(BoxSetInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsRemoteSearchImage = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMovie = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Movie',
    tags: ['ItemLookup'],
    summary: 'Get movie remote search.',
    successDescription: 'Movie remote search executed.',
  })
  .input(MovieInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMusicAlbum = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/MusicAlbum',
    tags: ['ItemLookup'],
    summary: 'Get music album remote search.',
    successDescription: 'Music album remote search executed.',
  })
  .input(AlbumInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMusicArtist = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/MusicArtist',
    tags: ['ItemLookup'],
    summary: 'Get music artist remote search.',
    successDescription: 'Music artist remote search executed.',
  })
  .input(ArtistInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchMusicVideo = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/MusicVideo',
    tags: ['ItemLookup'],
    summary: 'Get music video remote search.',
    successDescription: 'Music video remote search executed.',
  })
  .input(MusicVideoInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchPerson = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Person',
    tags: ['ItemLookup'],
    summary: 'Get person remote search.',
    successDescription: 'Person remote search executed.',
  })
  .input(PersonLookupInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchSeries = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Series',
    tags: ['ItemLookup'],
    summary: 'Get series remote search.',
    successDescription: 'Series remote search executed.',
  })
  .input(SeriesInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsRemoteSearchTrailer = os
  .route({
    method: 'POST',
    path: '/Items/RemoteSearch/Trailer',
    tags: ['ItemLookup'],
    summary: 'Get trailer remote search.',
    successDescription: 'Trailer remote search executed.',
  })
  .input(TrailerInfoRemoteSearchQuerySchema)
  .output(z.array(RemoteSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsIdInstantMix = os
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
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemId = os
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
      Album: z.string().nullable().meta({ description: 'Gets or sets the album.' }).exactOptional(),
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
        .meta({ description: 'Gets or sets a value indicating whether this instance is premiere.' })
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/Items/{itemId}',
    tags: ['Library'],
    summary: 'Deletes an item from the library and filesystem.',
    successStatus: 204,
    successDescription: 'Item deleted.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdAncestors = os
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
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdContentType = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdCriticReviews = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/CriticReviews',
    tags: ['Library'],
    summary: 'Gets critic review for an item.',
    deprecated: true,
    successDescription: 'Critic reviews returned.',
  })
  .input(z.object({ itemId: z.string() }))
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdDownload = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Download',
    tags: ['Library'],
    summary: 'Downloads item media.',
    successDescription: 'Media downloaded.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdExternalIdInfos = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/ExternalIdInfos',
    tags: ['ItemLookup'],
    summary: "Get the item's external id info.",
    successDescription: 'External id info retrieved.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }))
  .output(z.array(ExternalIdInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdFile = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/File',
    tags: ['Library'],
    summary: 'Get the original file of an item.',
    successDescription: 'File stream returned.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImages = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Images',
    tags: ['Image'],
    summary: 'Get item image infos.',
    successDescription: 'Item images returned.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'Item id.' }) }))
  .output(z.array(ImageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImagesImageType = os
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdImagesImageType = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemIdImagesImageType = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImagesImageTypeImageIndex = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdImagesImageTypeImageIndex = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: '(Unused) Image index.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsItemIdImagesImageTypeImageIndex = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The image index.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdImagesImageTypeImageIndexIndex = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Old image index.' }),
      newIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'New image index.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdMetadataEditor = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/MetadataEditor',
    tags: ['ItemUpdate'],
    summary: 'Gets metadata editor info for an item.',
    successDescription: 'Item metadata editor returned.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) }))
  .output(MetadataEditorInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdPlaybackInfo = os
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
  .output(PlaybackInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdPlaybackInfo = os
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
  .output(PlaybackInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdRefresh = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdRemoteImages = os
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
  .output(RemoteImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdRemoteImagesDownload = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdRemoteImagesProviders = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/RemoteImages/Providers',
    tags: ['RemoteImage'],
    summary: 'Gets available remote image providers for an item.',
    successDescription: 'Returned remote image providers.',
  })
  .input(z.object({ itemId: z.uuid().meta({ description: 'Item Id.' }) }))
  .output(z.array(ImageProviderInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdRemoteSearchSubtitlesLanguage = os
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
  .output(z.array(RemoteSubtitleInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemsItemIdRemoteSearchSubtitlesSubtitleId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdSimilar = os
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
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdThemeMedia = os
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
  .output(AllThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdThemeSongs = os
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
  .output(ThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdThemeVideos = os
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
  .output(ThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
