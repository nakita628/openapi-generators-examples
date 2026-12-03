import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGeometriesGeometry = os
  .route({
    method: 'GET',
    path: '/geometries/geometry',
    tags: ['Geometries API'],
    summary: 'Fetch Geometries',
    description: 'Fetch location GeoJSON',
  })
  .input(type({ 'location[]': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeometriesRegionsIntersectingLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/geometries/regions/intersecting/{latitude}/{longitude}',
    tags: ['Geometries API'],
    summary: 'Fetch Administrative Regions using Lat/Lng',
    description:
      'For given latitude and longitude, find intersecting administrative regions. Region polygons are simplified for web mapping.',
  })
  .input(
    type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
