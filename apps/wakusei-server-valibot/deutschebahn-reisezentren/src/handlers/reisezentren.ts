import { os } from '@orpc/server'
import * as v from 'valibot'
import { TravelCenterListSchema, TravelCenterSchema } from '../components'

export const getReisezentren = os
  .route({
    method: 'GET',
    path: '/reisezentren',
    summary: 'Get all station infos',
    description: 'Get all station infos',
    successDescription: 'List has been created',
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(TravelCenterListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReisezentrenLocLatLon = os
  .route({
    method: 'GET',
    path: '/reisezentren/loc/{lat}/{lon}',
    summary: 'Get information about a station near a location',
    description: 'Get information about a station near a location',
    successDescription: 'A station was found',
  })
  .input(
    v.object({
      lat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      lon: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  )
  .output(TravelCenterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReisezentrenLocLatLonDist = os
  .route({
    method: 'GET',
    path: '/reisezentren/loc/{lat}/{lon}/{dist}',
    summary: 'Get stations in a given radius',
    description: 'Get stations in a given radius',
    successDescription: 'A station was found',
  })
  .input(
    v.object({
      lat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      lon: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      dist: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  )
  .output(TravelCenterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReisezentrenId = os
  .route({
    method: 'GET',
    path: '/reisezentren/{id}',
    summary: 'Get information about a specific station',
    description: 'Get information about a specific station',
    successDescription: 'The travel center was found',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
