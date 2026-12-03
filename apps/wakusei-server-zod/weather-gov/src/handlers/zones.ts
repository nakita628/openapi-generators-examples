import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AreaCodeSchema,
  NWSZoneIDSchema,
  NWSZoneTypeSchema,
  PointStringSchema,
  RegionCodeSchema,
} from '../components'

export const getZones = os
  .route({
    method: 'GET',
    path: '/zones',
    description: 'Returns a list of zones',
    successDescription: 'success',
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
            z.array(NWSZoneIDSchema),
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
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionCodeSchema),
          ),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NWSZoneTypeSchema),
          ),
        )
        .exactOptional(),
      point: PointStringSchema.exactOptional(),
      include_geometry: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      effective: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZonesType = os
  .route({
    method: 'GET',
    path: '/zones/{type}',
    description: 'Returns a list of zones of a given type',
    successDescription: 'success',
  })
  .input(
    z.object({
      type: NWSZoneTypeSchema,
      id: z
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
      region: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionCodeSchema),
          ),
        )
        .exactOptional(),
      point: PointStringSchema.exactOptional(),
      include_geometry: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      effective: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZonesTypeZoneId = os
  .route({
    method: 'GET',
    path: '/zones/{type}/{zoneId}',
    description: 'Returns metadata about a given zone',
    successDescription: 'success',
  })
  .input(
    z.object({
      type: NWSZoneTypeSchema,
      zoneId: NWSZoneIDSchema,
      effective: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZonesTypeZoneIdForecast = os
  .route({
    method: 'GET',
    path: '/zones/{type}/{zoneId}/forecast',
    description: 'Returns the current zone forecast for a given zone',
    successDescription: 'success',
  })
  .input(z.object({ type: z.string(), zoneId: NWSZoneIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZonesTypeZoneIdRadio = os
  .route({
    method: 'GET',
    path: '/zones/{type}/{zoneId}/radio',
    description: 'Returns transmitter object for a given zone',
    successDescription: 'success',
  })
  .input(z.object({ type: z.literal('county'), zoneId: NWSZoneIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZonesForecastZoneIdObservations = os
  .route({
    method: 'GET',
    path: '/zones/forecast/{zoneId}/observations',
    description: 'Returns a list of observations for a given zone',
    successDescription: 'success',
  })
  .input(
    z.object({
      zoneId: NWSZoneIDSchema,
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getZonesForecastZoneIdStations = os
  .route({
    method: 'GET',
    path: '/zones/forecast/{zoneId}/stations',
    description: 'Returns a list of observation stations for a given zone',
    successDescription: 'A collection of observation stations.',
  })
  .input(
    z.object({
      zoneId: NWSZoneIDSchema,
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
