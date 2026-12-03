import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGeomarksCopy = os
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
    type({
      geomarkUrl: type('string'),
      'resultFormat?': type(
        "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      ),
      'allowOverlap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('false | true'),
      'callback?': type('string'),
      'redirectUrl?': type('string'),
      'failureRedirectUrl?': type('string'),
      'bufferMetres?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bufferJoin?': type("'ROUND' | 'MITRE' | 'BEVEL'"),
      'bufferCap?': type("'ROUND' | 'SQUARE' | 'FLAT'"),
      'bufferMitreLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bufferSegments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeomarksNew = os
  .route({
    method: 'POST',
    path: '/geomarks/new',
    tags: ['create'],
    summary: 'Create a new geomark',
    description: "Create a new geomark from the geometries read from the 'body' parameter or file.",
    successDescription: 'If the geomark was created via a web service call.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeomarksGeomarkIdFileFormatExtension = os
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
    type({
      geomarkId: type('string'),
      fileFormatExtension: type(
        "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      ),
      'srid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeomarksGeomarkIdBoundingBoxFileFormatExtension = os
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
    type({
      geomarkId: type('string'),
      fileFormatExtension: type(
        "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      ),
      'srid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeomarksGeomarkIdFeatureFileFormatExtension = os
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
    type({
      geomarkId: type('string'),
      fileFormatExtension: type(
        "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      ),
      'srid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeomarksGeomarkIdPartsFileFormatExtension = os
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
    type({
      geomarkId: type('string'),
      fileFormatExtension: type(
        "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      ),
      'srid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeomarksGeomarkIdPointFileFormatExtension = os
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
    type({
      geomarkId: type('string'),
      fileFormatExtension: type(
        "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
      ),
      'srid?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
