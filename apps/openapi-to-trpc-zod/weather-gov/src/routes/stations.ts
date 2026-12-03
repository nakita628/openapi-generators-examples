import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AreaCodeSchema,
  DateSchema,
  ObservationCollectionGeoJsonSchema,
  ObservationGeoJsonSchema,
  ObservationStationCollectionGeoJsonSchema,
  ObservationStationGeoJsonSchema,
  TimeSchema,
} from '../components'

const t = initTRPC.create()

export const stationsRouter = t.router({
  getStationsStationIdObservations: t.procedure
    .input(
      z.object({
        stationId: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(500).exactOptional(),
      }),
    )
    .output(ObservationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdObservationsLatest: t.procedure
    .input(z.object({ stationId: z.string(), require_qc: z.boolean().exactOptional() }))
    .output(ObservationGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdObservationsTime: t.procedure
    .input(z.object({ stationId: z.string(), time: z.iso.datetime({ offset: true }) }))
    .output(ObservationGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdTafs: t.procedure
    .input(z.object({ stationId: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationIdTafsDateTime: t.procedure
    .input(z.object({ stationId: z.string(), date: DateSchema, time: TimeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStations: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        state: z.array(AreaCodeSchema).exactOptional(),
        limit: z.int().min(1).max(500).default(500).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(ObservationStationCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStationsStationId: t.procedure
    .input(z.object({ stationId: z.string() }))
    .output(ObservationStationGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
