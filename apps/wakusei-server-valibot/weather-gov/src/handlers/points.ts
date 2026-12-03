import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPointsLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/points/{latitude},{longitude}',
    description: 'Returns metadata about a given latitude/longitude point',
    successDescription: 'success',
  })
  .input(
    v.object({
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-90),
        v.maxValue(90),
        v.multipleOf(0.0001),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-180),
        v.maxValue(180),
        v.multipleOf(0.0001),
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
    v.object({
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-90),
        v.maxValue(90),
        v.multipleOf(0.0001),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-180),
        v.maxValue(180),
        v.multipleOf(0.0001),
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
    v.object({
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-90),
        v.maxValue(90),
        v.multipleOf(0.0001),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-180),
        v.maxValue(180),
        v.multipleOf(0.0001),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
