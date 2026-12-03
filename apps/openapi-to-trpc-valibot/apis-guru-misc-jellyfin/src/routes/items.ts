import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItems: t.procedure
    .input(
      v.object({
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The user id supplied as query parameter.'),
          ),
        ),
        maxOfficialRating: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).'),
          ),
        ),
        hasThemeSong: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with theme songs.'),
          ),
        ),
        hasThemeVideo: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with theme videos.'),
          ),
        ),
        hasSubtitles: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with subtitles.'),
          ),
        ),
        hasSpecialFeature: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with special features.'),
          ),
        ),
        hasTrailer: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter by items with trailers.')),
        ),
        adjacentTo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Return items that are siblings of a supplied item.'),
          ),
        ),
        parentIndexNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional filter by parent index number.'),
          ),
        ),
        hasParentalRating: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have or do not have a parental rating.'),
          ),
        ),
        isHd: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are HD or not.'),
          ),
        ),
        is4K: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are 4K or not.'),
          ),
        ),
        locationTypes: v.optional(
          v.pipe(
            v.nullable(v.array(LocationTypeSchema)),
            v.description(
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
            ),
          ),
        ),
        excludeLocationTypes: v.optional(
          v.pipe(
            v.nullable(v.array(LocationTypeSchema)),
            v.description(
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
            ),
          ),
        ),
        isMissing: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are missing episodes or not.'),
          ),
        ),
        isUnaired: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are unaired episodes or not.'),
          ),
        ),
        minCommunityRating: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional filter by minimum community rating.'),
          ),
        ),
        minCriticRating: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional filter by minimum critic rating.'),
          ),
        ),
        minPremiereDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum premiere date. Format = ISO.'),
          ),
        ),
        minDateLastSaved: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum last saved date. Format = ISO.'),
          ),
        ),
        minDateLastSavedForUser: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Optional. The minimum last saved date for the current user. Format = ISO.',
            ),
          ),
        ),
        maxPremiereDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The maximum premiere date. Format = ISO.'),
          ),
        ),
        hasOverview: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have an overview or not.'),
          ),
        ),
        hasImdbId: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have an imdb id or not.'),
          ),
        ),
        hasTmdbId: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have a tmdb id or not.'),
          ),
        ),
        hasTvdbId: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have a tvdb id or not.'),
          ),
        ),
        excludeItemIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
            ),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            ),
          ),
        ),
        searchTerm: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter based on a search term.')),
        ),
        sortOrder: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Sort Order - Ascending,Descending.')),
        ),
        parentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
          ),
        ),
        excludeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
          ),
        ),
        includeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFilterSchema)),
            v.description(
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            ),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are marked as favorite, or not.'),
          ),
        ),
        mediaTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Optional filter by MediaType. Allows multiple, comma delimited.'),
          ),
        ),
        imageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description(
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            ),
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
            ),
          ),
        ),
        isPlayed: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are played, or not.'),
          ),
        ),
        genres: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        officialRatings: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        years: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional, include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional, the max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        person: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
            ),
          ),
        ),
        personIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            ),
          ),
        ),
        personTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
          ),
        ),
        studios: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        excludeArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        artistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            ),
          ),
        ),
        albumArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            ),
          ),
        ),
        contributingArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            ),
          ),
        ),
        albums: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        albumIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            ),
          ),
        ),
        videoTypes: v.optional(
          v.pipe(
            v.nullable(v.array(VideoTypeSchema)),
            v.description(
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
            ),
          ),
        ),
        minOfficialRating: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).'),
          ),
        ),
        isLocked: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are locked.'),
          ),
        ),
        isPlaceHolder: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are placeholders.'),
          ),
        ),
        hasOfficialRating: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have official ratings.'),
          ),
        ),
        collapseBoxSetItems: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to hide items behind their boxsets.'),
          ),
        ),
        minWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the minimum width of the item.'),
          ),
        ),
        minHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the minimum height of the item.'),
          ),
        ),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the maximum width of the item.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the maximum height of the item.'),
          ),
        ),
        is3D: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are 3D, or not.'),
          ),
        ),
        seriesStatus: v.optional(
          v.pipe(
            v.nullable(v.array(SeriesStatusSchema)),
            v.description('Optional filter by Series Status. Allows multiple, comma delimited.'),
          ),
        ),
        nameStartsWithOrGreater: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
            ),
          ),
        ),
        nameStartsWith: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional filter by items whose name is sorted equally than a given input string.',
            ),
          ),
        ),
        nameLessThan: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional filter by items whose name is equally or lesser than a given input string.',
            ),
          ),
        ),
        studioIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        genreIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            ),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Enable the total record count.'),
        ),
        enableImages: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('Optional, include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItems: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('The item ids.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsCounts: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description("Optional. Get counts from a specific user's library."),
          ),
          isFavorite: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Get counts of favorite items.'),
          ),
        }),
      ),
    )
    .output(ItemCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. User id.'),
          ),
          parentId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Parent id.'),
          ),
          includeItemTypes: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
          ),
          mediaTypes: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Optional. Filter by MediaType. Allows multiple, comma delimited.'),
          ),
        }),
      ),
    )
    .output(QueryFiltersLegacySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters2: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. User id.'),
          ),
          parentId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
          includeItemTypes: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
          ),
          isAiring: v.pipe(v.nullable(v.boolean()), v.description('Optional. Is item airing.')),
          isMovie: v.pipe(v.nullable(v.boolean()), v.description('Optional. Is item movie.')),
          isSports: v.pipe(v.nullable(v.boolean()), v.description('Optional. Is item sports.')),
          isKids: v.pipe(v.nullable(v.boolean()), v.description('Optional. Is item kids.')),
          isNews: v.pipe(v.nullable(v.boolean()), v.description('Optional. Is item news.')),
          isSeries: v.pipe(v.nullable(v.boolean()), v.description('Optional. Is item series.')),
          recursive: v.pipe(v.nullable(v.boolean()), v.description('Optional. Search recursive.')),
        }),
      ),
    )
    .output(QueryFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchApplyItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        replaceAllImages: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Whether or not to replace all images. Default: True.'),
        ),
        AlbumArtist: v.optional(RemoteSearchResultSchema),
        Artists: v.optional(v.nullable(v.array(RemoteSearchResultSchema))),
        ImageUrl: v.optional(v.nullable(v.string())),
        IndexNumber: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        IndexNumberEnd: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.'))),
        Overview: v.optional(v.nullable(v.string())),
        ParentIndexNumber: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        PremiereDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        ProductionYear: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the year.'),
          ),
        ),
        ProviderIds: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Gets or sets the provider ids.'),
          ),
        ),
        SearchProviderName: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBook: t.procedure
    .input(BookInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBoxSet: t.procedure
    .input(BoxSetInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsRemoteSearchImage: t.procedure
    .input(
      v.object({
        imageUrl: v.pipe(v.string(), v.description('The image url.')),
        providerName: v.pipe(v.string(), v.description('The provider name.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMovie: t.procedure
    .input(MovieInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicAlbum: t.procedure
    .input(AlbumInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicArtist: t.procedure
    .input(ArtistInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicVideo: t.procedure
    .input(MusicVideoInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchPerson: t.procedure
    .input(PersonLookupInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchSeries: t.procedure
    .input(SeriesInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchTrailer: t.procedure
    .input(TrailerInfoRemoteSearchQuerySchema)
    .output(v.array(RemoteSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdInstantMix: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        AirDays: v.optional(
          v.pipe(v.nullable(v.array(DayOfWeekSchema)), v.description('Gets or sets the air days.')),
        ),
        AirTime: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the air time.')),
        ),
        AirsAfterSeasonNumber: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        AirsBeforeEpisodeNumber: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        AirsBeforeSeasonNumber: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        Album: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the album.'))),
        AlbumArtist: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the album artist.')),
        ),
        AlbumArtists: v.optional(
          v.pipe(
            v.nullable(v.array(NameGuidPairSchema)),
            v.description('Gets or sets the album artists.'),
          ),
        ),
        AlbumCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the album count.'),
          ),
        ),
        AlbumId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the album id.'),
          ),
        ),
        AlbumPrimaryImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the album image tag.')),
        ),
        Altitude: v.optional(v.nullable(v.number())),
        Aperture: v.optional(v.nullable(v.number())),
        ArtistCount: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        ArtistItems: v.optional(
          v.pipe(
            v.nullable(v.array(NameGuidPairSchema)),
            v.description('Gets or sets the artist items.'),
          ),
        ),
        Artists: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the artists.')),
        ),
        AspectRatio: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the aspect ratio.')),
        ),
        Audio: v.optional(ProgramAudioSchema),
        BackdropImageTags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Gets or sets the backdrop image tags.'),
          ),
        ),
        CameraMake: v.optional(v.nullable(v.string())),
        CameraModel: v.optional(v.nullable(v.string())),
        CanDelete: v.optional(v.nullable(v.boolean())),
        CanDownload: v.optional(v.nullable(v.boolean())),
        ChannelId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the channel identifier.'),
          ),
        ),
        ChannelName: v.optional(v.nullable(v.string())),
        ChannelNumber: v.optional(v.nullable(v.string())),
        ChannelPrimaryImageTag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the channel primary image tag.'),
          ),
        ),
        ChannelType: v.optional(ChannelTypeSchema),
        Chapters: v.optional(
          v.pipe(
            v.nullable(v.array(ChapterInfoSchema)),
            v.description('Gets or sets the chapters.'),
          ),
        ),
        ChildCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the child count.'),
          ),
        ),
        CollectionType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the collection.')),
        ),
        CommunityRating: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Gets or sets the community rating.'),
          ),
        ),
        CompletionPercentage: v.optional(
          v.pipe(v.nullable(v.number()), v.description('Gets or sets the completion percentage.')),
        ),
        Container: v.optional(v.nullable(v.string())),
        CriticRating: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Gets or sets the critic rating.'),
          ),
        ),
        CumulativeRunTimeTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Gets or sets the cumulative run time ticks.'),
          ),
        ),
        CurrentProgram: v.optional(BaseItemDtoSchema),
        CustomRating: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the custom rating.')),
        ),
        DateCreated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Gets or sets the date created.'),
          ),
        ),
        DateLastMediaAdded: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        DisplayOrder: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the display order.')),
        ),
        DisplayPreferencesId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the display preferences id.')),
        ),
        EnableMediaSourceDisplay: v.optional(v.nullable(v.boolean())),
        EndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Gets or sets the end date.'),
          ),
        ),
        EpisodeCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the episode count.'),
          ),
        ),
        EpisodeTitle: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the episode title.')),
        ),
        Etag: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the etag.'))),
        ExposureTime: v.optional(v.nullable(v.number())),
        ExternalUrls: v.optional(
          v.pipe(
            v.nullable(v.array(ExternalUrlSchema)),
            v.description('Gets or sets the external urls.'),
          ),
        ),
        ExtraType: v.optional(v.nullable(v.string())),
        FocalLength: v.optional(v.nullable(v.number())),
        ForcedSortName: v.optional(v.nullable(v.string())),
        GenreItems: v.optional(v.nullable(v.array(NameGuidPairSchema))),
        Genres: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the genres.')),
        ),
        HasSubtitles: v.optional(v.nullable(v.boolean())),
        Height: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        Id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Gets or sets the id.'),
          ),
        ),
        ImageBlurHashes: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  Art: v.record(v.string(), v.string()),
                  Backdrop: v.record(v.string(), v.string()),
                  Banner: v.record(v.string(), v.string()),
                  Box: v.record(v.string(), v.string()),
                  BoxRear: v.record(v.string(), v.string()),
                  Chapter: v.record(v.string(), v.string()),
                  Disc: v.record(v.string(), v.string()),
                  Logo: v.record(v.string(), v.string()),
                  Menu: v.record(v.string(), v.string()),
                  Primary: v.record(v.string(), v.string()),
                  Profile: v.record(v.string(), v.string()),
                  Screenshot: v.record(v.string(), v.string()),
                  Thumb: v.record(v.string(), v.string()),
                }),
              ),
            ),
            v.description(
              'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
            ),
          ),
        ),
        ImageOrientation: v.optional(ImageOrientationSchema),
        ImageTags: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Gets or sets the image tags.'),
          ),
        ),
        IndexNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the index number.'),
          ),
        ),
        IndexNumberEnd: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the index number end.'),
          ),
        ),
        IsFolder: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is folder.'),
          ),
        ),
        IsHD: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is HD.'),
          ),
        ),
        IsKids: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is kids.'),
          ),
        ),
        IsLive: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is live.'),
          ),
        ),
        IsMovie: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is movie.'),
          ),
        ),
        IsNews: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is news.'),
          ),
        ),
        IsPlaceHolder: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is place holder.'),
          ),
        ),
        IsPremiere: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is premiere.'),
          ),
        ),
        IsRepeat: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is repeat.'),
          ),
        ),
        IsSeries: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is series.'),
          ),
        ),
        IsSports: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether this instance is sports.'),
          ),
        ),
        IsoSpeedRating: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        IsoType: v.optional(IsoTypeSchema),
        Latitude: v.optional(v.nullable(v.number())),
        LocalTrailerCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the local trailer count.'),
          ),
        ),
        LocationType: v.optional(LocationTypeSchema),
        LockData: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether [enable internet providers].'),
          ),
        ),
        LockedFields: v.optional(
          v.pipe(
            v.nullable(v.array(MetadataFieldSchema)),
            v.description('Gets or sets the locked fields.'),
          ),
        ),
        Longitude: v.optional(v.nullable(v.number())),
        MediaSourceCount: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        MediaSources: v.optional(
          v.pipe(
            v.nullable(v.array(MediaSourceInfoSchema)),
            v.description('Gets or sets the media versions.'),
          ),
        ),
        MediaStreams: v.optional(
          v.pipe(
            v.nullable(v.array(MediaStreamSchema)),
            v.description('Gets or sets the media streams.'),
          ),
        ),
        MediaType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the media.')),
        ),
        MovieCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the movie count.'),
          ),
        ),
        MusicVideoCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the music video count.'),
          ),
        ),
        Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.'))),
        Number: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the number.')),
        ),
        OfficialRating: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the official rating.')),
        ),
        OriginalTitle: v.optional(v.nullable(v.string())),
        Overview: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the overview.')),
        ),
        ParentArtImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent art image tag.')),
        ),
        ParentArtItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the item does not have a art, this will hold the Id of the Parent that has one.',
            ),
          ),
        ),
        ParentBackdropImageTags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Gets or sets the parent backdrop image tags.'),
          ),
        ),
        ParentBackdropItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
            ),
          ),
        ),
        ParentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the parent id.'),
          ),
        ),
        ParentIndexNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the parent index number.'),
          ),
        ),
        ParentLogoImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent logo image tag.')),
        ),
        ParentLogoItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If the item does not have a logo, this will hold the Id of the Parent that has one.',
            ),
          ),
        ),
        ParentPrimaryImageItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the parent primary image item identifier.'),
          ),
        ),
        ParentPrimaryImageTag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the parent primary image tag.'),
          ),
        ),
        ParentThumbImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb image tag.')),
        ),
        ParentThumbItemId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb item id.')),
        ),
        PartCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the part count.'),
          ),
        ),
        Path: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the path.'))),
        People: v.optional(
          v.pipe(
            v.nullable(v.array(BaseItemPersonSchema)),
            v.description('Gets or sets the people.'),
          ),
        ),
        PlayAccess: v.optional(PlayAccessSchema),
        PlaylistItemId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the playlist item identifier.'),
          ),
        ),
        PreferredMetadataCountryCode: v.optional(v.nullable(v.string())),
        PreferredMetadataLanguage: v.optional(v.nullable(v.string())),
        PremiereDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Gets or sets the premiere date.'),
          ),
        ),
        PrimaryImageAspectRatio: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Gets or sets the primary image aspect ratio, after image enhancements.'),
          ),
        ),
        ProductionLocations: v.optional(v.nullable(v.array(v.string()))),
        ProductionYear: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the production year.'),
          ),
        ),
        ProgramCount: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        ProgramId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
        ),
        ProviderIds: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Gets or sets the provider ids.'),
          ),
        ),
        RecursiveItemCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the recursive item count.'),
          ),
        ),
        RemoteTrailers: v.optional(
          v.pipe(
            v.nullable(v.array(MediaUrlSchema)),
            v.description('Gets or sets the trailer urls.'),
          ),
        ),
        RunTimeTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Gets or sets the run time ticks.'),
          ),
        ),
        ScreenshotImageTags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Gets or sets the screenshot image tags.'),
          ),
        ),
        SeasonId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the season identifier.'),
          ),
        ),
        SeasonName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the season.')),
        ),
        SeriesCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the series count.'),
          ),
        ),
        SeriesId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the series id.'),
          ),
        ),
        SeriesName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the series.')),
        ),
        SeriesPrimaryImageTag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the series primary image tag.'),
          ),
        ),
        SeriesStudio: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the series studio.')),
        ),
        SeriesThumbImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the series thumb image tag.')),
        ),
        SeriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the series timer identifier.'),
          ),
        ),
        ServerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
        ),
        ShutterSpeed: v.optional(v.nullable(v.number())),
        Software: v.optional(v.nullable(v.string())),
        SongCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the song count.'),
          ),
        ),
        SortName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the sort.')),
        ),
        SourceType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the source.')),
        ),
        SpecialFeatureCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the special feature count.'),
          ),
        ),
        StartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The start date of the recording, in UTC.'),
          ),
        ),
        Status: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the status.')),
        ),
        Studios: v.optional(
          v.pipe(
            v.nullable(v.array(NameGuidPairSchema)),
            v.description('Gets or sets the studios.'),
          ),
        ),
        SupportsSync: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether [supports synchronize].'),
          ),
        ),
        Taglines: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the taglines.')),
        ),
        Tags: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Gets or sets the tags.')),
        ),
        TimerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the timer identifier.')),
        ),
        TrailerCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the trailer count.'),
          ),
        ),
        Type: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the type.'))),
        UserData: v.optional(UserItemDataDtoSchema),
        Video3DFormat: v.optional(Video3DFormatSchema),
        VideoType: v.optional(VideoTypeSchema),
        Width: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdAncestors: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
      }),
    )
    .output(v.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdContentType: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        contentType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The content type of the item.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdCriticReviews: t.procedure
    .input(v.object({ itemId: v.string() }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdDownload: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdExternalIdInfos: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(v.array(ExternalIdInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdFile: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImages: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(v.array(ImageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageType: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Image index.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageType: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageType: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageType: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image index.'),
        ),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('(Unused) Image index.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The image index.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image index.'),
        ),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndexIndex: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Old image index.'),
        ),
        newIndex: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('New image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        v.object({
          itemId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Item id.'),
          ),
          imageType: ImageTypeSchema,
          maxWidth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The maximum image width to return.'),
          ),
          maxHeight: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The maximum image height to return.'),
          ),
          width: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('The fixed image width to return.'),
            ),
          ),
          height: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('The fixed image height to return.'),
            ),
          ),
          quality: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              ),
            ),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
          cropWhitespace: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              ),
            ),
          ),
          format: ImageFormatSchema,
          addPlayedIndicator: v.optional(
            v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
          ),
          percentPlayed: v.pipe(
            v.number(),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
          unplayedCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
          blur: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('Optional. Blur image.'),
            ),
          ),
          backgroundColor: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Optional. Apply a background color for transparent images.'),
            ),
          ),
          foregroundLayer: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Optional. Apply a foreground layer on top of the image.'),
            ),
          ),
          imageIndex: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Image index.'),
          ),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        v.object({
          itemId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Item id.'),
          ),
          imageType: ImageTypeSchema,
          maxWidth: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The maximum image width to return.'),
          ),
          maxHeight: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The maximum image height to return.'),
          ),
          width: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('The fixed image width to return.'),
            ),
          ),
          height: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('The fixed image height to return.'),
            ),
          ),
          quality: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              ),
            ),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
          cropWhitespace: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              ),
            ),
          ),
          format: ImageFormatSchema,
          addPlayedIndicator: v.optional(
            v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
          ),
          percentPlayed: v.pipe(
            v.number(),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
          unplayedCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
          blur: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('Optional. Blur image.'),
            ),
          ),
          backgroundColor: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Optional. Apply a background color for transparent images.'),
            ),
          ),
          foregroundLayer: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Optional. Apply a foreground layer on top of the image.'),
            ),
          ),
          imageIndex: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Image index.'),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getItemsItemIdMetadataEditor: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
      }),
    )
    .output(MetadataEditorInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdPlaybackInfo: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
      }),
    )
    .output(PlaybackInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdPlaybackInfo: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The user id.'),
          ),
        ),
        maxStreamingBitrate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum streaming bitrate.'),
          ),
        ),
        startTimeTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('The start time in ticks.'),
          ),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The audio stream index.'),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The subtitle stream index.'),
          ),
        ),
        maxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum number of audio channels.'),
          ),
        ),
        mediaSourceId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The media source id.')),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The livestream id.')),
        ),
        autoOpenLiveStream: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether to auto open the livestream.')),
        ),
        enableDirectPlay: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable direct play. Default: true.'),
          ),
        ),
        enableDirectStream: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable direct stream. Default: true.'),
          ),
        ),
        enableTranscoding: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable transcoding. Default: true.'),
          ),
        ),
        allowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to allow to copy the video stream. Default: true.'),
          ),
        ),
        allowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to allow to copy the audio stream. Default: true.'),
          ),
        ),
        AllowAudioStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to allow audio stream copy.'),
          ),
        ),
        AllowVideoStreamCopy: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to enable video stream copy.'),
          ),
        ),
        AudioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the audio stream index.'),
          ),
        ),
        AutoOpenLiveStream: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to auto open the live stream.'),
          ),
        ),
        DeviceProfile: v.optional(DeviceProfileSchema),
        EnableDirectPlay: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to enable direct play.'),
          ),
        ),
        EnableDirectStream: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to enable direct stream.'),
          ),
        ),
        EnableTranscoding: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets a value indicating whether to enable transcoding.'),
          ),
        ),
        LiveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the live stream id.')),
        ),
        MaxAudioChannels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the max audio channels.'),
          ),
        ),
        MaxStreamingBitrate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the max streaming bitrate.'),
          ),
        ),
        MediaSourceId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the media source id.')),
        ),
        StartTimeTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Gets or sets the start time in ticks.'),
          ),
        ),
        SubtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the subtitle stream index.'),
          ),
        ),
        UserId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Gets or sets the playback userId.'),
          ),
        ),
      }),
    )
    .output(PlaybackInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRefresh: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        metadataRefreshMode: v.optional(MetadataRefreshModeSchema),
        imageRefreshMode: v.optional(MetadataRefreshModeSchema),
        replaceAllMetadata: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
          ),
        ),
        replaceAllImages: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImages: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item Id.'),
        ),
        type: v.optional(ImageTypeSchema),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        providerName: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. The image provider to use.')),
        ),
        includeAllLanguages: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Optional. Include all languages.'),
        ),
      }),
    )
    .output(RemoteImageResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteImagesDownload: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item Id.'),
        ),
        type: ImageTypeSchema,
        imageUrl: v.optional(v.pipe(v.nullable(v.string()), v.description('The image url.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImagesProviders: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item Id.'),
        ),
      }),
    )
    .output(v.array(ImageProviderInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteSearchSubtitlesLanguage: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        language: v.pipe(v.string(), v.description('The language of the subtitles.')),
        isPerfectMatch: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Only show subtitles which are a perfect match.'),
          ),
        ),
      }),
    )
    .output(v.array(RemoteSubtitleInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        subtitleId: v.pipe(v.string(), v.description('The subtitle id.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSimilar: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        excludeArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('Exclude artist ids.'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeMedia: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        inheritFromParent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Optional. Determines whether or not parent items should be searched for theme media.',
          ),
        ),
      }),
    )
    .output(AllThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeSongs: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        inheritFromParent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Optional. Determines whether or not parent items should be searched for theme media.',
          ),
        ),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeVideos: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        inheritFromParent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Optional. Determines whether or not parent items should be searched for theme media.',
          ),
        ),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
