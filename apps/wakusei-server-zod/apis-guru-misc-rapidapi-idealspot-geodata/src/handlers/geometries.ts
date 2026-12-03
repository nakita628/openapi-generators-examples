import { os } from '@orpc/server'
import * as z from 'zod'

export const getGeometriesGeometry = os
  .route({
    method: 'GET',
    path: '/geometries/geometry',
    tags: ['Geometries API'],
    summary: 'Fetch Geometries',
    description: 'Fetch location GeoJSON',
  })
  .input(z.object({ 'location[]': z.string() }))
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
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
