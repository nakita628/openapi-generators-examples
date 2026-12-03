import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const geomarksRouter = t.router({
  postGeomarksCopy: t.procedure
    .input(
      v.object({
        geomarkUrl: v.string(),
        resultFormat: v.optional(
          v.picklist(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt']),
        ),
        allowOverlap: v.optional(v.union([v.literal(false), v.literal(true)]), false),
        callback: v.optional(v.string()),
        redirectUrl: v.optional(v.string()),
        failureRedirectUrl: v.optional(v.string()),
        bufferMetres: v.optional(v.pipe(v.number(), v.integer())),
        bufferJoin: v.optional(v.picklist(['ROUND', 'MITRE', 'BEVEL']), 'ROUND'),
        bufferCap: v.optional(v.picklist(['ROUND', 'SQUARE', 'FLAT']), 'ROUND'),
        bufferMitreLimit: v.optional(v.pipe(v.number(), v.integer()), 5),
        bufferSegments: v.optional(v.pipe(v.number(), v.integer()), 8),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeomarksNew: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGeomarksGeomarkIdFileFormatExtension: t.procedure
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
          4326,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdBoundingBoxFileFormatExtension: t.procedure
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
          4326,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdFeatureFileFormatExtension: t.procedure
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
          4326,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPartsFileFormatExtension: t.procedure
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
          4326,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPointFileFormatExtension: t.procedure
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
          4326,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
