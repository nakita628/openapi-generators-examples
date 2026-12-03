import { os } from '@orpc/server'
import * as v from 'valibot'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const getRadarServers = os
  .route({
    method: 'GET',
    path: '/radar/servers',
    description: 'Returns a list of radar servers',
    successDescription: 'success',
  })
  .input(v.object({ reportingHost: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarServersId = os
  .route({
    method: 'GET',
    path: '/radar/servers/{id}',
    description: 'Returns metadata about a given radar server',
    successDescription: 'success',
  })
  .input(v.object({ id: v.string(), reportingHost: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarSpgds = os
  .route({
    method: 'GET',
    path: '/radar/spgds',
    description: 'Returns a list of radar spgds',
    successDescription: 'success',
  })
  .input(v.object({ published: v.optional(ISO8601IntervalSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarStations = os
  .route({
    method: 'GET',
    path: '/radar/stations',
    description: 'Returns a list of radar stations',
    successDescription: 'success',
  })
  .input(
    v.object({
      stationType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/))),
        ),
      ),
      reportingHost: v.optional(v.string()),
      host: v.optional(v.string()),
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
    v.object({
      stationId: v.string(),
      reportingHost: v.optional(v.string()),
      host: v.optional(v.string()),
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
  .input(v.object({ stationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarQueuesHost = os
  .route({
    method: 'GET',
    path: '/radar/queues/{host}',
    description: 'Returns metadata about a given radar queue',
    successDescription: 'success',
  })
  .input(
    v.object({
      host: v.picklist(['rds', 'tds']),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50000),
        ),
      ),
      arrived: v.optional(ISO8601IntervalSchema),
      created: v.optional(ISO8601IntervalSchema),
      published: v.optional(ISO8601IntervalSchema),
      station: v.optional(v.string()),
      type: v.optional(v.string()),
      feed: v.optional(v.string()),
      resolution: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
    v.object({
      stationId: v.string(),
      time: v.optional(ISO8601IntervalSchema),
      interval: v.optional(ISO8601DurationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
