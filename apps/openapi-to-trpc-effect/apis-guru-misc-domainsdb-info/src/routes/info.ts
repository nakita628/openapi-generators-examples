import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoApi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(APIKeyInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ZoneStatsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoStatZone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone: Schema.String,
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ZoneStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoTld: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ZoneInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoTldZone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone: Schema.String,
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ZoneInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
