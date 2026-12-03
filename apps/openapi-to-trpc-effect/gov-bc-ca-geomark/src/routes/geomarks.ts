import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const geomarksRouter = t.router({
  postGeomarksCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkUrl: Schema.String,
          resultFormat: Schema.optionalKey(
            Schema.Literals([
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
          ),
          allowOverlap: Schema.Literals([false, true]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          callback: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
          failureRedirectUrl: Schema.optionalKey(Schema.String),
          bufferMetres: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bufferJoin: Schema.Literals(['ROUND', 'MITRE', 'BEVEL']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ROUND')),
          ),
          bufferCap: Schema.Literals(['ROUND', 'SQUARE', 'FLAT']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ROUND')),
          ),
          bufferMitreLimit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          bufferSegments: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeomarksNew: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGeomarksGeomarkIdFileFormatExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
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
          srid: Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdBoundingBoxFileFormatExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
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
          srid: Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdFeatureFileFormatExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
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
          srid: Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPartsFileFormatExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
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
          srid: Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPointFileFormatExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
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
          srid: Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]).pipe(
            Schema.withDecodingDefault(Effect.succeed(4326)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
