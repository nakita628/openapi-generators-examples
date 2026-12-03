import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

const t = initTRPC.create()

export const MoviesRouter = t.router({
  getMoviesItemIdSimilar: t.procedure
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
  getMoviesRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          categoryLimit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          itemLimit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RecommendationDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
