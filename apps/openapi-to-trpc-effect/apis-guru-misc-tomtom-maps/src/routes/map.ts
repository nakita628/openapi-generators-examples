import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const mapRouter = t.router({
  getMapVersionNumberCopyrightsFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsCaptionFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          minLon: Schema.Number,
          minLat: Schema.Number,
          maxLon: Schema.Number,
          maxLat: Schema.Number,
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberCopyrightsZoomXYFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          zoom: Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]),
          X: Schema.Number.check(Schema.isInt()),
          Y: Schema.Number.check(Schema.isInt()),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberStaticimage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          layer: Schema.Literals(['basic', 'hybrid', 'labels']).pipe(
            Schema.withDecodingDefault(Effect.succeed('basic')),
          ),
          style: Schema.Literals(['main', 'night']).pipe(
            Schema.withDecodingDefault(Effect.succeed('main')),
          ),
          format: Schema.Literals(['png', 'jpg', 'jpeg']).pipe(
            Schema.withDecodingDefault(Effect.succeed('png')),
          ),
          zoom: Schema.Literals([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
          ]).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          center: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-*\d+\.*\d*, *-*\d+\.*\d*$/)),
          ),
          width: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(8192),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(512))),
          height: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(8192),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(512))),
          bbox: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/)),
          ),
          view: Schema.optionalKey(Schema.Literals(['Unified', 'IN'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYPbf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          layer: Schema.Literals(['basic', 'hybrid', 'labels']),
          style: Schema.Literal('main'),
          zoom: Schema.Literals([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
          ]),
          X: Schema.Number.check(Schema.isInt()),
          Y: Schema.Number.check(Schema.isInt()),
          view: Schema.optionalKey(Schema.Literals(['Unified', 'IL', 'IN'])),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('NGT'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberTileLayerStyleZoomXYFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          layer: Schema.Literals(['basic', 'hybrid', 'labels']),
          style: Schema.Literals(['main', 'night']),
          zoom: Schema.Literals([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
          ]),
          X: Schema.Number.check(Schema.isInt()),
          Y: Schema.Number.check(Schema.isInt()),
          format: Schema.Literals(['jpg', 'png']),
          tileSize: Schema.Literals([256, 512]).pipe(
            Schema.withDecodingDefault(Effect.succeed(256)),
          ),
          view: Schema.optionalKey(Schema.Literals(['Unified', 'IN'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          request: Schema.Literal('GetMap'),
          srs: Schema.Literals(['EPSG:3857', 'EPSG:4326']),
          bbox: Schema.String.check(Schema.isPattern(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/)),
          width: Schema.Number.check(Schema.isInt()),
          height: Schema.Number.check(Schema.isInt()),
          format: Schema.Literals(['image/jpeg', 'image/png']),
          layers: Schema.Literal('basic'),
          styles: Schema.optionalKey(Schema.Literal('')),
          service: Schema.optionalKey(Schema.Literal('WMS')),
          version: Schema.Literal('1.1.1'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          service: Schema.Literal('WMS'),
          request: Schema.Literal('GetCapabilities'),
          version: Schema.optionalKey(Schema.Literal('1.1.1')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(1),
          key: Schema.String,
          wmtsVersion: Schema.Literal('1.0.0'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
