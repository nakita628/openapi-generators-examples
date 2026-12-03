import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

const t = initTRPC.create()

export const radarRouter = t.router({
  getRadarServers: t.procedure
    .input(z.object({ reportingHost: z.string().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarServersId: t.procedure
    .input(z.object({ id: z.string(), reportingHost: z.string().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarSpgds: t.procedure
    .input(z.object({ published: ISO8601IntervalSchema.exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStations: t.procedure
    .input(
      z.object({
        stationType: z.array(z.string().regex(/^[A-Za-z0-9-]+$/)).exactOptional(),
        reportingHost: z.string().exactOptional(),
        host: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationId: t.procedure
    .input(
      z.object({
        stationId: z.string(),
        reportingHost: z.string().exactOptional(),
        host: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationIdAlarms: t.procedure
    .input(z.object({ stationId: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarQueuesHost: t.procedure
    .input(
      z.object({
        host: z.enum(['rds', 'tds']),
        limit: z.int().min(1).max(50000).exactOptional(),
        arrived: ISO8601IntervalSchema.exactOptional(),
        created: ISO8601IntervalSchema.exactOptional(),
        published: ISO8601IntervalSchema.exactOptional(),
        station: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed: z.string().exactOptional(),
        resolution: z.int().min(1).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarProfilersStationId: t.procedure
    .input(
      z.object({
        stationId: z.string(),
        time: ISO8601IntervalSchema.exactOptional(),
        interval: ISO8601DurationSchema.exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
