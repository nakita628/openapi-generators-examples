import { os } from '@orpc/server'
import * as z from 'zod'
import { AreaCodeSchema, DateSchema, TimeSchema } from '../components'

export const getStationsStationIdObservations = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/observations',
    description: 'Returns a list of observations for a given station',
    successDescription: 'A collection of observation records.',
  })
  .input(
    z.object({
      stationId: z.string(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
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
  .input(z.object({ stationId: z.string(), require_qc: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdObservationsTime = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/observations/{time}',
    description: 'Returns a single observation.',
    successDescription: 'An observation record.',
  })
  .input(z.object({ stationId: z.string(), time: z.iso.datetime({ offset: true }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdTafs = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/tafs',
    description: 'Returns Terminal Aerodrome Forecasts for the specified airport station.',
    successDescription: 'success',
  })
  .input(z.object({ stationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdTafsDateTime = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/tafs/{date}/{time}',
    description: 'Returns a single Terminal Aerodrome Forecast.',
    successDescription: 'success',
  })
  .input(z.object({ stationId: z.string(), date: DateSchema, time: TimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStations = os
  .route({
    method: 'GET',
    path: '/stations',
    description: 'Returns a list of observation stations.',
    successDescription: 'A collection of observation stations.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      state: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AreaCodeSchema),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(500)
        .exactOptional(),
      cursor: z.string().exactOptional(),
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
  .input(z.object({ stationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
