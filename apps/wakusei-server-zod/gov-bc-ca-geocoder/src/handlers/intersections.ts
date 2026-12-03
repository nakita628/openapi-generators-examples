import { os } from '@orpc/server'
import * as z from 'zod'

export const getIntersectionsNearOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/near.{outputFormat}',
    tags: ['intersections'],
    summary: 'Find intersections near to a geographic point',
    description: 'Represents intersections near a given point',
    successDescription:
      'A list of selected intersections near a given point. Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      point: z.string(),
      maxDistance: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      minDegree: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(2)
        .exactOptional(),
      maxDegree: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntersectionsNearestOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/nearest.{outputFormat}',
    tags: ['intersections'],
    summary: 'Find nearest intersection to a geographic point',
    description: 'Represents the closest intersection to a given point',
    successDescription:
      'The nearest intersection in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      point: z.string(),
      maxDistance: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      minDegree: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(2)
        .exactOptional(),
      maxDegree: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntersectionsWithinOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/within.{outputFormat}',
    tags: ['intersections'],
    summary: 'Find intersections in a geographic area',
    description: 'Represents all intersections within a given area',
    successDescription:
      'A list of selected intersections within the given area. Each intersection is in Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      bbox: z.string(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(200)
        .exactOptional(),
      minDegree: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(2)
        .exactOptional(),
      maxDegree: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntersectionsIntersectionIDOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/{intersectionID}.{outputFormat}',
    tags: ['intersections'],
    summary: 'Get an intersection by its unique ID',
    description: 'Represents a individual intersection',
    successDescription:
      'The Intersection with the requested intersectionID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    z.object({
      intersectionID: z.string(),
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
