import { os } from '@orpc/server'
import * as z from 'zod'

export const getOccupantsAddressesOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/addresses.{outputFormat}',
    tags: ['occupants'],
    summary: 'Geocode an address and identify site occupants',
    description:
      'Represents the set of occupants whose addresses best match a given query address. Every occupant has an associated site which has a standardized address and a coordinate location on the Earth.',
    successDescription:
      'A list of matching occupants, sites, and their physical locations. Response document will contain one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#about-query-representation" target="_blank">About Query Representation</a> and one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a> for each matching occupant.',
  })
  .input(
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      addressString: z.string().exactOptional(),
      tags: z.string().exactOptional(),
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      interpolation: z.enum(['adaptive', 'linear', 'none']).default('adaptive').exactOptional(),
      echo: z.stringbool().default(false).exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      autoComplete: z.stringbool().default(false).exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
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
      minScore: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      matchPrecision: z.string().default('OCCUPANT').exactOptional(),
      matchPrecisionNot: z.string().exactOptional(),
      siteName: z.string().exactOptional(),
      unitDesignator: z
        .enum([
          'APT',
          'BLDG',
          'BSMT',
          'FLR',
          'LOBBY',
          'LWR',
          'PAD',
          'PH',
          'REAR',
          'RM',
          'SIDE',
          'SITE',
          'SUITE',
          'TH',
          'UNIT',
          'UPPR',
        ])
        .exactOptional(),
      unitNumber: z.string().exactOptional(),
      unitNumberSuffix: z.string().exactOptional(),
      civicNumber: z.string().exactOptional(),
      civicNumberSuffix: z.string().exactOptional(),
      streetName: z.string().exactOptional(),
      streetType: z.string().exactOptional(),
      streetDirection: z
        .enum(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW'])
        .exactOptional(),
      streetQualifier: z.string().exactOptional(),
      localityName: z.string().exactOptional(),
      provinceCode: z.string().default('BC').exactOptional(),
      localities: z.string().exactOptional(),
      notLocalities: z.string().exactOptional(),
      bbox: z.string().exactOptional(),
      centre: z.string().exactOptional(),
      maxDistance: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      extrapolate: z.stringbool().exactOptional(),
      parcelPoint: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupantsNearOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/near.{outputFormat}',
    tags: ['occupants'],
    summary: 'Find occupants of sites near to a geographic point',
    description: 'Represents occupants near a given point in order of closest to farthest',
    successDescription:
      'A list of selected occupants that are near a given point in order of closest to farther. Each occupant is returned as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      point: z.string(),
      tags: z.string().exactOptional(),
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

export const getOccupantsNearestOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/nearest.{outputFormat}',
    tags: ['occupants'],
    summary: 'Find occupants of the site nearest to a geographic point',
    description: 'Represents the closest occupant to a given point',
    successDescription:
      'The nearest occupant in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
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
      tags: z.string().exactOptional(),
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

export const getOccupantsWithinOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/within.{outputFormat}',
    tags: ['occupants'],
    summary: 'Find occupants of sites in a geographic area',
    description: 'Represents all occupants within a given area',
    successDescription:
      'A list of selected occupants within the given area. Each occupant is returned in a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
      bbox: z.string(),
      tags: z.string().exactOptional(),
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

export const getOccupantsOccupantIDOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/{occupantID}.{outputFormat}',
    tags: ['occupants'],
    summary: 'Get an occupant (of a site) by its unique ID',
    description: 'Represents an individual occupant',
    successDescription:
      'The occupant with the requested occupantID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    z.object({
      occupantID: z.string(),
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
