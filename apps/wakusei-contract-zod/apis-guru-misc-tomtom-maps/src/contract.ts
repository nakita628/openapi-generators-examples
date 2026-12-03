import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getMapVersionNumberCopyrightsFormat: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        callback: z.string().exactOptional(),
      }),
    ),
  getMapVersionNumberCopyrightsCaptionFormat: oc
    .route({
      method: 'GET',
      path: '/map/{versionNumber}/copyrights/caption.{format}',
      tags: ['Copyrights'],
      summary: 'Captions',
      description: 'This API returns copyright captions for the map service.',
      successDescription: '<b>OK</b>',
    })
    .input(
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        callback: z.string().exactOptional(),
      }),
    ),
  getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        minLon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        minLat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        maxLon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        maxLat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        callback: z.string().exactOptional(),
      }),
    ),
  getMapVersionNumberCopyrightsZoomXYFormat: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        zoom: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          ]),
        ),
        X: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        callback: z.string().exactOptional(),
      }),
    ),
  getMapVersionNumberStaticimage: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        layer: z.enum(['basic', 'hybrid', 'labels']).default('basic').exactOptional(),
        style: z.enum(['main', 'night']).default('main').exactOptional(),
        format: z.enum(['png', 'jpg', 'jpeg']).default('png').exactOptional(),
        zoom: z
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
          .default(12)
          .exactOptional(),
        center: z
          .string()
          .regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/)
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(8192),
          )
          .default(512)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(8192),
          )
          .default(512)
          .exactOptional(),
        bbox: z
          .string()
          .regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/)
          .exactOptional(),
        view: z.enum(['Unified', 'IN']).exactOptional(),
      }),
    ),
  getMapVersionNumberTileLayerStyleZoomXYPbf: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        layer: z.enum(['basic', 'hybrid', 'labels']),
        style: z.literal('main'),
        zoom: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        ),
        X: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        view: z.enum(['Unified', 'IL', 'IN']).exactOptional(),
        language: z.string().default('NGT').exactOptional(),
      }),
    ),
  getMapVersionNumberTileLayerStyleZoomXYFormat: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        layer: z.enum(['basic', 'hybrid', 'labels']),
        style: z.enum(['main', 'night']),
        zoom: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        ),
        X: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['jpg', 'png']),
        tileSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(256), z.literal(512)]),
          )
          .default(256)
          .exactOptional(),
        view: z.enum(['Unified', 'IN']).exactOptional(),
      }),
    ),
  getMapVersionNumberWms: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        request: z.literal('GetMap'),
        srs: z.enum(['EPSG:3857', 'EPSG:4326']),
        bbox: z.string().regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        height: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['image/jpeg', 'image/png']),
        layers: z.literal('basic'),
        styles: z
          .preprocess((val) => (val === '' ? undefined : val), z.literal(''))
          .exactOptional(),
        service: z.literal('WMS').exactOptional(),
        version: z.literal('1.1.1'),
      }),
    ),
  getMapVersionNumberWms: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        service: z.literal('WMS'),
        request: z.literal('GetCapabilities'),
        version: z.literal('1.1.1').exactOptional(),
      }),
    ),
  getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml: oc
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
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        key: z.string(),
        wmtsVersion: z.literal('1.0.0'),
      }),
    ),
}
