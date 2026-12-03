import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AreaCodeSchema,
  NWSZoneIDSchema,
  NWSZoneTypeSchema,
  ObservationCollectionGeoJsonSchema,
  ObservationStationCollectionGeoJsonSchema,
  PointStringSchema,
  RegionCodeSchema,
  ZoneCollectionGeoJsonSchema,
  ZoneForecastGeoJsonSchema,
  ZoneGeoJsonSchema,
} from '../components'

const t = initTRPC.create()

export const zonesRouter = t.router({
  getZones: t.procedure
    .input(
      z.object({
        id: z.array(NWSZoneIDSchema).exactOptional(),
        area: z.array(AreaCodeSchema).exactOptional(),
        region: z.array(RegionCodeSchema).exactOptional(),
        type: z.array(NWSZoneTypeSchema).exactOptional(),
        point: PointStringSchema.exactOptional(),
        include_geometry: z.boolean().exactOptional(),
        limit: z.int().min(1).exactOptional(),
        effective: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ZoneCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZonesType: t.procedure
    .input(
      z.object({
        type: z.array(NWSZoneTypeSchema),
        id: z.array(NWSZoneIDSchema).exactOptional(),
        area: z.array(AreaCodeSchema).exactOptional(),
        region: z.array(RegionCodeSchema).exactOptional(),
        point: PointStringSchema.exactOptional(),
        include_geometry: z.boolean().exactOptional(),
        limit: z.int().min(1).exactOptional(),
        effective: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ZoneCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZonesTypeZoneId: t.procedure
    .input(
      z.object({
        type: NWSZoneTypeSchema,
        zoneId: NWSZoneIDSchema,
        effective: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ZoneGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZonesTypeZoneIdForecast: t.procedure
    .input(z.object({ type: z.string(), zoneId: NWSZoneIDSchema }))
    .output(ZoneForecastGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZonesTypeZoneIdRadio: t.procedure
    .input(z.object({ type: z.literal('county'), zoneId: NWSZoneIDSchema }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZonesForecastZoneIdObservations: t.procedure
    .input(
      z.object({
        zoneId: NWSZoneIDSchema,
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(500).exactOptional(),
      }),
    )
    .output(ObservationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZonesForecastZoneIdStations: t.procedure
    .input(
      z.object({
        zoneId: NWSZoneIDSchema,
        limit: z.int().min(1).max(500).default(500).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(ObservationStationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
