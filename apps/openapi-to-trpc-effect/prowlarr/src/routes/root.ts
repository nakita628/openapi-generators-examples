import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  getIdApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          t: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          cat: Schema.optionalKey(Schema.String),
          imdbid: Schema.optionalKey(Schema.String),
          tmdbid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          extended: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minsize: Schema.optionalKey(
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
          ),
          maxsize: Schema.optionalKey(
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
          ),
          rid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvmazeid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          traktid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tvdbid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          doubanid: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          season: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ep: Schema.optionalKey(Schema.String),
          album: Schema.optionalKey(Schema.String),
          artist: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          track: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          genre: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          configured: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          server: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          link: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!api\/).*/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
