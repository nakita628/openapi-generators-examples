import { os } from '@orpc/server'
import { type } from 'arktype'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

export const getRadarServers = os
  .route({
    method: 'GET',
    path: '/radar/servers',
    description: 'Returns a list of radar servers',
    successDescription: 'success',
  })
  .input(type({ 'reportingHost?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarServersId = os
  .route({
    method: 'GET',
    path: '/radar/servers/{id}',
    description: 'Returns metadata about a given radar server',
    successDescription: 'success',
  })
  .input(type({ id: type('string'), 'reportingHost?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarSpgds = os
  .route({
    method: 'GET',
    path: '/radar/spgds',
    description: 'Returns a list of radar spgds',
    successDescription: 'success',
  })
  .input(type({ 'published?': ISO8601IntervalSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarStations = os
  .route({
    method: 'GET',
    path: '/radar/stations',
    description: 'Returns a list of radar stations',
    successDescription: 'success',
  })
  .input(
    type({
      'stationType?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9-]+$/)).array(),
        ),
      ),
      'reportingHost?': type('string'),
      'host?': type('string'),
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
    type({ stationId: type('string'), 'reportingHost?': type('string'), 'host?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarStationsStationIdAlarms = os
  .route({
    method: 'GET',
    path: '/radar/stations/{stationId}/alarms',
    description: 'Returns metadata about a given radar station alarms',
    successDescription: 'success',
  })
  .input(type({ stationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRadarQueuesHost = os
  .route({
    method: 'GET',
    path: '/radar/queues/{host}',
    description: 'Returns metadata about a given radar queue',
    successDescription: 'success',
  })
  .input(
    type({
      host: type("'rds' | 'tds'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      'arrived?': ISO8601IntervalSchema,
      'created?': ISO8601IntervalSchema,
      'published?': ISO8601IntervalSchema,
      'station?': type('string'),
      'type?': type('string'),
      'feed?': type('string'),
      'resolution?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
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
    type({
      stationId: type('string'),
      'time?': ISO8601IntervalSchema,
      'interval?': ISO8601DurationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
