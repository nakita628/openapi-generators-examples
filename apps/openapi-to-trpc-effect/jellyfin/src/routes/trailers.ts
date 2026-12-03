import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  LocationTypeSchema,
  MediaTypeSchema,
  SeriesStatusSchema,
  SortOrderSchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const TrailersRouter = t.router({
  getTrailersItemIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          excludeArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrailers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          maxOfficialRating: Schema.optionalKey(Schema.String),
          hasThemeSong: Schema.optionalKey(Schema.Boolean),
          hasThemeVideo: Schema.optionalKey(Schema.Boolean),
          hasSubtitles: Schema.optionalKey(Schema.Boolean),
          hasSpecialFeature: Schema.optionalKey(Schema.Boolean),
          hasTrailer: Schema.optionalKey(Schema.Boolean),
          adjacentTo: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentIndexNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          hasParentalRating: Schema.optionalKey(Schema.Boolean),
          isHd: Schema.optionalKey(Schema.Boolean),
          is4K: Schema.optionalKey(Schema.Boolean),
          locationTypes: Schema.optionalKey(Schema.Array(LocationTypeSchema)),
          excludeLocationTypes: Schema.optionalKey(Schema.Array(LocationTypeSchema)),
          isMissing: Schema.optionalKey(Schema.Boolean),
          isUnaired: Schema.optionalKey(Schema.Boolean),
          minCommunityRating: Schema.optionalKey(Schema.Number),
          minCriticRating: Schema.optionalKey(Schema.Number),
          minPremiereDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minDateLastSaved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minDateLastSavedForUser: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxPremiereDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          hasOverview: Schema.optionalKey(Schema.Boolean),
          hasImdbId: Schema.optionalKey(Schema.Boolean),
          hasTmdbId: Schema.optionalKey(Schema.Boolean),
          hasTvdbId: Schema.optionalKey(Schema.Boolean),
          isMovie: Schema.optionalKey(Schema.Boolean),
          isSeries: Schema.optionalKey(Schema.Boolean),
          isNews: Schema.optionalKey(Schema.Boolean),
          isKids: Schema.optionalKey(Schema.Boolean),
          isSports: Schema.optionalKey(Schema.Boolean),
          excludeItemIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          recursive: Schema.optionalKey(Schema.Boolean),
          searchTerm: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          excludeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          mediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          imageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          isPlayed: Schema.optionalKey(Schema.Boolean),
          genres: Schema.optionalKey(Schema.Array(Schema.String)),
          officialRatings: Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          years: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          person: Schema.optionalKey(Schema.String),
          personIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          personTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          studios: Schema.optionalKey(Schema.Array(Schema.String)),
          artists: Schema.optionalKey(Schema.Array(Schema.String)),
          excludeArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          artistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          albumArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          contributingArtistIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          albums: Schema.optionalKey(Schema.Array(Schema.String)),
          albumIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          videoTypes: Schema.optionalKey(Schema.Array(VideoTypeSchema)),
          minOfficialRating: Schema.optionalKey(Schema.String),
          isLocked: Schema.optionalKey(Schema.Boolean),
          isPlaceHolder: Schema.optionalKey(Schema.Boolean),
          hasOfficialRating: Schema.optionalKey(Schema.Boolean),
          collapseBoxSetItems: Schema.optionalKey(Schema.Boolean),
          minWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          is3D: Schema.optionalKey(Schema.Boolean),
          seriesStatus: Schema.optionalKey(Schema.Array(SeriesStatusSchema)),
          nameStartsWithOrGreater: Schema.optionalKey(Schema.String),
          nameStartsWith: Schema.optionalKey(Schema.String),
          nameLessThan: Schema.optionalKey(Schema.String),
          studioIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          genreIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          audioLanguages: Schema.optionalKey(Schema.Array(Schema.String)),
          subtitleLanguages: Schema.optionalKey(Schema.Array(Schema.String)),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          enableImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
