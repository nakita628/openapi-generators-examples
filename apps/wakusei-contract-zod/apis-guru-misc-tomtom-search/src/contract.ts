import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getSearchVersionNumberAdditionalDataExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/additionalData.{ext}',
      tags: ['Additional Data'],
      summary: 'Additional Data',
      successDescription:
        'OK: additional data were retrieved and the body of the response contains requested data.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.literal('json'),
        geometries: z.string(),
        geometriesZoom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
              z.literal(15),
              z.literal(16),
              z.literal(17),
              z.literal(18),
              z.literal(19),
              z.literal(20),
              z.literal(21),
              z.literal(22),
            ]),
          )
          .exactOptional(),
      }),
    ),
  getSearchVersionNumberCSCategoryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/cS/{category}.{ext}',
      tags: ['Search'],
      summary: 'Low Bandwith Category Search',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        category: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  getSearchVersionNumberCategorySearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/categorySearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Category Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  getSearchVersionNumberGeocodeQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/geocode/{query}.{ext}',
      tags: ['Geocoding'],
      summary: 'Geocode',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        storeResult: z.stringbool().default(false).exactOptional(),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  getSearchVersionNumberGeometryFilterExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/geometryFilter.{ext}',
      tags: ['Filters'],
      summary: 'Geometry Filter',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        geometryList: z.string(),
        poiList: z.string(),
      }),
    ),
  postSearchVersionNumberGeometryFilterExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/geometryFilter.{ext}',
      tags: ['Filters'],
      summary: 'Geometry Filter',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        geometryList: z
          .array(
            z.object({
              position: z.string().exactOptional(),
              radius: z.int().exactOptional(),
              type: z.string().exactOptional(),
              vertices: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        poiList: z
          .array(
            z.object({
              address: z.object({ freeformAddress: z.string().exactOptional() }).exactOptional(),
              poi: z.object({ name: z.string().exactOptional() }).exactOptional(),
              position: z
                .object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getSearchVersionNumberGeometrySearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/geometrySearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Geometry Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        geometryList: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    ),
  postSearchVersionNumberGeometrySearchQueryExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/geometrySearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Geometry Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        geometryList: z
          .array(
            z.object({
              position: z.string().exactOptional(),
              radius: z.int().exactOptional(),
              type: z.string().exactOptional(),
              vertices: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getSearchVersionNumberNearbySearchExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/nearbySearch/.{ext}',
      tags: ['Search'],
      summary: 'Nearby Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50000),
          )
          .default(10000)
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        minFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(1)
          .exactOptional(),
        maxFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(2)
          .exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  getSearchVersionNumberPoiSearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/poiSearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Points of Interest Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/reverseGeocode/crossStreet/{position}.{ext}',
      tags: ['Reverse Geocoding'],
      summary: 'Cross Street lookup',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(1)
          .exactOptional(),
        spatialKeys: z.stringbool().default(false).exactOptional(),
        heading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10000)
          .exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
  getSearchVersionNumberReverseGeocodePositionExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/reverseGeocode/{position}.{ext}',
      tags: ['Reverse Geocoding'],
      summary: 'Reverse Geocode',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        spatialKeys: z.stringbool().default(false).exactOptional(),
        returnSpeedLimit: z.stringbool().default(false).exactOptional(),
        heading: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10000)
          .exactOptional(),
        number: z.string().exactOptional(),
        returnRoadUse: z.stringbool().default(false).exactOptional(),
        roadUse: z.string().exactOptional(),
        callback: z.string().default('cb').exactOptional(),
      }),
    ),
  getSearchVersionNumberRoutedFilterPositionHeadingExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/routedFilter/{position}/{heading}.{ext}',
      tags: ['Filters'],
      summary: 'Routed Filter',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        heading: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        poiList: z.string(),
        routingTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(4000)
          .exactOptional(),
      }),
    ),
  postSearchVersionNumberRoutedFilterPositionHeadingExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/routedFilter/{position}/{heading}.{ext}',
      tags: ['Filters'],
      summary: 'Routed Filter',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        position: z.string(),
        heading: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        routingTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(4000)
          .exactOptional(),
        poiList: z
          .array(
            z.object({
              address: z.object({ freeformAddress: z.string().exactOptional() }).exactOptional(),
              poi: z.object({ name: z.string().exactOptional() }).exactOptional(),
              position: z
                .object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/routedSearch/{query}/{position}/{heading}.{ext}',
      tags: ['Search'],
      summary: 'Routed Search',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        position: z.string(),
        heading: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        multiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .exactOptional(),
        routingTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(4000)
          .exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    ),
  getSearchVersionNumberSQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/s/{query}.{ext}',
      tags: ['Search'],
      summary: 'Low bandwith Search',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  getSearchVersionNumberSearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/search/{query}.{ext}',
      tags: ['Search'],
      summary: 'Fuzzy Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lon: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        minFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(1)
          .exactOptional(),
        maxFuzzyLevel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(2)
          .exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    ),
  postSearchVersionNumberSearchAlongRouteQueryExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/searchAlongRoute/{query}.{ext}',
      tags: ['Search'],
      summary: 'Along Route Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        maxDetourTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(3600),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        route: z
          .object({
            points: z
              .array(
                z.object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getSearchVersionNumberStructuredGeocodeExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/structuredGeocode.{ext}',
      tags: ['Geocoding'],
      summary: 'Structured Geocode',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(2),
        ),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        countryCode: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        ofs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1900),
          )
          .default(0)
          .exactOptional(),
        streetNumber: z.string().exactOptional(),
        streetName: z.string().exactOptional(),
        crossStreet: z.string().exactOptional(),
        municipality: z.string().exactOptional(),
        municipalitySubdivision: z.string().exactOptional(),
        countryTertiarySubdivision: z.string().exactOptional(),
        countrySecondarySubdivision: z.string().exactOptional(),
        countrySubdivision: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
      }),
    ),
}
