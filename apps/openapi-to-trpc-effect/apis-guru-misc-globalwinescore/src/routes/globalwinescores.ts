import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const globalwinescoresRouter = t.router({
  getGlobalwinescores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wine_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          vintage: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.Literals(['red', 'white', 'pink'])),
          is_primeurs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          lwin: Schema.optionalKey(Schema.String),
          lwin_11: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          ordering: Schema.Literals(['date', '-date', 'score', '-score']).pipe(
            Schema.withDecodingDefault(Effect.succeed('-date')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalwinescoresLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wine_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          vintage: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.Literals(['red', 'white', 'pink'])),
          is_primeurs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          lwin: Schema.optionalKey(Schema.String),
          lwin_11: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          ordering: Schema.Literals(['date', '-date', 'score', '-score']).pipe(
            Schema.withDecodingDefault(Effect.succeed('-date')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
