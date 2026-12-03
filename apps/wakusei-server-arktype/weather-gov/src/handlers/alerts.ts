import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AlertCertaintySchema,
  AlertIdSchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
} from '../components'

export const getAlerts = os
  .route({
    method: 'GET',
    path: '/alerts',
    description: 'Returns all alerts',
    successDescription: 'A collection of alerts.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
        ),
      ),
      'message_type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alert' | 'update' | 'cancel'").array(),
        ),
      ),
      'event?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
        ),
      ),
      'code?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
      ),
      'area?': type('unknown').pipe(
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
      'point?': PointStringSchema,
      'region?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MarineRegionCodeSchema).array(),
        ),
      ),
      'region_type?': type("'land' | 'marine'"),
      'zone?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneIDSchema).array(),
        ),
      ),
      'urgency?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertUrgencySchema).array(),
        ),
      ),
      'severity?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertSeveritySchema).array(),
        ),
      ),
      'certainty?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertCertaintySchema).array(),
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

export const getAlertsActive = os
  .route({
    method: 'GET',
    path: '/alerts/active',
    description: 'Returns all currently active alerts',
    successDescription: 'A collection of active alerts.',
  })
  .input(
    type({
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'actual' | 'exercise' | 'system' | 'test' | 'draft'").array(),
        ),
      ),
      'message_type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alert' | 'update' | 'cancel'").array(),
        ),
      ),
      'event?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Za-z0-9 ]+$/)).array(),
        ),
      ),
      'code?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
      ),
      'area?': type('unknown').pipe(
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
      'point?': PointStringSchema,
      'region?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MarineRegionCodeSchema).array(),
        ),
      ),
      'region_type?': type("'land' | 'marine'"),
      'zone?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NWSZoneIDSchema).array(),
        ),
      ),
      'urgency?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertUrgencySchema).array(),
        ),
      ),
      'severity?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertSeveritySchema).array(),
        ),
      ),
      'certainty?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AlertCertaintySchema).array(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsActiveCount = os
  .route({
    method: 'GET',
    path: '/alerts/active/count',
    description: 'Returns info on the number of active alerts',
    successDescription:
      'A data structure showing the counts of active alerts broken down by various categories',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsActiveZoneZoneId = os
  .route({
    method: 'GET',
    path: '/alerts/active/zone/{zoneId}',
    description: 'Returns active alerts for the given NWS public zone or county',
    successDescription: 'A collection of active alerts.',
  })
  .input(type({ zoneId: NWSZoneIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsActiveAreaArea = os
  .route({
    method: 'GET',
    path: '/alerts/active/area/{area}',
    description: 'Returns active alerts for the given area (state or marine area)',
    successDescription: 'A collection of active alerts.',
  })
  .input(type({ area: AreaCodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsActiveRegionRegion = os
  .route({
    method: 'GET',
    path: '/alerts/active/region/{region}',
    description: 'Returns active alerts for the given marine region',
    successDescription: 'A collection of active alerts.',
  })
  .input(type({ region: MarineRegionCodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsTypes = os
  .route({
    method: 'GET',
    path: '/alerts/types',
    description: 'Returns a list of alert types',
    successDescription: 'A list of recognized event types',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsId = os
  .route({
    method: 'GET',
    path: '/alerts/{id}',
    description: 'Returns a specific alert',
    successDescription: 'An alert record',
  })
  .input(type({ id: AlertIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
