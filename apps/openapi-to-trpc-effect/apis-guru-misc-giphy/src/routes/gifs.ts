import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GifSchema, MetaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const gifsRouter = t.router({
  getGifs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GifSchema)),
          meta: Schema.optionalKey(MetaSchema),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(GifSchema),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          rating: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GifSchema)),
          meta: Schema.optionalKey(MetaSchema),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsTranslate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ s: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(GifSchema),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsTrending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          rating: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GifSchema)),
          meta: Schema.optionalKey(MetaSchema),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifsGifId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ gifId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(GifSchema),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
