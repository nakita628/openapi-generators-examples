import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        mode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New mode'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1UsePersonal: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .input(
      v.partial(
        v.object({
          address: v.pipe(
            v.nullable(v.string()),
            v.description('Any approximative or exact address'),
          ),
          lat: v.pipe(v.nullable(v.number()), v.description('Latitude in decimal degree format')),
          lon: v.pipe(v.nullable(v.number()), v.description('Longitude in decimal degree format')),
        }),
      ),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Forecast: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.union([v.array(ForecastSchema), v.object({ error: v.string() })]),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .input(
      v.object({ favorites: v.pipe(v.array(v.string()), v.description('Favorite addresses')) }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
