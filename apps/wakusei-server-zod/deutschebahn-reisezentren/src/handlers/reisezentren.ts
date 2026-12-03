import { os } from '@orpc/server'
import * as z from 'zod'
import { TravelCenterListSchema, TravelCenterSchema } from '../components'

export const getReisezentren = os
  .route({
    method: 'GET',
    path: '/reisezentren',
    summary: 'Get all station infos',
    description: 'Get all station infos',
    successDescription: 'List has been created',
  })
  .input(z.object({ name: z.string().exactOptional() }))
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
    z.object({
      lat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      ),
      lon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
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
    z.object({
      lat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      ),
      lon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      ),
      dist: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
