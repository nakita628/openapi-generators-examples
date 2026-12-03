import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        callback: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        callback: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        minLon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        minLat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        maxLon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        maxLat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        callback: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
          ]),
        ),
        X: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        callback: v.optional(v.string()),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        layer: v.optional(v.optional(v.picklist(['basic', 'hybrid', 'labels']), 'basic')),
        style: v.optional(v.optional(v.picklist(['main', 'night']), 'main')),
        format: v.optional(v.optional(v.picklist(['png', 'jpg', 'jpeg']), 'png')),
        zoom: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [
                    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
                    22,
                  ],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                  v.literal(15),
                  v.literal(16),
                  v.literal(17),
                  v.literal(18),
                  v.literal(19),
                  v.literal(20),
                  v.literal(21),
                  v.literal(22),
                ]),
              ),
              '12',
            ),
            v.metadata({ default: 12 }),
          ),
        ),
        center: v.optional(v.pipe(v.string(), v.regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/))),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 8192 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(8192),
              ),
              '512',
            ),
            v.metadata({ default: 512 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 8192 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(8192),
              ),
              '512',
            ),
            v.metadata({ default: 512 }),
          ),
        ),
        bbox: v.optional(v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/))),
        view: v.optional(v.picklist(['Unified', 'IN'])),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        layer: v.picklist(['basic', 'hybrid', 'labels']),
        style: v.literal('main'),
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
            ],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
            v.literal(19),
            v.literal(20),
            v.literal(21),
            v.literal(22),
          ]),
        ),
        X: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        view: v.optional(v.picklist(['Unified', 'IL', 'IN'])),
        language: v.optional(v.optional(v.string(), 'NGT')),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        layer: v.picklist(['basic', 'hybrid', 'labels']),
        style: v.picklist(['main', 'night']),
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
            ],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
            v.literal(19),
            v.literal(20),
            v.literal(21),
            v.literal(22),
          ]),
        ),
        X: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['jpg', 'png']),
        tileSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [256, 512] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(256), v.literal(512)]),
              ),
              '256',
            ),
            v.metadata({ default: 256 }),
          ),
        ),
        view: v.optional(v.picklist(['Unified', 'IN'])),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        request: v.literal('GetMap'),
        srs: v.picklist(['EPSG:3857', 'EPSG:4326']),
        bbox: v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/)),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['image/jpeg', 'image/png']),
        layers: v.literal('basic'),
        styles: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.literal(''),
          ),
        ),
        service: v.optional(v.literal('WMS')),
        version: v.literal('1.1.1'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        service: v.literal('WMS'),
        request: v.literal('GetCapabilities'),
        version: v.optional(v.literal('1.1.1')),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        key: v.string(),
        wmtsVersion: v.literal('1.0.0'),
      }),
    ),
}
