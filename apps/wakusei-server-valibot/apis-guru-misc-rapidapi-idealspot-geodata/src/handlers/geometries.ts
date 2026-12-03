import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGeometriesGeometry = os
  .route({
    method: 'GET',
    path: '/geometries/geometry',
    tags: ['Geometries API'],
    summary: 'Fetch Geometries',
    description: 'Fetch location GeoJSON',
  })
  .input(v.object({ 'location[]': v.string() }))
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
    v.object({
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
