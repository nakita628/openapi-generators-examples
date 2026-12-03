import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ForecastSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  OCSMetaSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsWeatherStatusApiV1Mode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Union([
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
            .annotate({ description: 'New mode' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: SuccessSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1UsePersonal: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: LocationWithModeSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Any approximative or exact address',
            }),
          ),
          lat: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Latitude in decimal degree format',
            }),
          ),
          lon: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Longitude in decimal degree format',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Forecast: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Union([
              Schema.Array(ForecastSchema),
              Schema.Struct({ error: Schema.String }),
            ]),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(Schema.String) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          favorites: Schema.Array(Schema.String).annotate({ description: 'Favorite addresses' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: SuccessSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
