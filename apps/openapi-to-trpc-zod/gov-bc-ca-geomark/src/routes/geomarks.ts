import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const geomarksRouter = t.router({
  postGeomarksCopy: t.procedure
    .input(
      z.object({
        geomarkUrl: z.string(),
        resultFormat: z
          .enum(['json', 'xml', 'kml', 'kmz', 'shp', 'shpz', 'geojson', 'gml', 'gpkg', 'wkt'])
          .exactOptional(),
        allowOverlap: z
          .union([z.literal(false), z.literal(true)])
          .default(false)
          .exactOptional(),
        callback: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
        failureRedirectUrl: z.string().exactOptional(),
        bufferMetres: z.int().exactOptional(),
        bufferJoin: z.enum(['ROUND', 'MITRE', 'BEVEL']).default('ROUND').exactOptional(),
        bufferCap: z.enum(['ROUND', 'SQUARE', 'FLAT']).default('ROUND').exactOptional(),
        bufferMitreLimit: z.int().default(5).exactOptional(),
        bufferSegments: z.int().default(8).exactOptional(),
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
          .union([
            z.literal(4326),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdBoundingBoxFileFormatExtension: t.procedure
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
          .union([
            z.literal(4326),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdFeatureFileFormatExtension: t.procedure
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
          .union([
            z.literal(4326),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPartsFileFormatExtension: t.procedure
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
          .union([
            z.literal(4326),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPointFileFormatExtension: t.procedure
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
          .union([
            z.literal(4326),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ])
          .default(4326)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
