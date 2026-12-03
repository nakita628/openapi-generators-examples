import { os } from '@orpc/server'
import * as z from 'zod'

export const getSitesNearOutputFormat = os
  .route({
    method: 'GET',
    path: '/sites/near.{outputFormat}',
    tags: ['sites'],
    summary: 'Find sites near to a geographic point',
    description: 'Represents sites near a given point in the order of closest to farthest',
    successDescription:
      'A list of selected sites that are near a given point in order of closest to farther. Each site in the response document is structured as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      locationDescriptor: z
        .enum([
          'any',
          'accessPoint',
          'frontDoorPoint',
          'parcelPoint',
          'rooftopPoint',
          'routingPoint',
        ])
        .default('any')
        .exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      excludeUnits: z.stringbool().default(false).exactOptional(),
      onlyCivic: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesNearestOutputFormat = os
  .route({
    method: 'GET',
    path: '/sites/nearest.{outputFormat}',
    tags: ['sites'],
    summary: 'Find the site nearest to a geographic point',
    description: 'Represents the site nearest a given point',
    successDescription:
      'The nearest site in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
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
      locationDescriptor: z
        .enum([
          'any',
          'accessPoint',
          'frontDoorPoint',
          'parcelPoint',
          'rooftopPoint',
          'routingPoint',
        ])
        .default('any')
        .exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      excludeUnits: z.stringbool().default(false).exactOptional(),
      onlyCivic: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesWithinOutputFormat = os
  .route({
    method: 'GET',
    path: '/sites/within.{outputFormat}',
    tags: ['sites'],
    summary: 'Find sites in a geographic area',
    description: 'Represents sites within a given area',
    successDescription:
      'A list of selected sites within a given area. Each site in the response document is structured as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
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
        .default(1)
        .exactOptional(),
      locationDescriptor: z
        .enum([
          'any',
          'accessPoint',
          'frontDoorPoint',
          'parcelPoint',
          'rooftopPoint',
          'routingPoint',
        ])
        .default('any')
        .exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      excludeUnits: z.stringbool().default(false).exactOptional(),
      onlyCivic: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIDOutputFormat = os
  .route({
    method: 'GET',
    path: '/sites/{siteID}.{outputFormat}',
    tags: ['sites'],
    summary: 'Get a site by its unique ID',
    description: 'Represents an individual site',
    successDescription:
      'The site with the requested siteID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
  })
  .input(
    z.object({
      siteID: z.string(),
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
      locationDescriptor: z
        .enum([
          'any',
          'accessPoint',
          'frontDoorPoint',
          'parcelPoint',
          'rooftopPoint',
          'routingPoint',
        ])
        .default('any')
        .exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIDSubsitesOutputFormat = os
  .route({
    method: 'GET',
    path: '/sites/{siteID}/subsites.{outputFormat}',
    tags: ['sites'],
    summary: 'Represents all subsites of a given site',
    description: 'Represents all subsites of a given site',
    successDescription:
      'Returns all subsites of a given site in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
  })
  .input(
    z.object({
      siteID: z.string(),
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
      locationDescriptor: z
        .enum([
          'any',
          'accessPoint',
          'frontDoorPoint',
          'parcelPoint',
          'rooftopPoint',
          'routingPoint',
        ])
        .default('any')
        .exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
