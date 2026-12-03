import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        mode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New mode' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1UsePersonal: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Location: t.procedure
    .input(
      z.object({
        address: z
          .string()
          .nullable()
          .meta({ description: 'Any approximative or exact address' })
          .exactOptional(),
        lat: z
          .number()
          .nullable()
          .meta({ description: 'Latitude in decimal degree format' })
          .exactOptional(),
        lon: z
          .number()
          .nullable()
          .meta({ description: 'Longitude in decimal degree format' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Forecast: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.xor([z.array(ForecastSchema), z.object({ error: z.string() })]),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWeatherStatusApiV1Favorites: t.procedure
    .input(z.object({ favorites: z.array(z.string()).meta({ description: 'Favorite addresses' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SuccessSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
