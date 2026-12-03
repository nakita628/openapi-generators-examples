import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  SeriesStatusSchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const TrailersRouter = t.router({
  getTrailers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The user id.',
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
  getTrailersItemIdSimilar: t.procedure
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
})
