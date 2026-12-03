import { os } from '@orpc/server'
import * as v from 'valibot'
import { AreaCodeSchema, DateSchema, TimeSchema } from '../components'

export const getStationsStationIdObservations = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/observations',
    description: 'Returns a list of observations for a given station',
    successDescription: 'A collection of observation records.',
  })
  .input(
    v.object({
      stationId: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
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
    v.object({
      stationId: v.string(),
      require_qc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      stationId: v.string(),
      time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  .input(v.object({ stationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStationsStationIdTafsDateTime = os
  .route({
    method: 'GET',
    path: '/stations/{stationId}/tafs/{date}/{time}',
    description: 'Returns a single Terminal Aerodrome Forecast.',
    successDescription: 'success',
  })
  .input(v.object({ stationId: v.string(), date: DateSchema, time: TimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStations = os
  .route({
    method: 'GET',
    path: '/stations',
    description: 'Returns a list of observation stations.',
    successDescription: 'A collection of observation stations.',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AreaCodeSchema),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
      cursor: v.optional(v.string()),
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
  .input(v.object({ stationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
