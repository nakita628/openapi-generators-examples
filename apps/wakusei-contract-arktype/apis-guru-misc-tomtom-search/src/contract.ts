import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: type("'json'"),
        geometries: type('string'),
        'geometriesZoom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
              15,
              16,
              17,
              18,
              19,
              20,
              21,
              22,
            ),
          ),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        category: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'idxSet?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'storeResult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        geometryList: type('string'),
        poiList: type('string'),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'geometryList?': type(
          type({
            'position?': 'string',
            'radius?': 'number.integer',
            'type?': 'string',
            'vertices?': 'string[]',
          }),
        ).array(),
        'poiList?': type(
          type({
            'address?': type({ 'freeformAddress?': 'string' }),
            'poi?': type({ 'name?': 'string' }),
            'position?': type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          }),
        ).array(),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'geometryList?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'idxSet?': type('string'),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'idxSet?': type('string'),
        'geometryList?': type(
          type({
            'position?': 'string',
            'radius?': 'number.integer',
            'type?': 'string',
            'vertices?': 'string[]',
          }),
        ).array(),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        lat: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        lon: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50000'),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'minFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'maxFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'idxSet?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'spatialKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'heading?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'language?': type('string'),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'spatialKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'returnSpeedLimit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'heading?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'number?': type('string'),
        'returnRoadUse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'roadUse?': type('string'),
        'callback?': type('string'),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: type('string'),
        heading: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        poiList: type('string'),
        'routingTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        position: type('string'),
        heading: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'routingTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'poiList?': type(
          type({
            'address?': type({ 'freeformAddress?': 'string' }),
            'poi?': type({ 'name?': 'string' }),
            'position?': type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          }),
        ).array(),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        position: type('string'),
        heading: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'multiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'routingTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'idxSet?': type('string'),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'idxSet?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        'typeahead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'countrySet?': type('string'),
        'lat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'lon?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'topLeft?': type('string'),
        'btmRight?': type('string'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
        'minFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'maxFuzzyLevel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        'idxSet?': type('string'),
        'view?': type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        query: type('string'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        maxDetourTime: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 3600'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'route?': type({
          'points?': type(
            type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          ).array(),
        }),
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
      type({
        versionNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2'),
        ext: type("'json' | 'jsonp' | 'js' | 'xml'"),
        countryCode: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'ofs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1900'),
        'streetNumber?': type('string'),
        'streetName?': type('string'),
        'crossStreet?': type('string'),
        'municipality?': type('string'),
        'municipalitySubdivision?': type('string'),
        'countryTertiarySubdivision?': type('string'),
        'countrySecondarySubdivision?': type('string'),
        'countrySubdivision?': type('string'),
        'postalCode?': type('string'),
        'language?': type('string'),
        'extendedPostalCodesFor?': type('string'),
      }),
    ),
}
