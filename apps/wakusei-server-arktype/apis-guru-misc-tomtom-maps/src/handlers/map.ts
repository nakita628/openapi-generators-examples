import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMapVersionNumberCopyrightsFormat = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/copyrights.{format}',
    tags: ['Copyrights'],
    summary: 'Copyrights whole world',
    description:
      'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for the whole world.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: type("'json' | 'jsonp' | 'xml'"),
      'callback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberCopyrightsCaptionFormat = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/copyrights/caption.{format}',
    tags: ['Copyrights'],
    summary: 'Captions',
    description: 'This API returns copyright captions for the map service.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: type("'json' | 'jsonp' | 'xml'"),
      'callback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/copyrights/{minLon}/{minLat}/{maxLon}/{maxLat}.{format}',
    tags: ['Copyrights'],
    summary: 'Copyrights bounding box',
    description:
      'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for a specific bounding box.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: type("'json' | 'jsonp' | 'xml'"),
      minLon: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      minLat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      maxLon: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      maxLat: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'callback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberCopyrightsZoomXYFormat = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/copyrights/{zoom}/{X}/{Y}.{format}',
    tags: ['Copyrights'],
    summary: 'Copyrights tile',
    description:
      'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for the a specific map tile.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      format: type("'json' | 'jsonp' | 'xml'"),
      zoom: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18)),
      X: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'callback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberStaticimage = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/staticimage',
    tags: ['Raster'],
    summary: 'Static Image',
    description:
      'The Static Image service renders a rectangular raster image\nin the style, size, and zoom level specified. The image can be requested\nusing either a center point plus width and height or a bounding box.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      'layer?': type("'basic' | 'hybrid' | 'labels'"),
      'style?': type("'main' | 'night'"),
      'format?': type("'png' | 'jpg' | 'jpeg'"),
      'zoom?': type('string')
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
      'center?': type('string').and(/^-*\d+\.*\d*, *-*\d+\.*\d*$/),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 8192'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 8192'),
      'bbox?': type('string').and(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/),
      'view?': type("'Unified' | 'IN'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberTileLayerStyleZoomXYPbf = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/tile/{layer}/{style}/{zoom}/{X}/{Y}.pbf',
    tags: ['Vector'],
    summary: 'Tile',
    description:
      'The Maps API Vector Service delivers vector tiles, which are representations of square sections of map data.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      layer: type("'basic' | 'hybrid' | 'labels'"),
      style: type("'main'"),
      zoom: type('string')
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
      X: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'view?': type("'Unified' | 'IL' | 'IN'"),
      'language?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberTileLayerStyleZoomXYFormat = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/tile/{layer}/{style}/{zoom}/{X}/{Y}.{format}',
    tags: ['Raster'],
    summary: 'Tile',
    description:
      'The Maps API Raster Service delivers raster tiles, which are representations of square sections of map data.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      layer: type("'basic' | 'hybrid' | 'labels'"),
      style: type("'main' | 'night'"),
      zoom: type('string')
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
      X: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Y: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: type("'jpg' | 'png'"),
      'tileSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('256 | 512'),
      'view?': type("'Unified' | 'IN'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberWms = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/wms/',
    tags: ['WMS / WMTS'],
    summary: 'GetMap',
    description:
      'The GetMap call implements the Web Map Service 1.1.1 standard\nto access TomTom raster map tiles. This service is described\nin the response to the GetCapabilities API call.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      request: type("'GetMap'"),
      srs: type("'EPSG:3857' | 'EPSG:4326'"),
      bbox: type('string').and(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/),
      width: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      height: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: type("'image/jpeg' | 'image/png'"),
      layers: type("'basic'"),
      'styles?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("''"),
      'service?': type("'WMS'"),
      version: type("'1.1.1'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberWms = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/wms//',
    tags: ['WMS / WMTS'],
    summary: 'GetCapabilities',
    description:
      "The GetCapabilities call is part of TomTom's implementation of version 1.1.1\nthe Web Map Service (WMS). It provides descriptions of the other calls\nthat are available in the implementation.",
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      service: type("'WMS'"),
      request: type("'GetCapabilities'"),
      'version?': type("'1.1.1'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml = os
  .route({
    method: 'GET',
    path: '/map/{versionNumber}/wmts/{key}/{wmtsVersion}/WMTSCapabilities.xml',
    tags: ['WMS / WMTS'],
    summary: 'WMTS',
    description:
      'The WMTS GetCapabilities call implements version 1.0.0 of\nthe <a href="http://www.opengeospatial.org/standards/wmts">Web Map Tile Service</a>\n(WMTS) standard. It returns metadata that allows compatible calling systems to construct\ncalls to TomTom\'s raster map tile service. See the\n<a href="/maps-api/maps-api-documentation-raster/wmts">documentation</a>\nfor more information on WMTS.',
    successDescription: '<b>OK</b>',
  })
  .input(
    type({
      versionNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      key: type('string'),
      wmtsVersion: type("'1.0.0'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
