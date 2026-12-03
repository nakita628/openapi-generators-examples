import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postGeomarksCopy: oc
    .route({
      method: 'POST',
      path: '/geomarks/copy',
      tags: ['create'],
      summary:
        'Create a new geomark by copying the geometries from one or more existing geomarks from the current server.',
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      successDescription: 'If the geomark was created via a web service call.',
    })
    .input(
      v.object({
        geomarkUrl: v.string(),
        resultFormat: v.optional(
          v.picklist(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt']),
        ),
        allowOverlap: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(false), v.literal(true)]),
            ),
            'false',
          ),
        ),
        callback: v.optional(v.string()),
        redirectUrl: v.optional(v.string()),
        failureRedirectUrl: v.optional(v.string()),
        bufferMetres: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        bufferJoin: v.optional(v.optional(v.picklist(['ROUND', 'MITRE', 'BEVEL']), 'ROUND')),
        bufferCap: v.optional(v.optional(v.picklist(['ROUND', 'SQUARE', 'FLAT']), 'ROUND')),
        bufferMitreLimit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        bufferSegments: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '8',
            ),
            v.metadata({ default: 8 }),
          ),
        ),
      }),
    ),
  postGeomarksNew: oc.route({
    method: 'POST',
    path: '/geomarks/new',
    tags: ['create'],
    summary: 'Create a new geomark',
    description: "Create a new geomark from the geometries read from the 'body' parameter or file.",
    successDescription: 'If the geomark was created via a web service call.',
  }),
  getGeomarksGeomarkIdFileFormatExtension: oc
    .route({
      method: 'GET',
      path: '/geomarks/{geomarkId}.{fileFormatExtension}',
      tags: ['info'],
      summary: 'Get information about a particular geomark',
      description:
        'The attribution can be downloaded as a info file format. The download files can then be processed by a client application to access the geomark info fields and to get the URLs to the geometry download resources.',
      successDescription:
        'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
    })
    .input(
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
        srid: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
      }),
    ),
  getGeomarksGeomarkIdBoundingBoxFileFormatExtension: oc
    .route({
      method: 'GET',
      path: '/geomarks/{geomarkId}/boundingBox.{fileFormatExtension}',
      tags: ['boundingBox'],
      summary: 'Gets the bounding box of the geomark',
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      successDescription:
        'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
    })
    .input(
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
        srid: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
      }),
    ),
  getGeomarksGeomarkIdFeatureFileFormatExtension: oc
    .route({
      method: 'GET',
      path: '/geomarks/{geomarkId}/feature.{fileFormatExtension}',
      tags: ['feature'],
      summary: 'Get the feature and attribution of the geomark',
      description:
        'The geomark feature resource returns a single spatial feature with either a single (Point, LineString, Polygon) or multi-part geometry (MultiPoint, MultiLineString, MultiPolygon) and the geomark attribution.  The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      successDescription:
        'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
    })
    .input(
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
        srid: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
      }),
    ),
  getGeomarksGeomarkIdPartsFileFormatExtension: oc
    .route({
      method: 'GET',
      path: '/geomarks/{geomarkId}/parts.{fileFormatExtension}',
      tags: ['parts'],
      summary: 'Get the individual geometries within a multi-part geometry',
      description:
        "The geomark parts resource returns a one or more spatial features. One for each part of the Geomark's geomerty. Each part contains a single (Point, LineString, Polygon) geometry and the geomark attribution.",
      successDescription:
        'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
    })
    .input(
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
        srid: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
      }),
    ),
  getGeomarksGeomarkIdPointFileFormatExtension: oc
    .route({
      method: 'GET',
      path: '/geomarks/{geomarkId}/point.{fileFormatExtension}',
      tags: ['point'],
      summary: 'Gets a single spatial point representative of the geomark.',
      description:
        'The geomark point resource returns a single spatial feature with a single Point and the geomark attribution.  The point geometry will be created from the first geometry part of the Geomark. Point geomarks will return the first Point part in the geomark.  LineString geomarks will return the first coordinate of the first LineString part in the geomark. Polygon geomarks will return the centroid or another point inside the first Polygon part in the geomark. The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      successDescription:
        'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
    })
    .input(
      v.object({
        geomarkId: v.string(),
        fileFormatExtension: v.picklist([
          'json',
          'xml',
          'kml',
          'kmz',
          'shp',
          'shpz',
          'geojson',
          'gml',
          'gpkg',
          'wkt',
        ]),
        srid: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
      }),
    ),
}
