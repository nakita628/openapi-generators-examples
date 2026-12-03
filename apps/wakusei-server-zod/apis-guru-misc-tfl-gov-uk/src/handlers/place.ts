import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesStopPointSchema,
} from '../components'

export const getPlace = os
  .route({
    method: 'GET',
    path: '/Place',
    tags: ['Place'],
    summary:
      'Gets the places that lie within a geographic region. The geographic region of interest can either be specified\r\n            by using a lat/lon geo-point and a radius in metres to return places within the locus defined by the lat/lon of\r\n            its centre or alternatively, by the use of a bounding box defined by the lat/lon of its north-west and south-east corners.\r\n            Optionally filters on type and can strip properties for a smaller payload.',
  })
  .input(
    z.object({
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      includeChildren: z.stringbool().exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      activeOnly: z.stringbool().exactOptional(),
      numberOfPlacesToReturn: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'placeGeo.swLat': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'placeGeo.swLon': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'placeGeo.neLat': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'placeGeo.neLon': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'placeGeo.lat': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      'placeGeo.lon': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesStopPointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceAddressStreetsPostcode = os
  .route({
    method: 'GET',
    path: '/Place/Address/Streets/{Postcode}',
    tags: ['Place'],
    summary: 'Gets the set of streets associated with a post code.',
  })
  .input(
    z.object({
      Postcode: z.string(),
      postcode: z.string(),
      'postcodeInput.postcode': z
        .string()
        .regex(
          /^(([gG][iI][rR] {0,}0[aA]{2})|((([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y]?[0-9][0-9]?)|(([a-pr-uwyzA-PR-UWYZ][0-9][a-hjkstuwA-HJKSTUW])|([a-pr-uwyzA-PR-UWYZ][a-hk-yA-HK-Y][0-9][abehmnprv-yABEHMNPRV-Y]))) {0,}[0-9][abd-hjlnp-uw-zABD-HJLNP-UW-Z]{2}))$/,
        )
        .exactOptional(),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceMetaCategories = os
  .route({
    method: 'GET',
    path: '/Place/Meta/Categories',
    tags: ['Place'],
    summary: 'Gets a list of all of the available place property categories and keys.',
  })
  .output(z.array(TflApiPresentationEntitiesPlaceCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceMetaPlaceTypes = os
  .route({
    method: 'GET',
    path: '/Place/Meta/PlaceTypes',
    tags: ['Place'],
    summary: 'Gets a list of the available types of Place.',
  })
  .output(z.array(TflApiPresentationEntitiesPlaceCategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceSearch = os
  .route({
    method: 'GET',
    path: '/Place/Search',
    tags: ['Place'],
    summary: 'Gets all places that matches the given query',
  })
  .input(
    z.object({
      name: z.string(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceTypeTypes = os
  .route({
    method: 'GET',
    path: '/Place/Type/{types}',
    tags: ['Place'],
    summary: 'Gets all places of a given type',
  })
  .input(
    z.object({
      types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      activeOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceId = os
  .route({
    method: 'GET',
    path: '/Place/{id}',
    tags: ['Place'],
    summary: 'Gets the place with the given id.',
  })
  .input(z.object({ id: z.string(), includeChildren: z.stringbool().exactOptional() }))
  .output(z.array(TflApiPresentationEntitiesPlaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceTypeAtLatLon = os
  .route({
    method: 'GET',
    path: '/Place/{type}/At/{Lat}/{Lon}',
    tags: ['Place'],
    summary:
      'Gets any places of the given type whose geography intersects the given latitude and longitude. In practice this means the Place\r\n            must be polygonal e.g. a BoroughBoundary.',
  })
  .input(
    z.object({
      type: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      Lat: z.string(),
      Lon: z.string(),
      lat: z.string(),
      lon: z.string(),
      'location.lat': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      'location.lon': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaceTypeOverlayZLatLonWidthHeight = os
  .route({
    method: 'GET',
    path: '/Place/{type}/overlay/{z}/{Lat}/{Lon}/{width}/{height}',
    tags: ['Place'],
    summary: 'Gets the place overlay for a given set of co-ordinates and a given width/height.',
  })
  .input(
    z.object({
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      type: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      height: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Lat: z.string(),
      Lon: z.string(),
      lat: z.string(),
      lon: z.string(),
      'location.lat': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      'location.lon': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
