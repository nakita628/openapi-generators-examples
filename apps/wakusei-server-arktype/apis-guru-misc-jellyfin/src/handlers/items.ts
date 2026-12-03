import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
    type({
      imageUrl: type('string').describe('The image url.'),
      providerName: type('string').describe('The provider name.'),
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
  .output(type(RemoteSearchResultSchema).array())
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
          .describe('Optional. Specify additional fields of information to return in the output.'),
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
      'AlbumPrimaryImageTag?': type('string | null').describe('Gets or sets the album image tag.'),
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
      'CollectionType?': type('string | null').describe('Gets or sets the type of the collection.'),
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
      'ProgramCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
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
      'SeriesTimerId?': type('string | null').describe('Gets or sets the series timer identifier.'),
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
  .input(type({ itemId: type('string.uuid').describe('The item id.') }))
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
    type({
      itemId: type('string.uuid').describe('The item id.'),
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user id, and attach user data.',
      ),
    }),
  )
  .output(type(BaseItemDtoSchema).array())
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
    type({
      itemId: type('string.uuid').describe('The item id.'),
      'contentType?': type('string | null').describe('The content type of the item.'),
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
  .input(type({ itemId: type('string') }))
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
  .input(type({ itemId: type('string.uuid').describe('The item id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdExternalIdInfos = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/ExternalIdInfos',
    tags: ['ItemLookup'],
    summary: "Get the item's external id info.",
    successDescription: 'External id info retrieved.',
  })
  .input(type({ itemId: type('string.uuid').describe('Item id.') }))
  .output(type(ExternalIdInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdFile = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/File',
    tags: ['Library'],
    summary: 'Get the original file of an item.',
    successDescription: 'File stream returned.',
  })
  .input(type({ itemId: type('string.uuid').describe('The item id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsItemIdImages = os
  .route({
    method: 'GET',
    path: '/Items/{itemId}/Images',
    tags: ['Image'],
    summary: 'Get item image infos.',
    successDescription: 'Item images returned.',
  })
  .input(type({ itemId: type('string.uuid').describe('Item id.') }))
  .output(type(ImageInfoSchema).array())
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
  .input(type({ itemId: type('string.uuid').describe('Item id.'), imageType: ImageTypeSchema }))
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
  .input(type({ itemId: type('string.uuid').describe('The item id.') }))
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
    type({
      itemId: type('string.uuid').describe('The item id.'),
      userId: type('string.uuid').describe('The user id.'),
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
    type({
      itemId: type('string.uuid').describe('Item Id.'),
      type: ImageTypeSchema,
      'imageUrl?': type('string | null').describe('The image url.'),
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
  .input(type({ itemId: type('string.uuid').describe('Item Id.') }))
  .output(type(ImageProviderInfoSchema).array())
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
  .output(type(RemoteSubtitleInfoSchema).array())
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
    type({
      itemId: type('string.uuid').describe('The item id.'),
      subtitleId: type('string').describe('The subtitle id.'),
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
  .output(ThemeMediaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
