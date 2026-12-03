import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      active: z.stringbool().exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
        )
        .exactOptional(),
      message_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alert', 'update', 'cancel'])),
          ),
        )
        .exactOptional(),
      event: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
          ),
        )
        .exactOptional(),
      code: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          ),
        )
        .exactOptional(),
      area: z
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
      point: PointStringSchema.exactOptional(),
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MarineRegionCodeSchema),
          ),
        )
        .exactOptional(),
      region_type: z.enum(['land', 'marine']).exactOptional(),
      zone: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneIDSchema),
          ),
        )
        .exactOptional(),
      urgency: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertUrgencySchema),
          ),
        )
        .exactOptional(),
      severity: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertSeveritySchema),
          ),
        )
        .exactOptional(),
      certainty: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertCertaintySchema),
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

export const getAlertsActive = os
  .route({
    method: 'GET',
    path: '/alerts/active',
    description: 'Returns all currently active alerts',
    successDescription: 'A collection of active alerts.',
  })
  .input(
    z.object({
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
        )
        .exactOptional(),
      message_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alert', 'update', 'cancel'])),
          ),
        )
        .exactOptional(),
      event: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)),
          ),
        )
        .exactOptional(),
      code: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          ),
        )
        .exactOptional(),
      area: z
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
      point: PointStringSchema.exactOptional(),
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MarineRegionCodeSchema),
          ),
        )
        .exactOptional(),
      region_type: z.enum(['land', 'marine']).exactOptional(),
      zone: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneIDSchema),
          ),
        )
        .exactOptional(),
      urgency: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertUrgencySchema),
          ),
        )
        .exactOptional(),
      severity: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertSeveritySchema),
          ),
        )
        .exactOptional(),
      certainty: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlertCertaintySchema),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ zoneId: NWSZoneIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsActiveAreaArea = os
  .route({
    method: 'GET',
    path: '/alerts/active/area/{area}',
    description: 'Returns active alerts for the given area (state or marine area)',
    successDescription: 'A collection of active alerts.',
  })
  .input(z.object({ area: AreaCodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertsActiveRegionRegion = os
  .route({
    method: 'GET',
    path: '/alerts/active/region/{region}',
    description: 'Returns active alerts for the given marine region',
    successDescription: 'A collection of active alerts.',
  })
  .input(z.object({ region: MarineRegionCodeSchema }))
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
  .input(z.object({ id: AlertIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
