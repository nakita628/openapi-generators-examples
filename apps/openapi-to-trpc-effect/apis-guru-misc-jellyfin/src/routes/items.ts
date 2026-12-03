import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The user id supplied as query parameter.',
            }),
          ),
          maxOfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
            }),
          ),
          hasThemeSong: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with theme songs.',
            }),
          ),
          hasThemeVideo: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with theme videos.',
            }),
          ),
          hasSubtitles: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with subtitles.',
            }),
          ),
          hasSpecialFeature: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with special features.',
            }),
          ),
          hasTrailer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with trailers.',
            }),
          ),
          adjacentTo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Return items that are siblings of a supplied item.',
            }),
          ),
          parentIndexNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional filter by parent index number.',
            }),
          ),
          hasParentalRating: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have or do not have a parental rating.',
            }),
          ),
          isHd: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are HD or not.',
            }),
          ),
          is4K: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are 4K or not.',
            }),
          ),
          locationTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LocationTypeSchema)).annotate({
              description:
                'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
            }),
          ),
          excludeLocationTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LocationTypeSchema)).annotate({
              description:
                'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
            }),
          ),
          isMissing: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are missing episodes or not.',
            }),
          ),
          isUnaired: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are unaired episodes or not.',
            }),
          ),
          minCommunityRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional filter by minimum community rating.',
            }),
          ),
          minCriticRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional filter by minimum critic rating.',
            }),
          ),
          minPremiereDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum premiere date. Format = ISO.' }),
          ),
          minDateLastSaved: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum last saved date. Format = ISO.' }),
          ),
          minDateLastSavedForUser: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Optional. The minimum last saved date for the current user. Format = ISO.',
            }),
          ),
          maxPremiereDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The maximum premiere date. Format = ISO.' }),
          ),
          hasOverview: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have an overview or not.',
            }),
          ),
          hasImdbId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have an imdb id or not.',
            }),
          ),
          hasTmdbId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have a tmdb id or not.',
            }),
          ),
          hasTvdbId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have a tvdb id or not.',
            }),
          ),
          excludeItemIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          recursive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter based on a search term.',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Sort Order - Ascending,Descending.',
            }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            }),
          ),
          excludeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description:
                'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are marked as favorite, or not.',
            }),
          ),
          mediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
            }),
          ),
          imageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description:
                'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
            }),
          ),
          isPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are played, or not.',
            }),
          ),
          genres: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            }),
          ),
          officialRatings: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            }),
          ),
          years: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional, include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional, the max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          person: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person.',
            }),
          ),
          personIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            }),
          ),
          personTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            }),
          ),
          studios: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
            }),
          ),
          excludeArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
            }),
          ),
          artistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            }),
          ),
          albumArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            }),
          ),
          contributingArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            }),
          ),
          albums: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
            }),
          ),
          albumIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            }),
          ),
          videoTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoTypeSchema)).annotate({
              description:
                'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
            }),
          ),
          minOfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
            }),
          ),
          isLocked: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are locked.',
            }),
          ),
          isPlaceHolder: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are placeholders.',
            }),
          ),
          hasOfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have official ratings.',
            }),
          ),
          collapseBoxSetItems: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to hide items behind their boxsets.',
            }),
          ),
          minWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the minimum width of the item.',
            }),
          ),
          minHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the minimum height of the item.',
            }),
          ),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the maximum width of the item.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the maximum height of the item.',
            }),
          ),
          is3D: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are 3D, or not.',
            }),
          ),
          seriesStatus: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesStatusSchema)).annotate({
              description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
            }),
          ),
          nameStartsWithOrGreater: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is sorted equally or greater than a given input string.',
            }),
          ),
          nameStartsWith: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is sorted equally than a given input string.',
            }),
          ),
          nameLessThan: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is equally or lesser than a given input string.',
            }),
          ),
          studioIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            }),
          ),
          genreIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional. Enable the total record count.' }),
          enableImages: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ description: 'Optional, include image information in output.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'The item ids.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: "Optional. Get counts from a specific user's library.",
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Get counts of favorite items.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemCountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. User id.',
            }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Parent id.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          mediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryFiltersLegacySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. User id.',
            }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          isAiring: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Is item airing.' }),
          ),
          isMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Is item movie.' }),
          ),
          isSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Is item sports.' }),
          ),
          isKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Is item kids.' }),
          ),
          isNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Is item news.' }),
          ),
          isSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Is item series.' }),
          ),
          recursive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Search recursive.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryFiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchApplyItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          replaceAllImages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Optional. Whether or not to replace all images. Default: True.',
          }),
          AlbumArtist: Schema.optionalKey(RemoteSearchResultSchema),
          Artists: Schema.optionalKey(Schema.NullOr(Schema.Array(RemoteSearchResultSchema))),
          ImageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          IndexNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          IndexNumberEnd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          Name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
          ),
          Overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ParentIndexNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          PremiereDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          ProductionYear: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the year.',
            }),
          ),
          ProviderIds: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Gets or sets the provider ids.',
            }),
          ),
          SearchProviderName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBook: t.procedure
    .input(Schema.toStandardSchemaV1(BookInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBoxSet: t.procedure
    .input(Schema.toStandardSchemaV1(BoxSetInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsRemoteSearchImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.annotate({ description: 'The image url.' }),
          providerName: Schema.String.annotate({ description: 'The provider name.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMovie: t.procedure
    .input(Schema.toStandardSchemaV1(MovieInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicAlbum: t.procedure
    .input(Schema.toStandardSchemaV1(AlbumInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicArtist: t.procedure
    .input(Schema.toStandardSchemaV1(ArtistInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicVideo: t.procedure
    .input(Schema.toStandardSchemaV1(MusicVideoInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchPerson: t.procedure
    .input(Schema.toStandardSchemaV1(PersonLookupInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchSeries: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchTrailer: t.procedure
    .input(Schema.toStandardSchemaV1(TrailerInfoRemoteSearchQuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSearchResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          AirDays: Schema.optionalKey(
            Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
              description: 'Gets or sets the air days.',
            }),
          ),
          AirTime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the air time.' }),
          ),
          AirsAfterSeasonNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          AirsBeforeEpisodeNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          AirsBeforeSeasonNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          Album: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the album.' }),
          ),
          AlbumArtist: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the album artist.',
            }),
          ),
          AlbumArtists: Schema.optionalKey(
            Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
              description: 'Gets or sets the album artists.',
            }),
          ),
          AlbumCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the album count.',
            }),
          ),
          AlbumId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the album id.',
            }),
          ),
          AlbumPrimaryImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the album image tag.',
            }),
          ),
          Altitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          Aperture: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          ArtistCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          ArtistItems: Schema.optionalKey(
            Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
              description: 'Gets or sets the artist items.',
            }),
          ),
          Artists: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the artists.',
            }),
          ),
          AspectRatio: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the aspect ratio.',
            }),
          ),
          Audio: Schema.optionalKey(ProgramAudioSchema),
          BackdropImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the backdrop image tags.',
            }),
          ),
          CameraMake: Schema.optionalKey(Schema.NullOr(Schema.String)),
          CameraModel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          CanDelete: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          CanDownload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          ChannelId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the channel identifier.',
            }),
          ),
          ChannelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ChannelNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ChannelPrimaryImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the channel primary image tag.',
            }),
          ),
          ChannelType: Schema.optionalKey(ChannelTypeSchema),
          Chapters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ChapterInfoSchema)).annotate({
              description: 'Gets or sets the chapters.',
            }),
          ),
          ChildCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the child count.',
            }),
          ),
          CollectionType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the type of the collection.',
            }),
          ),
          CommunityRating: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({ description: 'Gets or sets the community rating.' }),
          ),
          CompletionPercentage: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Gets or sets the completion percentage.',
            }),
          ),
          Container: Schema.optionalKey(Schema.NullOr(Schema.String)),
          CriticRating: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({ description: 'Gets or sets the critic rating.' }),
          ),
          CumulativeRunTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'Gets or sets the cumulative run time ticks.' }),
          ),
          CurrentProgram: Schema.optionalKey(BaseItemDtoSchema),
          CustomRating: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the custom rating.',
            }),
          ),
          DateCreated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Gets or sets the date created.' }),
          ),
          DateLastMediaAdded: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          DisplayOrder: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the display order.',
            }),
          ),
          DisplayPreferencesId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the display preferences id.',
            }),
          ),
          EnableMediaSourceDisplay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          EndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Gets or sets the end date.' }),
          ),
          EpisodeCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the episode count.',
            }),
          ),
          EpisodeTitle: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the episode title.',
            }),
          ),
          Etag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the etag.' }),
          ),
          ExposureTime: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          ExternalUrls: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ExternalUrlSchema)).annotate({
              description: 'Gets or sets the external urls.',
            }),
          ),
          ExtraType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          FocalLength: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          ForcedSortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          GenreItems: Schema.optionalKey(Schema.NullOr(Schema.Array(NameGuidPairSchema))),
          Genres: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the genres.',
            }),
          ),
          HasSubtitles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the id.' }),
          ),
          ImageBlurHashes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                Art: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Backdrop: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Banner: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Box: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                BoxRear: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Chapter: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Disc: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Logo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Menu: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Primary: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Profile: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Screenshot: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                Thumb: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              }),
            ).annotate({
              description:
                'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
            }),
          ),
          ImageOrientation: Schema.optionalKey(ImageOrientationSchema),
          ImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Gets or sets the image tags.',
            }),
          ),
          IndexNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the index number.',
            }),
          ),
          IndexNumberEnd: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the index number end.',
            }),
          ),
          IsFolder: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is folder.',
            }),
          ),
          IsHD: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is HD.',
            }),
          ),
          IsKids: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is kids.',
            }),
          ),
          IsLive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is live.',
            }),
          ),
          IsMovie: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is movie.',
            }),
          ),
          IsNews: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is news.',
            }),
          ),
          IsPlaceHolder: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is place holder.',
            }),
          ),
          IsPremiere: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is premiere.',
            }),
          ),
          IsRepeat: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is repeat.',
            }),
          ),
          IsSeries: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is series.',
            }),
          ),
          IsSports: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether this instance is sports.',
            }),
          ),
          IsoSpeedRating: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          IsoType: Schema.optionalKey(IsoTypeSchema),
          Latitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          LocalTrailerCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the local trailer count.',
            }),
          ),
          LocationType: Schema.optionalKey(LocationTypeSchema),
          LockData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether [enable internet providers].',
            }),
          ),
          LockedFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(MetadataFieldSchema)).annotate({
              description: 'Gets or sets the locked fields.',
            }),
          ),
          Longitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          MediaSourceCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          MediaSources: Schema.optionalKey(
            Schema.NullOr(Schema.Array(MediaSourceInfoSchema)).annotate({
              description: 'Gets or sets the media versions.',
            }),
          ),
          MediaStreams: Schema.optionalKey(
            Schema.NullOr(Schema.Array(MediaStreamSchema)).annotate({
              description: 'Gets or sets the media streams.',
            }),
          ),
          MediaType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the type of the media.',
            }),
          ),
          MovieCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the movie count.',
            }),
          ),
          MusicVideoCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the music video count.',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
          ),
          Number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the number.' }),
          ),
          OfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the official rating.',
            }),
          ),
          OriginalTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the overview.' }),
          ),
          ParentArtImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent art image tag.',
            }),
          ),
          ParentArtItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the item does not have a art, this will hold the Id of the Parent that has one.',
            }),
          ),
          ParentBackdropImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the parent backdrop image tags.',
            }),
          ),
          ParentBackdropItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
            }),
          ),
          ParentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the parent id.',
            }),
          ),
          ParentIndexNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the parent index number.',
            }),
          ),
          ParentLogoImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent logo image tag.',
            }),
          ),
          ParentLogoItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If the item does not have a logo, this will hold the Id of the Parent that has one.',
            }),
          ),
          ParentPrimaryImageItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent primary image item identifier.',
            }),
          ),
          ParentPrimaryImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent primary image tag.',
            }),
          ),
          ParentThumbImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent thumb image tag.',
            }),
          ),
          ParentThumbItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the parent thumb item id.',
            }),
          ),
          PartCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the part count.',
            }),
          ),
          Path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path.' }),
          ),
          People: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BaseItemPersonSchema)).annotate({
              description: 'Gets or sets the people.',
            }),
          ),
          PlayAccess: Schema.optionalKey(PlayAccessSchema),
          PlaylistItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the playlist item identifier.',
            }),
          ),
          PreferredMetadataCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
          PreferredMetadataLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          PremiereDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Gets or sets the premiere date.' }),
          ),
          PrimaryImageAspectRatio: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Gets or sets the primary image aspect ratio, after image enhancements.',
            }),
          ),
          ProductionLocations: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          ProductionYear: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the production year.',
            }),
          ),
          ProgramCount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          ProgramId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the program identifier.',
            }),
          ),
          ProviderIds: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Gets or sets the provider ids.',
            }),
          ),
          RecursiveItemCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the recursive item count.',
            }),
          ),
          RemoteTrailers: Schema.optionalKey(
            Schema.NullOr(Schema.Array(MediaUrlSchema)).annotate({
              description: 'Gets or sets the trailer urls.',
            }),
          ),
          RunTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'Gets or sets the run time ticks.' }),
          ),
          ScreenshotImageTags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the screenshot image tags.',
            }),
          ),
          SeasonId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the season identifier.',
            }),
          ),
          SeasonName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the name of the season.',
            }),
          ),
          SeriesCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the series count.',
            }),
          ),
          SeriesId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the series id.',
            }),
          ),
          SeriesName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the name of the series.',
            }),
          ),
          SeriesPrimaryImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the series primary image tag.',
            }),
          ),
          SeriesStudio: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the series studio.',
            }),
          ),
          SeriesThumbImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the series thumb image tag.',
            }),
          ),
          SeriesTimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the series timer identifier.',
            }),
          ),
          ServerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the server identifier.',
            }),
          ),
          ShutterSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          Software: Schema.optionalKey(Schema.NullOr(Schema.String)),
          SongCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the song count.',
            }),
          ),
          SortName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the name of the sort.',
            }),
          ),
          SourceType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the type of the source.',
            }),
          ),
          SpecialFeatureCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the special feature count.',
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'The start date of the recording, in UTC.' }),
          ),
          Status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the status.' }),
          ),
          Studios: Schema.optionalKey(
            Schema.NullOr(Schema.Array(NameGuidPairSchema)).annotate({
              description: 'Gets or sets the studios.',
            }),
          ),
          SupportsSync: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether [supports synchronize].',
            }),
          ),
          Taglines: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the taglines.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the tags.',
            }),
          ),
          TimerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the timer identifier.',
            }),
          ),
          TrailerCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the trailer count.',
            }),
          ),
          Type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the type.' }),
          ),
          UserData: Schema.optionalKey(UserItemDataDtoSchema),
          Video3DFormat: Schema.optionalKey(Video3DFormatSchema),
          VideoType: Schema.optionalKey(VideoTypeSchema),
          Width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdAncestors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdContentType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          contentType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The content type of the item.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdCriticReviews: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdExternalIdInfos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalIdInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Image index.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The image index.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Image index.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: '(Unused) Image index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The image index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndexIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Old image index.',
          }),
          newIndex: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'New image index.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
            imageType: ImageTypeSchema,
            maxWidth: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The maximum image width to return.',
            }),
            maxHeight: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The maximum image height to return.',
            }),
            width: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: 'The fixed image width to return.',
              }),
            ),
            height: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: 'The fixed image height to return.',
              }),
            ),
            quality: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
            ),
            tag: Schema.String.annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
            cropWhitespace: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
            ),
            format: ImageFormatSchema,
            addPlayedIndicator: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Optional. Add a played indicator.',
              }),
            ),
            percentPlayed: Schema.Number.annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
            unplayedCount: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
            blur: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: 'Optional. Blur image.',
              }),
            ),
            backgroundColor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional. Apply a background color for transparent images.',
              }),
            ),
            foregroundLayer: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional. Apply a foreground layer on top of the image.',
              }),
            ),
            imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Image index.',
            }),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
            imageType: ImageTypeSchema,
            maxWidth: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The maximum image width to return.',
            }),
            maxHeight: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The maximum image height to return.',
            }),
            width: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: 'The fixed image width to return.',
              }),
            ),
            height: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: 'The fixed image height to return.',
              }),
            ),
            quality: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
            ),
            tag: Schema.String.annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
            cropWhitespace: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
            ),
            format: ImageFormatSchema,
            addPlayedIndicator: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Optional. Add a played indicator.',
              }),
            ),
            percentPlayed: Schema.Number.annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
            unplayedCount: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
            blur: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description: 'Optional. Blur image.',
              }),
            ),
            backgroundColor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional. Apply a background color for transparent images.',
              }),
            ),
            foregroundLayer: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional. Apply a foreground layer on top of the image.',
              }),
            ),
            imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Image index.',
            }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getItemsItemIdMetadataEditor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataEditorInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdPlaybackInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaybackInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdPlaybackInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The user id.',
            }),
          ),
          maxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum streaming bitrate.',
            }),
          ),
          startTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'The start time in ticks.' }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The audio stream index.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The subtitle stream index.',
            }),
          ),
          maxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum number of audio channels.',
            }),
          ),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The media source id.' }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The livestream id.' }),
          ),
          autoOpenLiveStream: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to auto open the livestream.',
            }),
          ),
          enableDirectPlay: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to enable direct play. Default: true.',
            }),
          ),
          enableDirectStream: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to enable direct stream. Default: true.',
            }),
          ),
          enableTranscoding: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to enable transcoding. Default: true.',
            }),
          ),
          allowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to allow to copy the video stream. Default: true.',
            }),
          ),
          allowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to allow to copy the audio stream. Default: true.',
            }),
          ),
          AllowAudioStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to allow audio stream copy.',
            }),
          ),
          AllowVideoStreamCopy: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to enable video stream copy.',
            }),
          ),
          AudioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the audio stream index.',
            }),
          ),
          AutoOpenLiveStream: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to auto open the live stream.',
            }),
          ),
          DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
          EnableDirectPlay: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to enable direct play.',
            }),
          ),
          EnableDirectStream: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to enable direct stream.',
            }),
          ),
          EnableTranscoding: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether to enable transcoding.',
            }),
          ),
          LiveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the live stream id.',
            }),
          ),
          MaxAudioChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the max audio channels.',
            }),
          ),
          MaxStreamingBitrate: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the max streaming bitrate.',
            }),
          ),
          MediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the media source id.',
            }),
          ),
          StartTimeTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'Gets or sets the start time in ticks.' }),
          ),
          SubtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the subtitle stream index.',
            }),
          ),
          UserId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the playback userId.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaybackInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          metadataRefreshMode: Schema.optionalKey(MetadataRefreshModeSchema),
          imageRefreshMode: Schema.optionalKey(MetadataRefreshModeSchema),
          replaceAllMetadata: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
          }),
          replaceAllImages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item Id.' }),
          type: Schema.optionalKey(ImageTypeSchema),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          providerName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. The image provider to use.',
            }),
          ),
          includeAllLanguages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Optional. Include all languages.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteImageResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteImagesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item Id.' }),
          type: ImageTypeSchema,
          imageUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The image url.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImagesProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item Id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageProviderInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteSearchSubtitlesLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          language: Schema.String.annotate({ description: 'The language of the subtitles.' }),
          isPerfectMatch: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Only show subtitles which are a perfect match.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RemoteSubtitleInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          subtitleId: Schema.String.annotate({ description: 'The subtitle id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          excludeArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'Exclude artist ids.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          inheritFromParent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllThemeMediaResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeSongs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          inheritFromParent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeMediaResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          inheritFromParent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Optional. Determines whether or not parent items should be searched for theme media.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeMediaResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
