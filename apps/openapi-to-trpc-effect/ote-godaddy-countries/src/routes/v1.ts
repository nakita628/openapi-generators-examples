import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ArrayOfCountrySchema, ArrayOfCountrySummarySchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Countries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketId: Schema.String,
          regionTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          regionName: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['key', 'label']).pipe(
            Schema.withDecodingDefault(Effect.succeed('key')),
          ),
          order: Schema.Literals(['ascending', 'descending']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ascending')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArrayOfCountrySummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountriesCountryKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryKey: Schema.String,
          marketId: Schema.String,
          sort: Schema.Literals(['key', 'label']).pipe(
            Schema.withDecodingDefault(Effect.succeed('key')),
          ),
          order: Schema.Literals(['ascending', 'descending']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ascending')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArrayOfCountrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
