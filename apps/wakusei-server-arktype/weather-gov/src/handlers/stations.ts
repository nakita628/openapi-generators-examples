import { os } from '@orpc/server'
import { type } from 'arktype'
import { AreaCodeSchema, DateSchema, TimeSchema } from '../components'

export const getStationsStationIdObservations = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/observations',
    description: 'Returns a list of observations for a given station',
    successDescription: 'A collection of observation records.',
  })
  .input(
    type({
      stationId: type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdObservationsLatest = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/observations/latest',
    description: 'Returns the latest observation for a station',
    successDescription: 'An observation record.',
  })
  .input(
    type({
      stationId: type('string'),
      'require_qc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdObservationsTime = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/observations/{time}',
    description: 'Returns a single observation.',
    successDescription: 'An observation record.',
  })
  .input(
    type({
      stationId: type('string'),
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdTafs = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/tafs',
    description: 'Returns Terminal Aerodrome Forecasts for the specified airport station.',
    successDescription: 'success',
  })
  .input(type({ stationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdTafsDateTime = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/tafs/{date}/{time}',
    description: 'Returns a single Terminal Aerodrome Forecast.',
    successDescription: 'success',
  })
  .input(type({ stationId: type('string'), date: DateSchema, time: TimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStations = os
  .route({
    method: 'GET',
    path: '/stations',
    description: 'Returns a list of observation stations.',
    successDescription: 'A collection of observation stations.',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'state?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AreaCodeSchema).array(),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'cursor?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationId = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}',
    description: 'Returns metadata about a given observation station',
    successDescription: 'success',
  })
  .input(type({ stationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
