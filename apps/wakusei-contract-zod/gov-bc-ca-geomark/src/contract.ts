import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        geomarkUrl: z.string(),
        resultFormat: z
          .enum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'])
          .exactOptional(),
        allowOverlap: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .default(false)
          .exactOptional(),
        callback: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
        failureRedirectUrl: z.string().exactOptional(),
        bufferMetres: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bufferJoin: z.enum(['ROUND', 'MITRE', 'BEVEL']).default('ROUND').exactOptional(),
        bufferCap: z.enum(['ROUND', 'SQUARE', 'FLAT']).default('ROUND').exactOptional(),
        bufferMitreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(5)
          .exactOptional(),
        bufferSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(8)
          .exactOptional(),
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
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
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
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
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
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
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
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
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
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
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
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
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
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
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
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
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
      z.object({
        geomarkId: z.string(),
        fileFormatExtension: z.enum([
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
        srid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(3005),
              z.literal(3857),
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
    ),
}
