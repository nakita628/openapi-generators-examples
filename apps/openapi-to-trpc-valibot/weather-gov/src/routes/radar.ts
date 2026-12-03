import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

const t = initTRPC.create()

export const radarRouter = t.router({
  getRadarServers: t.procedure
    .input(v.partial(v.object({ reportingHost: v.string() })))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarServersId: t.procedure
    .input(v.object({ id: v.string(), reportingHost: v.optional(v.string()) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarSpgds: t.procedure
    .input(v.partial(v.object({ published: ISO8601IntervalSchema })))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStations: t.procedure
    .input(
      v.partial(
        v.object({
          stationType: v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/))),
          reportingHost: v.string(),
          host: v.string(),
        }),
      ),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationId: t.procedure
    .input(
      v.object({
        stationId: v.string(),
        reportingHost: v.optional(v.string()),
        host: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationIdAlarms: t.procedure
    .input(v.object({ stationId: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarQueuesHost: t.procedure
    .input(
      v.object({
        host: v.picklist(['rds', 'tds']),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000))),
        arrived: v.optional(ISO8601IntervalSchema),
        created: v.optional(ISO8601IntervalSchema),
        published: v.optional(ISO8601IntervalSchema),
        station: v.optional(v.string()),
        type: v.optional(v.string()),
        feed: v.optional(v.string()),
        resolution: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarProfilersStationId: t.procedure
    .input(
      v.object({
        stationId: v.string(),
        time: v.optional(ISO8601IntervalSchema),
        interval: v.optional(ISO8601DurationSchema),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
