import { os } from '@orpc/server'
import * as z from 'zod'

export const getPointsLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}',
    description: 'Returns metadata about a given latitude/longitude point',
    successDescription: 'success',
  })
  .input(
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-90).max(90).multipleOf(0.0001),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-180).max(180).multipleOf(0.0001),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPointsLatitudeLongitudeRadio = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}/radio',
    description: 'Returns NOAA Weather Radio broadcast script for a latitude/longitude point',
    successDescription: 'success',
  })
  .input(
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-90).max(90).multipleOf(0.0001),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-180).max(180).multipleOf(0.0001),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPointsLatitudeLongitudeStations = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}/stations',
    description: 'Returns a list of observation stations for a given point',
    deprecated: true,
  })
  .input(
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-90).max(90).multipleOf(0.0001),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(-180).max(180).multipleOf(0.0001),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
