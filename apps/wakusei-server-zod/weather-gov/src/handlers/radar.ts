import { os } from '@orpc/server'
import * as z from 'zod'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const getRadarServers = os
  .route({
    method: 'GET',
    path: '/radar/servers',
    description: 'Returns a list of radar servers',
    successDescription: 'success',
  })
  .input(z.object({ reportingHost: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarServersId = os
  .route({
    method: 'GET',
    path: '/radar/servers/{id}',
    description: 'Returns metadata about a given radar server',
    successDescription: 'success',
  })
  .input(z.object({ id: z.string(), reportingHost: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarSpgds = os
  .route({
    method: 'GET',
    path: '/radar/spgds',
    description: 'Returns a list of radar spgds',
    successDescription: 'success',
  })
  .input(z.object({ published: ISO8601IntervalSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarStations = os
  .route({
    method: 'GET',
    path: '/radar/stations',
    description: 'Returns a list of radar stations',
    successDescription: 'success',
  })
  .input(
    z.object({
      stationType: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9-]+$/)),
          ),
        )
        .exactOptional(),
      reportingHost: z.string().exactOptional(),
      host: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarStationsStationId = os
  .route({
    method: 'GET',
    path: '/radar/stations/{stationId}',
    description: 'Returns metadata about a given radar station',
    successDescription: 'success',
  })
  .input(
    z.object({
      stationId: z.string(),
      reportingHost: z.string().exactOptional(),
      host: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarStationsStationIdAlarms = os
  .route({
    method: 'GET',
    path: '/radar/stations/{stationId}/alarms',
    description: 'Returns metadata about a given radar station alarms',
    successDescription: 'success',
  })
  .input(z.object({ stationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarQueuesHost = os
  .route({
    method: 'GET',
    path: '/radar/queues/{host}',
    description: 'Returns metadata about a given radar queue',
    successDescription: 'success',
  })
  .input(
    z.object({
      host: z.enum(['rds', 'tds']),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
        .exactOptional(),
      arrived: ISO8601IntervalSchema.exactOptional(),
      created: ISO8601IntervalSchema.exactOptional(),
      published: ISO8601IntervalSchema.exactOptional(),
      station: z.string().exactOptional(),
      type: z.string().exactOptional(),
      feed: z.string().exactOptional(),
      resolution: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarProfilersStationId = os
  .route({
    method: 'GET',
    path: '/radar/profilers/{stationId}',
    description: 'Returns metadata about a given radar wind profiler',
    successDescription: 'success',
  })
  .input(
    z.object({
      stationId: z.string(),
      time: ISO8601IntervalSchema.exactOptional(),
      interval: ISO8601DurationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
