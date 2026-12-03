import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { ForecastTypeSettingPublicResponseSchema } from '../components'

const t = initTRPC.create()

export const forecastSettingsRouter = t.router({
  getForecastSettings202609ForecastTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastSettings202609ForecastTypesForecastTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forecastTypeId: Schema.Union([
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
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
