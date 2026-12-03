import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
} from '../components'

const t = initTRPC.create()

export const ShowsRouter = t.router({
  getShowsItemIdSimilar: t.procedure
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
  getShowsSeriesIdEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          season: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seasonId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          isMissing: Schema.optionalKey(Schema.Boolean),
          adjacentTo: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImages: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          sortBy: Schema.optionalKey(ItemSortBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdSeasons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          isSpecialSeason: Schema.optionalKey(Schema.Boolean),
          isMissing: Schema.optionalKey(Schema.Boolean),
          adjacentTo: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          enableImages: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          enableUserData: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsNextUp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          seriesId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          enableImages: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          nextUpDateCutoff: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          enableResumable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          enableRewatching: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          enableImages: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          enableUserData: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
